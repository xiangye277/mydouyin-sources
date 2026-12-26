# -*- coding: utf-8 -*-
"""Build a Venera comic source descriptor from a MangaBox (manh_*) comic rule."""
from __future__ import annotations

import json
import re
from urllib.parse import urlparse

from mb_xpath import Unsupported, parse_field

KEY_BAD = re.compile(r"[^A-Za-z0-9_\-]")


def slug_key(name: str, cfg_id: str) -> str:
    ascii_part = re.sub(r"[^A-Za-z0-9]+", "_", name).strip("_")
    if not ascii_part or ascii_part.isdigit():
        ascii_part = "src%s" % (cfg_id or "")
    key = ascii_part.lower()[:48]
    if not key or key[0].isdigit():
        key = "mb_" + key
    return KEY_BAD.sub("_", key)


def _strip_dollar(regex: str | None):
    if not regex:
        return regex
    return regex


def _field(d, key, required=False):
    try:
        f = parse_field(d.get(key, ""))
    except Unsupported as e:
        if required:
            raise
        return None
    if f is None and required:
        raise Unsupported("missing field %s" % key)
    return f


def _compile_fields(d, keys, required_any=None):
    out = {}
    errors = {}
    for k in keys:
        raw = d.get(k, "")
        if not isinstance(raw, str) or not raw.strip() or raw.strip() in ("#", "@"):
            continue
        try:
            f = parse_field(raw)
        except Unsupported as e:
            errors[k] = str(e)
            continue
        if f is not None:
            out[k] = f
    return out, errors


def _url_template(u: str, tokens: dict) -> str:
    for k, v in tokens.items():
        u = u.replace(k, v)
    return u


def build_descriptor(rule: dict, key: str, name: str):
    """Returns (descriptor, warnings). Raises Unsupported when not convertible."""
    warns = []
    base = (rule.get("manh_ConfigUrl") or "").strip()
    if not base.startswith("http"):
        raise Unsupported("no base url")
    base = base.rstrip("/")
    host = urlparse(base).netloc

    headers = {}
    rh = rule.get("manh_ReqHead")
    if isinstance(rh, dict):
        for k, v in rh.items():
            if isinstance(v, str) and v.strip() and k.lower() not in ("host", "content-length", "accept-encoding", "connection"):
                headers[k] = v

    # ---------- explore ----------
    explore = []
    cc = rule.get("manh_ClassConfig") or {}
    for item in cc.get("manh_ClassArr") or []:
        if not isinstance(item, dict):
            continue
        u = (item.get("manh_ItemUrl") or "").strip()
        t = (item.get("manh_ItemName") or "").strip() or "分类"
        if not u.startswith("http"):
            continue
        url = _url_template(u, {"@": "{page}"})
        if "{page}" not in url:
            url = url + ("&" if "?" in url else "?") + "page={page}"
        explore.append({"title": t, "url": url})

    # ---------- list item parser ----------
    def list_spec(container):
        parser = container.get("manh_ClassParser") or {}
        item = parser.get("manh_ParListStr") or parser.get("manh_ParList") or ""
        if not item or not isinstance(item, str):
            raise Unsupported("no list selector")
        try:
            item_f = parse_field(item)
        except Unsupported as e:
            raise Unsupported("list selector: %s" % e)
        if not item_f or not item_f.get("s"):
            raise Unsupported("list selector empty")
        f, errs = _compile_fields(
            parser,
            ["manh_ParName", "manh_ParAuthor", "manh_ParIntro", "manh_ParImg", "manh_ParDetailUrl", "manh_ParUpdateState"],
        )
        if errs:
            warns.extend("list.%s: %s" % (k, v) for k, v in errs.items())
        if "manh_ParName" not in f and parser.get("manh_ParName"):
            warns.append("name selector unsupported")
        return {
            "item": item_f,
            "name": f.get("manh_ParName"),
            "author": f.get("manh_ParAuthor"),
            "intro": f.get("manh_ParIntro"),
            "cover": f.get("manh_ParImg"),
            "detail": f.get("manh_ParDetailUrl"),
            "update": f.get("manh_ParUpdateState"),
            "imgPre": (parser.get("manh_ImgPreUrl") or "").strip() or (container.get("manh_ImgPreUrl") or "").strip(),
            "pre": (parser.get("manh_PreUrl") or "").strip() or (container.get("manh_PreUrl") or "").strip(),
        }

    class_parser = None
    if explore:
        class_parser = list_spec(cc)

    # ---------- search ----------
    sc = rule.get("manh_SearchConfig") or {}
    surl = (sc.get("manh_SearchUrl") or "").strip()
    search = None
    if surl:
        if surl.startswith("http"):
            url = surl.replace("@", "{kw}").replace("#", "{page}")
            if "{kw}" not in url:
                url = url + ("&" if "?" in url else "?") + "q={kw}"
            try:
                search = {"url": url, "list": list_spec(sc)}
            except Unsupported as e:
                warns.append("search skipped: %s" % e)
                search = None

    # ---------- detail ----------
    dc = rule.get("manh_DetailConfig") or {}
    dp = dc.get("manh_DetailParser") or {}
    chapters = None
    dl = dp.get("manh_ParList") or ""
    if isinstance(dl, str) and dl.strip():
        try:
            item_f = parse_field(dl)
        except Unsupported as e:
            item_f = None
            warns.append("detail list unsupported: %s" % e)
        if item_f and item_f.get("s"):
            f, errs = _compile_fields(dp, ["manh_ParChapterName", "manh_ParChpaterUrl"])
            warns.extend("detail.%s: %s" % (k, v) for k, v in errs.items())
            if "manh_ParChpaterUrl" in f:
                chapters = {
                    "item": item_f,
                    "name": f.get("manh_ParChapterName"),
                    "url": f.get("manh_ParChpaterUrl"),
                    "reverse": str(dp.get("manh_ListSort", "")).strip() == "1",
                    "pre": (dc.get("manh_PreUrl") or "").strip(),
                }
    else:
        warns.append("no chapter list selector")
    detail = {"chapters": chapters}
    d_meta, derr = _compile_fields(dp, ["manh_ParAuthor", "manh_ParIntro", "manh_ParImg", "manh_ParUpdate"])
    warns.extend("detail.%s: %s" % (k, v) for k, v in derr.items())
    if d_meta.get("manh_ParIntro"):
        detail["intro"] = d_meta["manh_ParIntro"]
    if d_meta.get("manh_ParImg"):
        detail["cover"] = d_meta["manh_ParImg"]
    if d_meta.get("manh_ParAuthor"):
        detail["author"] = d_meta["manh_ParAuthor"]

    # ---------- content (image pages) ----------
    kc = rule.get("manh_ContentConfig") or {}
    kp = kc.get("manh_ContentParser") or {}
    content = None
    klist = kp.get("manh_ParList") or ""
    if not isinstance(klist, str):
        klist = ""
    if not klist and kp.get("manh_ParContent"):
        klist = kp.get("manh_ParContent")
        kp = dict(kp)
        kp.setdefault("manh_ParImg", "img/@src")
    if klist:
        try:
            item_f = parse_field(klist)
        except Unsupported as e:
            item_f = None
            warns.append("content list unsupported: %s" % e)
        if item_f:
            f, errs = _compile_fields(kp, ["manh_ParImg", "manh_ParContent"])
            warns.extend("content.%s: %s" % (k, v) for k, v in errs.items())
            img = f.get("manh_ParImg")
            if img is None and f.get("manh_ParContent"):
                img = {"s": "img", "a": "src", "r": None, "g": 1}
            if img is not None:
                content = {
                    "item": item_f,
                    "img": img,
                    "method": (kc.get("manh_ParserType") or "get").lower(),
                    "referer": (kc.get("manh_ReferUrl") or "").strip() or None,
                    "filter": [s for s in (kp.get("manh_ParFifterArr") or []) if isinstance(s, str) and s],
                    "imgPre": (kc.get("manh_ImgPreUrl") or "").strip(),
                    "pre": (kc.get("manh_PreUrl") or "").strip(),
                }
            else:
                warns.append("no image selector")
        else:
            warns.append("content list not parseable")
    else:
        warns.append("no content list selector")

    if not (class_parser or search) and not chapters and not content:
        raise Unsupported("nothing usable in rule")

    descriptor = {
        "key": key,
        "name": name,
        "base": base,
        "host": host,
        "headers": headers,
        "explore": explore,
        "exploreList": class_parser,
        "search": search,
        "detail": detail,
        "content": content,
    }
    return descriptor, warns
