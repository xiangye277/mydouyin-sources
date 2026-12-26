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

# Explicitly adult-only sources stay out of the public index.
NSFW_PATTERN = re.compile(
    r"hentai|nhentai|ehentai|jmcomic|禁漫|18禁|18comic|z18|H漫|肉漫|成人|紳士|绅士|picacg|pica|禁漫岛|"
    r"po18|po文|腐宅|耽美|一耽|肉文|肉|淫|无码|有码|a漫|zA漫|x漫画|y龙|Hentai|3Hentaic|adult|nsfw",
    re.I,
)


def is_nsfw(name: str) -> bool:
    return bool(NSFW_PATTERN.search(name or ""))


def comic_type(rule: dict) -> bool:
    t = rule.get("manh_ConfigType")
    if t is None:
        return True
    return str(t) in ("0", "10", "")


def is_complete(desc: dict) -> bool:
    has_catalog = bool(desc.get("explore") and desc.get("exploreList")) or bool(desc.get("search"))
    return bool(has_catalog and (desc.get("detail") or {}).get("chapters") and desc.get("content"))


def main(raw_dir: str, repo_dir: str):
    src_dir = os.path.join(repo_dir, "comic", "sources")
    os.makedirs(src_dir, exist_ok=True)
    for old in os.listdir(src_dir):
        if old.endswith(".js"):
            os.remove(os.path.join(src_dir, old))
    out_index = []
    report = []
    used_keys = set()
    for fname in sorted(os.listdir(raw_dir)):
        if not fname.endswith(".json"):
            continue
        try:
            rule = json.load(open(os.path.join(raw_dir, fname), encoding="utf-8"))
        except Exception as e:
            report.append({"file": fname, "status": "error", "reason": str(e)})
            continue
        if not isinstance(rule, dict) or "manh_ConfigName" not in rule or not comic_type(rule):
            continue
        name = str(rule.get("manh_ConfigName") or fname[:-5]).strip()
        if is_nsfw(name):
            report.append({"file": fname, "name": name, "status": "skip-adult"})
            continue
        key = slug_key(name, str(rule.get("manh_ConfigId") or ""))
        base_key, n = key, 2
        while key in used_keys:
            key = "%s_%d" % (base_key, n)
            n += 1
        used_keys.add(key)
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
            report.append({"file": fname, "name": name, "status": "incomplete", "reason": "; ".join(warns) or "missing parts"})
            continue
        js = RUNTIME.replace("/*__MB_CONFIG__*/ null", json.dumps(desc, ensure_ascii=False))
        cls = "S_" + re.sub(r"[^A-Za-z0-9]", "_", key)
        js = js + "\nclass %s extends ComicSource { constructor() { super(); mbInstall(this); } }\n" % cls
        open(os.path.join(src_dir, key + ".js"), "w", encoding="utf-8", newline="\n").write(js)
        out_index.append({
            "key": key,
            "name": name,
            "fileName": "sources/%s.js" % key,
            "version": "0.1.0",
            "description": "MangaBox 规则转换（%s）" % ("；".join(sorted(set(w.split(":")[0] for w in warns))) if warns else "无警告"),
        })
        report.append({"file": fname, "name": name, "status": "ok" if not warns else "ok-with-warnings", "warnings": warns})
    json.dump(out_index, open(os.path.join(repo_dir, "comic", "index.json"), "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=2)
    json.dump(report, open(os.path.join(repo_dir, "tools", "comic_report.json"), "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=2)
    return out_index, report


if __name__ == "__main__":
    idx, rep = main(sys.argv[1], sys.argv[2])
    kinds = {}
    for r in rep:
        kinds[r["status"]] = kinds.get(r["status"], 0) + 1
    print("indexed:", len(idx), kinds)
    for r in rep:
        if r["status"] not in ("ok", "ok-with-warnings", "skip-adult"):
            print("  ", r["file"], r["status"], r.get("reason", "")[:120])
