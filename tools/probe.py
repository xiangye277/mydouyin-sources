# -*- coding: utf-8 -*-
"""Development probe for generated comic sources.

It re-implements the descriptor semantics of tools/venera_runtime.js in Python so a
source can be smoke-tested without MyDouyin (requests + lxml + cssselect).

Usage: python probe.py <repo_dir> [--limit N] [--timeout S]
"""
from __future__ import annotations

import json
import os
import re
import sys
from urllib.parse import urljoin, urlparse

import requests
from lxml import html as LH

try:
    from cssselect import GenericTranslator
except Exception:  # pragma: no cover
    GenericTranslator = None

CONFIG_RE = re.compile(r"const MB_CONFIG = (\{.*?\});\n", re.S)


def css_xpath(sel):
    if GenericTranslator is None:
        raise RuntimeError("cssselect missing")
    return GenericTranslator().css_to_xpath(sel, prefix="descendant-or-self::")


def c_attrs(node):
    return dict(node.attrib) if hasattr(node, "attrib") else {}


def c_text(node):
    if node is None:
        return ""
    if isinstance(node, str):
        return node
    return node.text_content() if hasattr(node, "text_content") else ""


def attr_value(node, attrs):
    a = c_attrs(node)
    lst = list(attrs or [])
    if any(x in ("src", "data-src", "data-original", "data-lazy-src") for x in lst):
        for x in ("data-src", "data-original", "data-lazy-src", "data-lazy", "data-url", "data-echo"):
            if x not in lst:
                lst.append(x)
    for k in lst:
        v = a.get(k)
        if v is not None and str(v).strip() != "":
            return str(v).strip()
    return ""


def clean(s):
    return re.sub(r"\s+", " ", s.replace("\u00a0", " ").replace("\u200b", " ")).strip()


def apply_reg(val, field):
    if not val:
        return ""
    if field.get("r"):
        try:
            m = re.search(field["r"], val, re.S)
        except re.error:
            return val
        if not m:
            return ""
        g = int(field.get("g") or 1)
        try:
            return m.group(g) if g <= (m.lastindex or 0) or g == 0 else m.group(0)
        except Exception:
            return m.group(0)
    return val


def resolve(base, url):
    if url is None:
        return ""
    url = str(url).strip()
    if not url:
        return ""
    if re.match(r"^(https?:)?//", url, re.I):
        if url.startswith("//"):
            scheme = "https:"
            m = re.match(r"^(https?:)", base or "", re.I)
            if m:
                scheme = m.group(1)
            return scheme + url
        return url
    if base:
        return urljoin(base, url)
    return url


def pass_filters(node, filters):
    for f in filters or []:
        try:
            if f.get("h"):
                if not node.xpath(css_xpath(f["h"])):
                    return False
            elif f.get("nh"):
                if node.xpath(css_xpath(f["nh"])):
                    return False
            elif "te" in f:
                if clean(c_text(node)) != clean(f["te"]):
                    return False
            elif "tc" in f:
                if clean(f["tc"]) not in clean(c_text(node)):
                    return False
        except Exception:
            continue
    return True


def pick(node, field, base, html=""):
    if not field:
        return ""
    if field.get("whole"):
        return apply_reg(html, field)
    if node is None:
        return ""
    try:
        sel = field.get("s") or ""
        val = ""
        if sel in (":root", ""):
            candidates = [node]
        else:
            candidates = node.xpath(css_xpath(sel))
        for cand in candidates:
            if not pass_filters(cand, field.get("f")):
                continue
            if field.get("a"):
                val = attr_value(cand, field.get("as") or [field["a"]])
            else:
                val = c_text(cand)
            break
        val = apply_reg(val, field)
        if field.get("a"):
            val = str(val or "").strip()
            return resolve(base, val) if val else ""
        return clean(val)
    except Exception:
        return ""


def pick_list(node, field, base):
    out = []
    if not field or node is None:
        return out
    try:
        sel = field.get("s") or ""
        cands = [node] if sel in (":root", "") else node.xpath(css_xpath(sel))
        for cand in cands:
            if not pass_filters(cand, field.get("f")):
                continue
            v = attr_value(cand, field.get("as") or [field["a"]]) if field.get("a") else c_text(cand)
            if v:
                out.append(resolve(base, str(v).strip()))
    except Exception:
        pass
    return out


def parse_strings(arr_text):
    out = []
    i = 0
    n = len(arr_text)
    while i < n:
        ch = arr_text[i]
        if ch in "\"'`":
            quote = ch
            buf = []
            i += 1
            while i < n:
                c = arr_text[i]
                if c == "\\":
                    buf.append(c + arr_text[i + 1])
                    i += 2
                    continue
                if c == quote:
                    i += 1
                    break
                buf.append(c)
                i += 1
            out.append(unescape("".join(buf)))
        else:
            i += 1
    return out


def unescape(s):
    def u4(m):
        return chr(int(m.group(1), 16))

    s = re.sub(r"\\u([0-9a-fA-F]{4})", u4, s)
    s = re.sub(r"\\x([0-9a-fA-F]{2})", u4, s)
    return re.sub(r"\\(.)", r"\1", s)


def balanced(text, start, open_ch, close_ch):
    depth = 0
    quote = None
    i = start
    while i < len(text):
        ch = text[i]
        if quote:
            if ch == "\\":
                i += 2
                continue
            if ch == quote:
                quote = None
        elif ch in "\"'`":
            quote = ch
        elif ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return text[start:i + 1]
        i += 1
    return ""


def js_var(html, path, sep=None):
    name = str(path or "").split(".")[-1]
    best, best_score = [], -1

    def score(items):
        nonlocal best, best_score
        sc = sum(1 for x in items if re.match(r"^(https?:)?//", x) or re.search(r"\.(jpe?g|png|webp|gif|bmp|avif)(\?|$)", x, re.I))
        if 0 < len(items) <= 5:
            sc += 1
        if sc > best_score:
            best, best_score = items, sc

    for m in re.finditer(re.escape(name) + r"\s*[:=]\s*\[", html):
        start = m.end() - 1
        bal = balanced(html, start, "[", "]")
        items = parse_strings(bal)
        if items:
            score(items)
    if best_score < 0:
        for m in re.finditer(re.escape(name) + r"\s*[:=]\s*([\"'])", html):
            q = m.group(1)
            i = m.end()
            buf = []
            while i < len(html):
                c = html[i]
                if c == "\\":
                    buf.append(c + html[i + 1])
                    i += 2
                    continue
                if c == q:
                    break
                buf.append(c)
                i += 1
            s = unescape("".join(buf))
            parts = s.split(sep) if sep else re.split(r"[,\n]\s*", s)
            if parts:
                score(parts)
    return best


def rw_apply(spec, u):
    for k, v in (spec.get("rw") or {}).items():
        if k in u:
            u = u.replace(k, v)
    return u


def finalize(images, spec, page):
    out, seen = [], set()
    for u in images:
        u = str(u or "").strip()
        if not u:
            continue
        if spec.get("pre") and not re.match(r"^(https?:)?//", u):
            pre = spec["pre"].rstrip("/")
            u = pre + ("" if u.startswith("/") else "/") + u
        if not re.match(r"^(https?:)?//", u):
            u = resolve(spec.get("ref") or page, u)
        if u.startswith("//"):
            u = "https:" + u
        u = rw_apply(spec, u)
        if not re.match(r"^https?://", u, re.I) or u in seen:
            continue
        seen.add(u)
        out.append(u)
    return out


def raw_images(html, spec, page):
    text = html or ""
    cut = spec.get("cut")
    if cut:
        if cut[0]:
            a = text.find(cut[0])
            if a >= 0:
                text = text[a:]
        if cut[1]:
            b = text.find(cut[1])
            if b >= 0:
                text = text[:b]
    for k, v in (spec.get("crep") or {}).items():
        text = text.replace(k, v)
    blocks = [text]
    if spec.get("list"):
        flags = re.S
        try:
            blocks = [m.group(1) if m.groups() else m.group(0) for m in re.finditer(spec["list"], text, flags)]
        except re.error:
            blocks = []
    out = []
    g = int(spec.get("g") or 1)
    for blk in blocks:
        try:
            for m in re.finditer(spec["img"], blk, re.S):
                val = None
                if g and (m.lastindex or 0) >= g:
                    val = m.group(g)
                if val is None:
                    val = m.group(0)
                if spec.get("split"):
                    out.extend(x for x in val.split(spec["split"]) if x.strip())
                elif val and val.strip():
                    out.append(val)
        except re.error:
            continue
    return finalize(out, spec, page)


def load_images(html, doc, content, page):
    if not content:
        raise ValueError("no content rule")
    m = content.get("m")
    if m == "imgs":
        vals = pick_list(doc, {"s": content["s"], "a": content["a"], "as": content.get("as") or [content["a"]]}, page)
        return finalize(vals, content, page)
    if m == "var":
        return finalize(js_var(html, content.get("v"), content.get("sep")), content, page)
    if m == "raw":
        return raw_images(html, content, page)
    imgs = []
    item = content.get("item") or {}
    sel = item.get("s") or ""
    els = [doc] if sel in (":root", "") else doc.xpath(css_xpath(sel))
    for el in els:
        if not pass_filters(el, item.get("f")):
            continue
        vals = pick_list(el, content.get("img"), page)
        if not vals:
            one = pick(el, content.get("img"), page, html)
            if one:
                vals = [one]
        imgs.extend(vals)
        if sel in (":root", ""):
            break
    return finalize(imgs, content, page)


def parse_comics(doc, html, spec, page):
    out = []
    if not spec:
        return out
    sel = (spec.get("item") or {}).get("s") or ""
    els = [doc] if sel in (":root", "") else doc.xpath(css_xpath(sel))
    for el in els:
        if not pass_filters(el, (spec.get("item") or {}).get("f")):
            continue
        title = pick(el, spec.get("name"), page, html)
        detail = pick(el, spec.get("detail"), page, html)
        if not title or not detail:
            continue
        item = {"title": title, "id": detail, "cover": pick(el, spec.get("cover"), page, html)}
        sub = pick(el, spec.get("author"), page, html)
        if sub:
            item["subTitle"] = sub
        out.append(item)
    return out


def main():
    repo = sys.argv[1]
    limit = int(sys.argv[sys.argv.index("--limit") + 1]) if "--limit" in sys.argv else 1000
    tmo = int(sys.argv[sys.argv.index("--timeout") + 1]) if "--timeout" in sys.argv else 15
    only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else ""
    start = int(sys.argv[sys.argv.index("--start") + 1]) if "--start" in sys.argv else 0
    idx = json.load(open(os.path.join(repo, "comic", "index.json"), encoding="utf-8"))
    stats = {"explore": 0, "search": 0, "detail": 0, "ep": 0, "n": 0}
    for e in idx[start:]:
        if only and only not in e["key"] and only not in e["name"]:
            continue
        if stats["n"] >= limit:
            break
        js = open(os.path.join(repo, "comic", e["fileName"]), encoding="utf-8").read()
        cfg = json.loads(CONFIG_RE.search(js).group(1))
        res = {"key": cfg["key"], "name": cfg["name"]}
        stats["n"] += 1
        headers = dict(cfg.get("headers") or {})
        try:
            # explore
            comics = []
            if cfg.get("explore") and cfg.get("list"):
                tab = cfg["explore"][0]
                url = tab["u"].replace("{page}", "1")
                r = requests.get(url, headers=headers, timeout=tmo, verify=False)
                res["listHTTP"] = r.status_code
                doc = LH.fromstring(r.text)
                comics = parse_comics(doc, r.text, cfg["list"], url)
                res["items"] = len(comics)
                if comics:
                    stats["explore"] += 1
            if not comics and cfg.get("search"):
                sp = cfg["search"]
                url = sp["u"].replace("{kw}", "%E6%96%97%E7%A0%B4").replace("{page}", "1")
                if sp.get("m") == "POST":
                    body = {k: str(v).replace("{kw}", "斗破").replace("{page}", "1") for k, v in (sp.get("b") or {}).items()}
                    r = requests.post(url, data=body, headers=headers, timeout=tmo, verify=False)
                else:
                    r = requests.get(url, headers=headers, timeout=tmo, verify=False)
                res["searchHTTP"] = r.status_code
                doc = LH.fromstring(r.text)
                comics = parse_comics(doc, r.text, sp["list"], url)
                res["searchItems"] = len(comics)
                if comics:
                    stats["search"] += 1
            if not comics:
                print(json.dumps(res, ensure_ascii=False))
                continue
            comic = comics[0]
            res["first"] = comic["title"][:24]
            ch = (cfg.get("detail") or {}).get("chapters")
            r2 = requests.get(comic["id"], headers=headers, timeout=tmo, verify=False)
            doc2 = LH.fromstring(r2.text)
            chapters = []
            if ch:
                els = [doc2] if (ch["item"].get("s") or "") in (":root", "") else doc2.xpath(css_xpath(ch["item"]["s"]))
                for el in els:
                    if not pass_filters(el, ch["item"].get("f")):
                        continue
                    nm = pick(el, ch.get("name"), comic["id"], r2.text) or "?"
                    cu = pick(el, ch.get("url"), comic["id"], r2.text)
                    if cu:
                        chapters.append((nm, cu))
                if ch.get("rev"):
                    chapters.reverse()
            res["chapters"] = len(chapters)
            if chapters:
                stats["detail"] += 1
                ep = chapters[0][1]
                hh = dict(headers)
                if (cfg.get("content") or {}).get("ref"):
                    hh["Referer"] = cfg["content"]["ref"]
                r3 = requests.get(ep, headers=hh, timeout=tmo, verify=False)
                doc3 = LH.fromstring(r3.text)
                try:
                    imgs = load_images(r3.text, doc3, cfg.get("content"), ep)
                except Exception:
                    imgs = []
                if not imgs and len(r3.text) < 6000:
                    mred = re.search(r"""(?:location\.(?:replace|assign)\s*\(\s*|location\.href\s*=\s*|window\.location\s*=\s*)["']([^"']+)["']""", r3.text)
                    if mred:
                        u2 = urljoin(ep, mred.group(1))
                        r4 = requests.get(u2, headers=hh, timeout=tmo, verify=False)
                        imgs = load_images(r4.text, LH.fromstring(r4.text), cfg.get("content"), u2)
                res["images"] = len(imgs)
                if imgs:
                    stats["ep"] += 1
                else:
                    res["imgErr"] = "0 images"
        except Exception as ex:  # noqa: BLE001
            res["error"] = "%s: %s" % (type(ex).__name__, str(ex)[:100])
        print(json.dumps(res, ensure_ascii=False))
    print("SUMMARY", json.dumps(stats))


if __name__ == "__main__":
    import urllib3
    urllib3.disable_warnings()
    main()
