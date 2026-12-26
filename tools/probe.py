# -*- coding: utf-8 -*-
"""Live probe for generated comic sources (approximate: uses lxml cssselect).

Usage: python probe.py <repo_dir> [--limit N]
Prints a compact line per source: explore/list/chapter/images counts.
This is a development aid; MyDouyin's own runtime is the real judge.
"""
from __future__ import annotations

import json
import os
import re
import sys

import requests
from lxml import html as LH

try:
    from cssselect import GenericTranslator
    Translator = GenericTranslator()
except Exception:  # pragma: no cover
    Translator = None


def css_to_xpath(sel):
    return Translator.css_to_xpath(sel, prefix="descendant-or-self::")


def pick(node, field, base=""):
    if not field or node is None:
        return ""
    sel = field.get("s") or ""
    try:
        if sel in ("", ":root"):
            target = node
        else:
            found = node.xpath(css_to_xpath(sel))
            if not found:
                return ""
            target = found[0]
        if not isinstance(target, str) and target.tag in ("string",):
            raise Exception("string result")
        if field.get("a"):
            val = ""
            if hasattr(target, "attrib"):
                val = target.attrib.get(field["a"], "")
                if not val and field["a"] == "src":
                    for alt in ("data-src", "data-original", "data-lazy-src", "data-lazy"):
                        if alt in target.attrib:
                            val = target.attrib[alt]
                            break
                if not val and field["a"] != "src":
                    val = target.attrib.get("data-" + field["a"], "")
            else:
                return ""
        else:
            val = target.text_content() if hasattr(target, "text_content") else str(target)
        r = field.get("r")
        if r and val:
            m = re.search(r, val)
            if m:
                try:
                    val = m.group(field.get("g") or 1)
                except Exception:
                    val = m.group(0)
        val = re.sub(r"\s+", " ", val).strip()
        if val and field.get("a") in ("href", "src", "data-src", "data-original") and base:
            from urllib.parse import urljoin
            val = urljoin(base + ("/" if not base.endswith("/") and not base.endswith(".html") else ""), val)
        return val
    except Exception:
        return ""


def main():
    repo = sys.argv[1]
    limit = 1000
    if "--limit" in sys.argv:
        limit = int(sys.argv[sys.argv.index("--limit") + 1])
    tmo = 10
    if "--timeout" in sys.argv:
        tmo = int(sys.argv[sys.argv.index("--timeout") + 1])
    idx = json.load(open(os.path.join(repo, "comic", "index.json"), encoding="utf-8"))
    ok_explore = ok_detail = ok_ep = 0
    rows = []
    for e in idx[:limit]:
        js = open(os.path.join(repo, "comic", e["fileName"]), encoding="utf-8").read()
        d = json.loads(re.search(r"const MB_CONFIG = (\{.*?\});\n", js, re.S).group(1))
        headers = d.get("headers") or {}
        status = {"name": d["name"], "key": d["key"]}
        try:
            tab = (d.get("explore") or [None])[0]
            if not tab:
                continue
            url = tab["url"].replace("{page}", "1")
            r = requests.get(url, headers=headers, timeout=tmo, verify=False)
            status["listHTTP"] = r.status_code
            doc = LH.fromstring(r.text)
            spec = d["exploreList"]
            sel = spec["item"]["s"]
            items = doc.xpath(css_to_xpath(sel))
            comic = None
            for it in items:
                t = pick(it, spec.get("name"), url)
                u = pick(it, spec.get("detail"), url)
                if t and u:
                    comic = {"title": t, "id": u, "cover": pick(it, spec.get("cover"), url)}
                    break
            status["items"] = len(items)
            status["first"] = (comic or {}).get("title", "")[:30]
            if comic:
                ok_explore += 1
                r2 = requests.get(comic["id"], headers=headers, timeout=tmo, verify=False)
                doc2 = LH.fromstring(r2.text)
                chs = d["detail"]["chapters"]
                els = doc2.xpath(css_to_xpath(chs["item"]["s"]))
                chs_out = []
                for el in els:
                    nm = pick(el, chs.get("name"), comic["id"]) or "?"
                    cu = pick(el, chs.get("url"), comic["id"])
                    if cu:
                        chs_out.append((nm, cu))
                status["chapters"] = len(chs_out)
                if chs_out:
                    ok_detail += 1
                    ep = chs_out[0][1]
                    c = d.get("content")
                    hh = dict(headers)
                    if c.get("referer"):
                        hh["Referer"] = c["referer"]
                    r3 = requests.get(ep, headers=hh, timeout=tmo, verify=False)
                    doc3 = LH.fromstring(r3.text)
                    imgs = []
                    for el in doc3.xpath(css_to_xpath(c["item"]["s"])):
                        v = pick(el if c["item"]["s"] != ":root" else doc3, c["img"], ep)
                        if v:
                            imgs.append(v)
                    status["images"] = len(imgs)
                    if imgs:
                        ok_ep += 1
        except Exception as ex:  # noqa: BLE001
            status["error"] = "%s: %s" % (type(ex).__name__, str(ex)[:80])
        rows.append(status)
        print(json.dumps(status, ensure_ascii=False))
    print("SUMMARY", json.dumps({"explore": ok_explore, "detail": ok_detail, "ep": ok_ep, "n": len(rows)}))


if __name__ == "__main__":
    import urllib3
    urllib3.disable_warnings()
    main()
