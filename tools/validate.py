# -*- coding: utf-8 -*-
"""Repository self-check. Exits non-zero when an invariant breaks.

Usage: python tools/validate.py [repo_dir]
"""
from __future__ import annotations

import json
import os
import re
import sys

CONFIG_RE = re.compile(r"const MB_CONFIG = (\{.*?\});\n", re.S)
KEY_RE = re.compile(r"^[A-Za-z0-9_\-]{1,64}$")
COMIC_TYPES = {None, "", "0", "10"}


def load_config(js_path):
    js = open(js_path, encoding="utf-8").read()
    m = CONFIG_RE.search(js)
    if not m:
        raise ValueError("MB_CONFIG not found")
    return json.loads(m.group(1))


def validate(repo):
    errors = []
    index_path = os.path.join(repo, "comic", "index.json")
    if not os.path.isfile(index_path):
        return ["comic/index.json missing"]
    index = json.loads(open(index_path, encoding="utf-8").read())
    if not isinstance(index, list) or not index:
        return ["comic/index.json must be a non-empty array"]
    seen = set()
    src_dir = os.path.join(repo, "comic")
    for i, entry in enumerate(index):
        for k in ("key", "name", "fileName"):
            if not entry.get(k):
                errors.append("entry %d missing %s" % (i, k))
        key = entry.get("key", "")
        if not KEY_RE.match(key):
            errors.append("entry %d bad key %r" % (i, key))
        if key in seen:
            errors.append("duplicate key %r" % key)
        seen.add(key)
        path = os.path.join(src_dir, entry.get("fileName", ""))
        if not os.path.isfile(path):
            errors.append("%s: file missing (%s)" % (key, path))
            continue
        js = open(path, encoding="utf-8").read()
        if "extends ComicSource" not in js:
            errors.append("%s: no ComicSource subclass" % key)
        if "mbInstall(this)" not in js:
            errors.append("%s: no mbInstall call" % key)
        try:
            cfg = load_config(path)
        except Exception as e:  # noqa: BLE001
            errors.append("%s: %s" % (key, e))
            continue
        if cfg.get("v") != 2:
            errors.append("%s: descriptor version is not 2" % key)
        if cfg.get("key") != key:
            errors.append("%s: config key mismatch %r" % (key, cfg.get("key")))
        detail = cfg.get("detail") or {}
        if not (detail.get("chapters") or {}).get("item"):
            errors.append("%s: no chapter list" % key)
        content = cfg.get("content") or {}
        if not content:
            errors.append("%s: no content rule" % key)
        elif content.get("m") not in ("html", "imgs", "var", "raw"):
            errors.append("%s: bad content mode %r" % (key, content.get("m")))
        elif content.get("m") == "html" and not content.get("img"):
            errors.append("%s: html content without img field" % key)
        has_catalog = bool(cfg.get("explore") and cfg.get("list")) or bool(cfg.get("search"))
        if not has_catalog:
            errors.append("%s: neither explore nor search" % key)
    raw_dir = os.path.join(repo, "raw", "mangabox")
    if not os.path.isdir(raw_dir):
        return errors + ["raw/mangabox missing"]
    raw_files = [f for f in os.listdir(raw_dir) if f.endswith(".json")]
    if not raw_files:
        errors.append("raw/mangabox is empty")
    for f in raw_files:
        try:
            with open(os.path.join(raw_dir, f), encoding="utf-8") as fh:
                d = json.load(fh)
            if "manh_ConfigName" not in d:
                errors.append("raw/%s is not a MangaBox rule" % f)
            if str(d.get("manh_ConfigType") or "") not in COMIC_TYPES:
                errors.append("raw/%s is not a comic rule" % f)
        except Exception as e:  # noqa: BLE001
            errors.append("raw/%s: %s" % (f, e))
    if os.path.isdir(os.path.join(repo, "novel")):
        errors.append("novel/ directory must not exist")
    return errors


def main():
    repo = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    errors = validate(repo)
    idx = json.loads(open(os.path.join(repo, "comic", "index.json"), encoding="utf-8").read())
    raw_n = len([f for f in os.listdir(os.path.join(repo, "raw", "mangabox")) if f.endswith(".json")])
    print("comic sources: %d, raw rules: %d, errors: %d" % (len(idx), raw_n, len(errors)))
    for e in errors:
        print(" -", e)
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
