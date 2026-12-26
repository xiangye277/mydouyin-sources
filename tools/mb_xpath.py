# -*- coding: utf-8 -*-
"""MangaBox (manh_*) rule JSON -> Venera ComicSource descriptor (Python side).

The converter understands the HTML/XPath subset used by MangaBox comic rules:
  * element steps with predicates:  [n] [@attr] [@attr='v']
  * functions: contains(), starts-with(), normalize-space() class test, not(), last()
  * trailing /@attr (attribute) and text()
  * "&regex#group" post-processing suffix
Rules that use JavaScript expressions or unsupported axes are reported instead of
being silently mis-translated.
"""
from __future__ import annotations

import re

VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


class Unsupported(Exception):
    pass


def split_top(s: str, sep: str) -> list[str]:
    """Split on sep, ignoring separators inside quotes or [ ] ( ) brackets."""
    out, cur, depth, quote = [], [], 0, None
    for ch in s:
        if quote:
            cur.append(ch)
            if ch == quote:
                quote = None
            continue
        if ch in ("'", '"'):
            quote = ch
            cur.append(ch)
        elif ch in "[(":
            depth += 1
            cur.append(ch)
        elif ch in "])":
            depth -= 1
            cur.append(ch)
        elif ch == sep and depth == 0:
            out.append("".join(cur))
            cur = []
        else:
            cur.append(ch)
    out.append("".join(cur))
    return out


def _css_escape(v: str) -> str:
    return v.replace("\\", "\\\\").replace('"', '\\"')


def _class_test(pred: str):
    m = re.fullmatch(
        r"contains\s*\(\s*concat\s*\(\s*' '\s*,\s*normalize-space\s*\(\s*@class\s*\)\s*,\s*' '\s*\)\s*,\s*' ([^']*) '\s*\)",
        pred,
    )
    if m:
        return m.group(1).strip()
    m = re.fullmatch(r"@class\s*=\s*'([^']*)'", pred) or re.fullmatch(r'@class\s*=\s*"([^"]*)"', pred)
    if m:
        return m.group(1).strip()
    return None


def predicate_to_css(pred: str, tag: str) -> str:
    pred = pred.strip()
    if not pred:
        return ""
    cls = _class_test(pred)
    if cls:
        return "".join("." + c for c in cls.split())
    if pred.isdigit():
        n = int(pred)
        if n == 1 and tag in ("*", ""):
            return ":first-child"
        base = ":nth-of-type(%d)" % n if tag not in ("", "*") else ":nth-child(%d)" % n
        return base
    if pred == "last()":
        return ":last-of-type" if tag not in ("", "*") else ":last-child"
    if pred == "position()=1":
        return ":first-of-type" if tag not in ("", "*") else ":first-child"
    m = re.fullmatch(r"@([A-Za-z0-9_:\-]+)\s*=\s*(['\"])(.*?)\2", pred)
    if m:
        return '[%s="%s"]' % (m.group(1).lower(), _css_escape(m.group(3)))
    m = re.fullmatch(r"@([A-Za-z0-9_:\-]+)", pred)
    if m:
        return "[%s]" % m.group(1).lower()
    m = re.fullmatch(r"contains\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred)
    if m:
        return '[%s*="%s"]' % (m.group(1).lower(), _css_escape(m.group(3)))
    m = re.fullmatch(r"starts-with\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred)
    if m:
        return '[%s^="%s"]' % (m.group(1).lower(), _css_escape(m.group(3)))
    m = re.fullmatch(r"ends-with\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred)
    if m:
        return '[%s$="%s"]' % (m.group(1).lower(), _css_escape(m.group(3)))
    m = re.fullmatch(r"not\s*\((.*)\)", pred)
    if m:
        inner = predicate_to_css(m.group(1), "")
        if inner.startswith("[") or inner.startswith(".") or inner.startswith(":"):
            return ":not(%s)" % inner
        raise Unsupported("not(%s)" % pred)
    if re.fullmatch(r"normalize-space\s*\(\s*@[A-Za-z0-9_:\-]+\s*\)\s*=\s*['\"].*['\"]", pred):
        m = re.search(r"@([A-Za-z0-9_:\-]+)\s*\)\s*=\s*['\"](.*)['\"]", pred)
        return '[%s="%s"]' % (m.group(1).lower(), _css_escape(m.group(2)))
    raise Unsupported("predicate %r" % pred)


def _split_steps(xp: str):
    """Return list of (combinator, step) where combinator is ' ' or '>'."""
    steps, cur, depth, quote = [], [], 0, None
    i, n = 0, len(xp)
    comb = " "
    while i < n:
        ch = xp[i]
        if quote:
            cur.append(ch)
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in ("'", '"'):
            quote = ch
            cur.append(ch)
            i += 1
            continue
        if ch in "[(":
            depth += 1
            cur.append(ch)
            i += 1
            continue
        if ch in "])":
            depth -= 1
            cur.append(ch)
            i += 1
            continue
        if ch == "/" and depth == 0:
            if "".join(cur).strip():
                steps.append((comb, "".join(cur).strip()))
                cur = []
            # consume // or /
            if i + 1 < n and xp[i + 1] == "/":
                comb = " "
                i += 2
            else:
                comb = " "
                i += 1
            continue
        cur.append(ch)
        i += 1
    if "".join(cur).strip():
        steps.append((comb, "".join(cur).strip()))
    return steps


def xpath_to_css(xp: str):
    """Translate an XPath subset to CSS. Returns (css, attr, want_text)."""
    xp = xp.strip()
    if not xp or xp == "#":
        raise Unsupported("empty selector")
    if re.search(r"\b(document|window|Array\.|innerHTML|function|=>)\b", xp):
        raise Unsupported("javascript selector")
    if "::" in xp:
        raise Unsupported("xpath axis %r" % xp)
    attr = None
    want_text = False
    steps = _split_steps(xp)
    if not steps:
        raise Unsupported("empty selector")
    # trailing @attr or text()
    while steps:
        _, last = steps[-1]
        if last.startswith("@"):
            attr = last[1:].strip().lower()
            steps.pop()
            break
        if last == "text()":
            want_text = True
            steps.pop()
            break
        if last == ".":
            steps.pop()
            continue
        break
    if not steps:
        return ("", attr, want_text)
    parts = []
    for idx, (comb, step) in enumerate(steps):
        if step == ".":
            continue
        m = re.match(r"^([A-Za-z0-9_\-:*]+)?(.*)$", step, re.S)
        tag = (m.group(1) or "").strip()
        rest = (m.group(2) or "").strip()
        if "(" in tag:  # function step like text() / comment()
            raise Unsupported("step %r" % step)
        preds = []
        while rest:
            if not rest.startswith("["):
                raise Unsupported("step %r" % step)
            depth, quote = 0, None
            for i, ch in enumerate(rest):
                if quote:
                    if ch == quote:
                        quote = None
                    continue
                if ch in ("'", '"'):
                    quote = ch
                elif ch == "[":
                    depth += 1
                elif ch == "]":
                    depth -= 1
                    if depth == 0:
                        preds.append(rest[1:i])
                        rest = rest[i + 1 :].strip()
                        break
            else:
                raise Unsupported("unbalanced predicate in %r" % step)
        css_tag = tag if tag and tag != "*" else "*"
        css = css_tag
        for p in preds:
            css += predicate_to_css(p, tag)
        parts.append((comb, css))
    out = ""
    for i, (comb, css) in enumerate(parts):
        if i == 0:
            out += css
        else:
            out += (" " if comb == " " else " > ") + css
    return (out, attr, want_text)


def parse_field(raw):
    """Parse a MangaBox field selector. Returns dict or None (empty/#)."""
    if not isinstance(raw, str):
        return None
    raw = raw.strip()
    if not raw or raw == "#" or raw == "@":
        return None
    regex = None
    group = 1
    sel = raw
    if "&" in raw:
        sel, rest = raw.split("&", 1)
        m = re.match(r"^(.*?)(?:#(\d+))?$", rest, re.S)
        if m:
            regex = m.group(1) if m.group(1) else None
            group = int(m.group(2)) if m.group(2) else 1
        sel = sel.strip()
    if sel == "#":
        return None
    if re.search(r"^(?:document\.|window\.|Array\.)", sel) or "querySelector" in sel or "innerHTML" in sel:
        if re.match(r"^document\.documentElement\.innerHTML$", sel):
            return {"s": ":root", "a": None, "r": regex, "g": group}
        raise Unsupported("javascript selector %r" % raw)
    css, attr, want_text = xpath_to_css(sel)
    return {"s": css, "a": attr, "r": regex, "g": group}
