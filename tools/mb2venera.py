# -*- coding: utf-8 -*-
"""Build a Venera comic source descriptor (v2) from one MangaBox manh_* rule."""
from __future__ import annotations

import json
import re
from urllib.parse import urlparse

from mb_xpath import Unsupported, parse_field

KEY_BAD = re.compile(r"[^A-Za-z0-9_\-]")

LIST_KEYS = ["manh_ParName", "manh_ParAuthor", "manh_ParIntro", "manh_ParImg", "manh_ParDetailUrl"]


def slug_key(name, cfg_id):
    ascii_part = re.sub(r"[^A-Za-z0-9]+", "_", name or "").strip("_")
    if not ascii_part or ascii_part.isdigit():
        ascii_part = "src%s" % (cfg_id or "")
    key = ascii_part.lower()[:48]
    if not key or key[0].isdigit():
        key = "mb_" + key
    return KEY_BAD.sub("_", key)


def _parse(raw):
    return parse_field(raw)


def _clean_headers(rh):
    out = {}
    if isinstance(rh, dict):
        for k, v in rh.items():
            if not isinstance(k, str) or not isinstance(v, str):
                continue
            if not k.strip() or not v.strip():
                continue
            if k.lower() in ("host", "content-length", "accept-encoding", "connection"):
                continue
            if k.lower() == "content-type":
                continue
            out[k] = v
    return out


def _js_img_spec(raw):
    """Interpret MangaBox web/JS image expressions. Returns dict or None."""
    s = (raw or "").strip()
    if not s:
        return None
    m = re.search(r"document\.querySelectorAll\(\s*(['\"])(.*?)\1\s*\)\s*,\s*img\s*=>\s*img\.dataset\.([A-Za-z0-9_]+)", s)
    if m:
        sel = m.group(2)
        ds = m.group(3)
        kebab = re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", ds).lower()
        return {"m": "imgs", "s": sel, "a": "data-" + kebab}
    m = re.search(r"querySelectorAll\(\s*(['\"])(.*?)\1\s*\)", s)
    if m and ("getAttribute" in s or "dataset" in s):
        am = re.search(r"getAttribute\(\s*(['\"])(.*?)\1\s*\)", s) or re.search(r"dataset\.([A-Za-z0-9_]+)", s)
        attr = None
        if am:
            attr = am.group(2) if am.lastindex == 2 else "data-" + re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", am.group(1)).lower()
        if attr:
            return {"m": "imgs", "s": m.group(2), "a": attr}
    m = re.search(r"([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\.join\(\s*\)", s)
    if m:
        path = m.group(1)
        return {"m": "var", "v": path}
    if re.fullmatch(r"[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*", s):
        return {"m": "var", "v": s}
    return None


def _parse_regex_field(raw):
    """MangaBox regex field: '&pattern#group' or 'pattern#group'."""
    s = (raw or "").strip()
    if not s:
        return None, 1
    if s.startswith("&"):
        s = s[1:]
    group = 1
    m = re.match(r"^(.*?)#(\d+)\s*$", s, re.S)
    if m:
        s = m.group(1)
        group = int(m.group(2))
    return (s or None), group


def content_spec(rule, warns):
    kc = rule.get("manh_ContentConfig") or {}
    kp = kc.get("manh_ContentParser") or {}
    ptype_raw = str(kc.get("manh_ParserType") or "").lower()
    pt = str(kp.get("manh_ParserType") if kp.get("manh_ParserType") is not None else "")
    plist = kp.get("manh_ParList") or ""
    pimg = kp.get("manh_ParImg") or ""
    plist1 = kp.get("manh_ParList1") or ""
    sep = kp.get("manh_ParSep") or None
    pre = (kc.get("manh_PreUrl") or "").strip()
    if re.search(r"[()\[\]]|SinConf|params\.|qTcms\.|gethost|pageConfig|host", pre or ""):
        pre = ""
    rw = {}
    rwmap = kp.get("manh_ParImgUrlRepDic") or kc.get("manh_ParImgUrlRepDic")
    if isinstance(rwmap, dict):
        for a, b in rwmap.items():
            if isinstance(a, str) and isinstance(b, str) and a and b:
                rw[a] = b
    base_spec = {"pre": pre or None, "sep": sep, "rw": rw or None, "ref": (kc.get("manh_ReferUrl") or None)}

    # --- JS expressions in manh_ParImg (webview rules) -------------------
    pimg_s = pimg if isinstance(pimg, str) else ""
    looks_js = bool(re.search(r"document\.|window\.|\.join\(|dataset|getAttribute|Array\.|\?\.", pimg_s))
    looks_var = bool(re.fullmatch(r"[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*", pimg_s.strip()))
    js = _js_img_spec(pimg) if (looks_js or looks_var) else None
    if isinstance(pimg, str) and pimg.strip().startswith("Array.isArray("):
        # window.params?.chapter_images ...
        var_name = "chapter_images"
        js = {"m": "var", "v": var_name}
    if js:
        spec = dict(js)
        spec.update({k: v for k, v in base_spec.items() if v is not None})
        if spec["m"] == "var":
            spec.setdefault("sep", ",")
        if not pre and pt in ("", "0", "1", "None", "null"):
            pass
        return spec
    if pimg and "(() =>" in pimg:
        warns.append("custom JS content extractor not supported")
        return None

    # --- ParList1 secondary selector (ParserType 10/21 families) -------
    if isinstance(plist1, str) and plist1.strip() and ("document." not in plist1):
        try:
            item = parse_field(plist1)
        except Unsupported as e:
            warns.append("parList1: %s" % e)
            item = None
        if item:
            img = None
            try:
                img = parse_field(pimg)
            except Unsupported as e:
                warns.append("content img: %s" % e)
            if img is None:
                img = {"s": "", "f": [], "a": "src"}
            spec = {"m": "html", "item": item, "img": img}
            spec.update({k: v for k, v in base_spec.items() if v is not None})
            return spec

    # --- raw regex modes (ParserType 12 / 3 / 4 and '&' regex fields) --
    raw_regex = isinstance(pimg, str) and (pimg.strip().startswith("&") or pt in ("12", "3", "4"))
    if raw_regex:
        img_re, group = _parse_regex_field(pimg)
        list_re = None
        if isinstance(plist, str) and plist.strip() and "document." not in plist and not plist.startswith("//") and not plist.startswith("./"):
            list_re = plist.strip()
        if not img_re:
            warns.append("raw regex has no image pattern")
            return None
        spec = {"m": "raw", "img": img_re, "g": group}
        if list_re:
            spec["list"] = list_re
        if kp.get("manh_ParCutBegin") or kp.get("manh_ParCutEnd"):
            spec["cut"] = [kp.get("manh_ParCutBegin") or "", kp.get("manh_ParCutEnd") or ""]
        rep = kp.get("manh_ParCutRep")
        if isinstance(rep, dict) and rep:
            spec["crep"] = {str(a): str(b) for a, b in rep.items()}
        if sep:
            spec["split"] = sep
        spec.update({k: v for k, v in base_spec.items() if v is not None})
        return spec

    # --- plain HTML item/image mode ------------------------------------
    if not isinstance(plist, str):
        plist = ""
    if plist.strip() and "document." not in plist:
        try:
            item = parse_field(plist)
        except Unsupported as e:
            warns.append("content list: %s" % e)
            item = None
        if item is None:
            return None
        try:
            img = parse_field(pimg) if pimg else None
        except Unsupported as e:
            warns.append("content img: %s" % e)
            img = None
        if img is None:
            img = {"s": "", "f": [], "a": "src"}
        spec = {"m": "html", "item": item, "img": img}
        spec.update({k: v for k, v in base_spec.items() if v is not None})
        return spec

    # --- whole-page regex fallback: ParList is document.* but ParImg is a raw regex
    if isinstance(plist, str) and plist.strip() and "document." in plist:
        img_re, group = _parse_regex_field(pimg) if isinstance(pimg, str) and (pimg.strip().startswith("&")) else (None, 1)
        if img_re:
            spec = {"m": "raw", "img": img_re, "g": group}
            if sep:
                spec["split"] = sep
            spec.update({k: v for k, v in base_spec.items() if v is not None})
            return spec
    warns.append("no content rule")
    return None


def list_spec(container, warns, prefix=""):
    parser = container.get("manh_ClassParser") or {}
    item = parser.get("manh_ParListStr") or parser.get("manh_ParList") or ""
    if not isinstance(item, str) or not item.strip():
        raise Unsupported("no list selector")
    item_f = parse_field(item)
    if not item_f or not item_f.get("s"):
        raise Unsupported("list selector empty")
    spec = {"item": item_f}
    for key, name in (("manh_ParName", "name"), ("manh_ParAuthor", "author"), ("manh_ParIntro", "intro"),
                      ("manh_ParImg", "cover"), ("manh_ParDetailUrl", "detail")):
        raw = parser.get(key, "")
        if not isinstance(raw, str) or not raw.strip() or raw.strip() in ("#", "@"):
            continue
        try:
            f = parse_field(raw)
        except Unsupported as e:
            warns.append("%s%s: %s" % (prefix, name, e))
            continue
        if f is not None:
            spec[name] = f
    return spec


def build_descriptor(rule, key, name):
    """Returns (descriptor, warnings). Raises Unsupported if nothing usable."""
    warns = []
    base = (rule.get("manh_ConfigUrl") or "").strip()
    if not base.startswith("http"):
        raise Unsupported("no base url")
    base = base.rstrip("/")
    host = urlparse(base).netloc
    headers = _clean_headers(rule.get("manh_ReqHead"))

    # ---------------- explore tabs ----------------
    explore = []
    cc = rule.get("manh_ClassConfig") or {}
    for item in cc.get("manh_ClassArr") or []:
        if not isinstance(item, dict):
            continue
        u = (item.get("manh_ItemUrl") or "").strip()
        t = (item.get("manh_ItemName") or "").strip() or "分类"
        if not u.startswith("http"):
            continue
        url = u.replace("@", "{page}").replace("#", "{page}")
        explore.append({"t": t, "u": url})

    class_list = None
    if explore:
        try:
            class_list = list_spec(cc, warns, "list.")
        except Unsupported as e:
            warns.append("class list: %s" % e)

    # ---------------- search ----------------
    search = None
    sc = rule.get("manh_SearchConfig") or {}
    surl = (sc.get("manh_SearchUrl") or "").strip()
    if surl.startswith("http"):
        post = str(sc.get("manh_RequestIsPost") or "") == "1" or bool(sc.get("manh_Params"))
        try:
            ls = list_spec(sc, warns, "search.")
        except Unsupported as e:
            warns.append("search skipped: %s" % e)
            ls = None
        if ls:
            if post:
                params = sc.get("manh_Params") if isinstance(sc.get("manh_Params"), dict) else {}
                body = {}
                for k, v in params.items():
                    if isinstance(v, str):
                        body[str(k)] = v.replace("@", "{kw}").replace("#", "{page}")
                spec = {"u": surl.replace("@", "{kw}").replace("#", "{page}"), "m": "POST", "b": body, "list": ls}
            else:
                spec = {"u": surl.replace("@", "{kw}").replace("#", "{page}"), "m": "GET", "list": ls}
            search = spec

    # ---------------- detail ----------------
    dc = rule.get("manh_DetailConfig") or {}
    dp = dc.get("manh_DetailParser") or {}
    detail = {}
    ch_raw = dp.get("manh_ParList") or ""
    ch_item = None
    if isinstance(ch_raw, str) and ch_raw.strip():
        try:
            ch_item = parse_field(ch_raw)
        except Unsupported as e:
            warns.append("chapters: %s" % e)
    if ch_item and ch_item.get("s") and ch_item["s"] != ":root":
        chapters = {"item": ch_item}
        for key2, name2 in (("manh_ParChapterName", "name"), ("manh_ParChpaterUrl", "url")):
            raw = dp.get(key2, "")
            if isinstance(raw, str) and raw.strip() and raw.strip() not in ("#", "@"):
                try:
                    f = parse_field(raw)
                except Unsupported as e:
                    warns.append("chapters.%s: %s" % (name2, e))
                    continue
                if f is not None:
                    chapters[name2] = f
        if "url" in chapters:
            chapters["rev"] = str(dp.get("manh_ListSort") or "0").strip() == "1"
            detail["chapters"] = chapters
        else:
            warns.append("chapters: no url rule")
    else:
        warns.append("chapters: no list rule")

    for key3, name3 in (("manh_ParIntro", "intro"), ("manh_ParImg", "cover"), ("manh_ParAuthor", "author")):
        raw = dp.get(key3, "")
        if isinstance(raw, str) and raw.strip() and raw.strip() not in ("#", "@"):
            try:
                f = parse_field(raw)
            except Unsupported as e:
                warns.append("detail.%s: %s" % (name3, e))
                continue
            if f is not None:
                detail[name3] = f

    content = content_spec(rule, warns)

    if not class_list and not search and not detail.get("chapters") and not content:
        raise Unsupported("nothing usable in rule")

    descriptor = {
        "v": 2,
        "key": key,
        "name": name,
        "base": base,
        "host": host,
        "headers": headers,
        "explore": explore,
        "list": class_list,
        "search": search,
        "detail": detail,
        "content": content,
    }
    return descriptor, warns
