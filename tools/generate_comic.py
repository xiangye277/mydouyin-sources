# -*- coding: utf-8 -*-
"""Generate Venera-compatible comic sources for MyDouyin from decrypted MangaBox rules.

Usage: python generate_comic.py <raw_dir> <repo_dir>
"""
from __future__ import annotations

import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from mb2venera import Unsupported, build_descriptor, slug_key  # noqa: E402

RUNTIME = open(os.path.join(HERE, "venera_runtime.js"), encoding="utf-8").read()

ADULT_HINT = re.compile(
    r"hentai|nhentai|ehentai|jmcomic|禁漫|18禁|18comic|z18|H漫|肉漫|成人|紳士|绅士|picacg|pica|禁漫岛|"
    r"po18|po文|腐宅|耽美|一耽|肉文|無碼|无码|有码|a漫|zA漫|x漫画|y龙|Hentai|3Hentaic|adult|nsfw",
    re.I,
)


def is_hentai(name):
    return bool(re.search(r"hentai|nhentai|ehentai|18禁|z18|H漫|肉漫|成人|无码|有码|禁漫|picacg|adult|nsfw", name or "", re.I))


def is_comic(rule):
    """Comic rules: ConfigType is 0, 10 (ranking lists) or absent."""
    t = rule.get("manh_ConfigType")
    if t is None or str(t) == "":
        return True
    return str(t) in ("0", "10")


def is_complete(desc):
    has_catalog = bool(desc.get("explore") and desc.get("list")) or bool(desc.get("search"))
    return bool(has_catalog and (desc.get("detail") or {}).get("chapters") and desc.get("content"))


def main(raw_dir, repo_dir):
    src_dir = os.path.join(repo_dir, "comic", "sources")
    os.makedirs(src_dir, exist_ok=True)
    for old in os.listdir(src_dir):
        if old.endswith(".js"):
            os.remove(os.path.join(src_dir, old))
    out_index = []
    report = []
    used = set()
    for fname in sorted(os.listdir(raw_dir)):
        if not fname.endswith(".json"):
            continue
        try:
            rule = json.load(open(os.path.join(raw_dir, fname), encoding="utf-8"))
        except Exception as e:  # noqa: BLE001
            report.append({"file": fname, "status": "error", "reason": str(e)})
            continue
        if not isinstance(rule, dict) or "manh_ConfigName" not in rule:
            continue
        if not is_comic(rule):
            report.append({"file": fname, "name": rule.get("manh_ConfigName"), "status": "skip-not-comic",
                           "reason": "manh_ConfigType=%s" % rule.get("manh_ConfigType")})
            continue
        name = str(rule.get("manh_ConfigName") or fname[:-5]).strip()
        key = slug_key(name, str(rule.get("manh_ConfigId") or ""))
        base_key, n = key, 2
        while key in used:
            key = "%s_%d" % (base_key, n)
            n += 1
        used.add(key)
        try:
            desc, warns = build_descriptor(rule, key, name)
        except Unsupported as e:
            report.append({"file": fname, "name": name, "status": "unsupported", "reason": str(e)})
            continue
        except Exception as e:  # noqa: BLE001
            report.append({"file": fname, "name": name, "status": "error", "reason": "%s: %s" % (type(e).__name__, e)})
            continue
        desc["source_file"] = fname
        desc["warnings"] = warns
        if not is_complete(desc):
            report.append({"file": fname, "name": name, "status": "incomplete",
                           "reason": "; ".join(warns) or "missing parts"})
            continue
        js = RUNTIME.replace("/*__MB_CONFIG__*/ null", json.dumps(desc, ensure_ascii=False))
        cls = "S_" + re.sub(r"[^A-Za-z0-9]", "_", key)
        js = js + "\nclass %s extends ComicSource { constructor() { super(); mbInstall(this); } }\n" % cls
        open(os.path.join(src_dir, key + ".js"), "w", encoding="utf-8", newline="\n").write(js)
        flags = []
        if is_hentai(name + " " + str(rule.get("manh_ConfigUrl") or "")) or ADULT_HINT.search(name):
            flags.append("nsfw")
        cm = (desc.get("content") or {}).get("m")
        if cm == "raw":
            flags.append("json-regex")
        elif cm == "var":
            flags.append("js-var")
        elif cm == "imgs":
            flags.append("css-list")
        if (desc.get("search") or {}).get("m") == "POST":
            flags.append("post-search")
        out_index.append({
            "key": key,
            "name": name,
            "fileName": "sources/%s.js" % key,
            "version": "0.2.0",
            "description": ("[%s] " % ",".join(flags) if flags else "") + "MangaBox 规则转换（实验性）",
        })
        report.append({"file": fname, "name": name, "status": "ok" if not warns else "ok-with-warnings",
                       "warnings": warns})
    with open(os.path.join(repo_dir, "comic", "index.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(out_index, fh, ensure_ascii=False, indent=2)
    with open(os.path.join(repo_dir, "tools", "comic_report.json"), "w", encoding="utf-8", newline="\n") as fh:
        json.dump(report, fh, ensure_ascii=False, indent=2)
    return out_index, report


if __name__ == "__main__":
    idx, rep = main(sys.argv[1], sys.argv[2])
    kinds = {}
    for r in rep:
        kinds[r["status"]] = kinds.get(r["status"], 0) + 1
    print("indexed:", len(idx), kinds)
    for r in rep:
        if r["status"] not in ("ok", "ok-with-warnings", "skip-not-comic"):
            print("  ", r["file"], r["status"], r.get("reason", "")[:110])
