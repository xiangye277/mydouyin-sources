# -*- coding: utf-8 -*-
"""Decrypt MangaBox (MangaBox / mayd) rule files into JSON.

MangaBox stores comic/novel site rules as Base64(AES-256-CBC(JSON)).
  key = SHA-256("y0j@P!s1u1$28^sn%Ms#9*s")
  iv  = 16 zero bytes, PKCS#7 padding

Usage:
    python decrypt_mangabox.py <input_dir_or_file> <output_dir>
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import re
import sys

from Crypto.Cipher import AES
from Crypto.Util.Padding import unpad

PASSWORD = "y0j@P!s1u1$28^sn%Ms#9*s"
KEY = hashlib.sha256(PASSWORD.encode("utf-8")).digest()
IV = b"\x00" * 16


def decrypt_text(text: str) -> str:
    raw = base64.b64decode(text.strip())
    return unpad(AES.new(KEY, AES.MODE_CBC, IV).decrypt(raw), 16).decode("utf-8")


def decrypt_file(path: str, out_dir: str) -> str:
    text = decrypt_text(open(path, encoding="utf-8", errors="ignore").read())
    try:
        data = json.loads(text, strict=False)
    except json.JSONDecodeError:
        data = json.loads(re.sub(r",(\s*[}\]])", r"\1", text), strict=False)
    os.makedirs(out_dir, exist_ok=True)
    out = os.path.join(out_dir, os.path.basename(path))
    json.dump(data, open(out, "w", encoding="utf-8", newline="\n"), ensure_ascii=False, indent=2)
    return out


def main():
    src, dst = sys.argv[1], sys.argv[2]
    files = []
    if os.path.isdir(src):
        files = [os.path.join(src, f) for f in sorted(os.listdir(src)) if f.endswith(".json") and not f.startswith(".")]
    else:
        files = [src]
    ok = bad = 0
    for f in files:
        try:
            decrypt_file(f, dst)
            ok += 1
        except Exception as e:  # noqa: BLE001
            bad += 1
            print("FAIL", os.path.basename(f), e)
    print("decrypted %d, failed %d -> %s" % (ok, bad, dst))


if __name__ == "__main__":
    main()
