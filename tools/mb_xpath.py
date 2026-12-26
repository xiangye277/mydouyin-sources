# -*- coding: utf-8 -*-
"""MangaBox XPath subset -> CSS selector + JS filter list.

Returns field dicts understood by tools/venera_runtime.js:

    {"s": "<css>", "a": "attr", "as": [fallback attrs],
     "r": "<regex>", "g": 1, "f": [{"h": css}|{"nh": css}|{"te": text}|{"tc": text}]}
    {"whole": True, "r": ..., "g": 1}

Predicates that CSS cannot express (has-descendant, has-child, text match) become
runtime filters evaluated on each candidate element. Anything that needs real
JavaScript or unsupported XPath axes raises Unsupported.
"""
from __future__ import annotations

import re


class Unsupported(Exception):
    pass


JS_MARKERS = re.compile(r"\b(document|window|Array\.|params\.|cInfo\.|picTree|SinConf|=>|function\b)")


def split_top(s, sep):
    """Split on a string separator that sits outside quotes, brackets and parens."""
    out, cur, depth, quote = [], [], 0, None
    i, n = 0, len(s)
    while i < n:
        ch = s[i]
        if quote:
            cur.append(ch)
            if ch == "\\" and i + 1 < n:
                i += 1
                cur.append(s[i])
            elif ch == quote:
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
        elif ch in "])":
            depth -= 1
        if depth == 0 and s.startswith(sep, i):
            out.append("".join(cur))
            cur = []
            i += len(sep)
            continue
        cur.append(ch)
        i += 1
    out.append("".join(cur))
    return out


def _balance(s, start, open_ch, close_ch):
    depth, quote = 0, None
    i = start
    while i < len(s):
        ch = s[i]
        if quote:
            if ch == "\\":
                i += 1
            elif ch == quote:
                quote = None
        elif ch in ("'", '"'):
            quote = ch
        elif ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return -1


def _strip_parens(s):
    s = s.strip()
    while s.startswith("(") and _balance(s, 0, "(", ")") == len(s) - 1:
        s = s[1:-1].strip()
    return s


def _css_str(v):
    return v.replace("\\", "\\\\").replace('"', '\\"')


def _class_tokens(pred):
    """Match XPath class containment forms -> list of class names or None."""
    p = pred.strip()
    m = re.fullmatch(
        r"contains\s*\(\s*concat\s*\(\s*'\s'\s*,\s*normalize-space\s*\(\s*@class\s*\)\s*,\s*'\s'\s*\)\s*,\s*'\s*([^']*?)\s*'\s*\)",
        p,
    )
    if m:
        return m.group(1).split()
    m = re.fullmatch(r"contains\s*\(\s*@class\s*,\s*(['\"])(.*?)\1\s*\)", p)
    if m:
        return m.group(2).split()
    m = re.fullmatch(r"@class\s*=\s*(['\"])(.*?)\1", p)
    if m:
        return m.group(2).split()
    return None


def _path_like(pred):
    p = pred.strip()
    if p.startswith((".", "/")):
        return True
    return bool(re.match(r"^[A-Za-z*][A-Za-z0-9_\-*]*\s*(\[|/|$)", p)) and "(" not in p.split("[")[0]


def predicate_variants(pred):
    """Return list of (css_suffix, filters) alternatives."""
    pred = _strip_parens(pred)
    if "::" in pred:
        return [("", [])]
    if not pred:
        return [("", [])]

    parts = split_top(pred, " or ")
    if len(parts) > 1:
        out = []
        for p in parts:
            for css, f in predicate_variants(p.strip()):
                out.append((css, f))
        return out or [("", [])]

    parts = split_top(pred, " and ")
    if len(parts) > 1:
        acc = [("", [])]
        for p in parts:
            vs = predicate_variants(p.strip())
            acc = [(c + c2, f + f2) for c, f in acc for c2, f2 in vs]
        return acc

    m = re.fullmatch(r"not\s*\((.*)\)", pred, re.S)
    if m:
        inner = _strip_parens(m.group(1))
        if _path_like(inner):
            try:
                css = translate_path(inner)["s"]
            except Unsupported:
                return [("", [])]
            if css and " " not in css and "," not in css and not css.startswith(":"):
                return [("", [{"nh": css}])]
            return [("", [])]
        vs = predicate_variants(inner)
        if len(vs) == 1 and vs[0][0].startswith(("[", ".")) and not vs[0][1]:
            return [(":not(%s)" % vs[0][0], [])]
        return [("", [])]

    classes = _class_tokens(pred)
    if classes:
        return [("".join("." + c for c in classes), [])]

    m = re.fullmatch(r"contains\s*\(\s*(?:text\(\)|\.)\s*,\s*(['\"])(.*?)\1\s*\)", pred)
    if m:
        v = m.group(2).strip()
        return [("", [{"tc": v}] if v else [])]
    m = re.fullmatch(r"normalize-space\s*\(\s*\.\s*\)\s*=\s*(['\"])(.*?)\1", pred)
    if m:
        return [("", [{"te": m.group(2).strip()}])]
    if re.match(r"^(not\(|contains\(|normalize-space\(|translate\()", pred):
        return [("", [])]

    if pred.isdigit():
        return [(":nth-child(%s)" % pred, [])]
    if pred == "last()":
        return [(":last-child", [])]
    if pred == "position()=1":
        return [(":first-child", [])]
    if pred == "position()=last()":
        return [(":last-child", [])]

    classes = _class_tokens(pred)
    if classes:
        return [("".join("." + c for c in classes), [])]

    m = re.fullmatch(r"normalize-space\s*\(\s*@([A-Za-z0-9_:\-]+)\s*\)\s*=\s*(['\"])(.*?)\2", pred, re.S)
    if m:
        return [('[%s="%s"]' % (m.group(1).lower(), _css_str(m.group(3))), [])]
    m = re.fullmatch(r"normalize-space\s*\(\s*@([A-Za-z0-9_:\-]+)\s*\)\s*!=\s*(['\"])(.*?)\2", pred, re.S)
    if m:
        return [(('[%s]' % m.group(1).lower()) if m.group(3) == "" else "", [])]

    m = re.fullmatch(r"@([A-Za-z0-9_:\-]+)\s*=\s*(['\"])(.*?)\2", pred, re.S)
    if m:
        return [('[%s="%s"]' % (m.group(1).lower(), _css_str(m.group(3))), [])]
    m = re.fullmatch(r"@([A-Za-z0-9_:\-]+)\s*!=\s*(['\"])(.*?)\2", pred, re.S)
    if m:
        return [(('[%s]' % m.group(1).lower()) if m.group(3) == "" else "", [])]
    m = re.fullmatch(r"@([A-Za-z0-9_:\-]+)", pred)
    if m:
        return [("[%s]" % m.group(1).lower(), [])]

    m = re.fullmatch(r"contains\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred, re.S)
    if m:
        toks = m.group(3).split()
        if not toks:
            return [("", [])]
        return [("".join('[%s*="%s"]' % (m.group(1).lower(), _css_str(t)) for t in toks), [])]
    m = re.fullmatch(r"starts-with\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred, re.S)
    if m:
        return [('[%s^="%s"]' % (m.group(1).lower(), _css_str(m.group(3))), [])]
    m = re.fullmatch(r"ends-with\s*\(\s*@([A-Za-z0-9_:\-]+)\s*,\s*(['\"])(.*?)\2\s*\)", pred, re.S)
    if m:
        return [('[%s$="%s"]' % (m.group(1).lower(), _css_str(m.group(3))), [])]

    if _path_like(pred):
        try:
            css = translate_path(pred)["s"]
        except Unsupported:
            return [("", [])]
        if css and " " not in css and "," not in css and not css.startswith(":"):
            return [("", [{"h": css}])]
        return [("", [])]

    raise Unsupported("predicate %r" % pred)


def split_steps(xp):
    """Split an XPath location path into step strings."""
    steps = []
    cur = []
    depth = 0
    quote = None
    i = 0
    n = len(xp)
    while i < n:
        ch = xp[i]
        if quote:
            cur.append(ch)
            if ch == "\\" and i + 1 < n:
                i += 1
                cur.append(xp[i])
            elif ch == quote:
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
        elif ch in "])":
            depth -= 1
        if depth == 0 and ch == "/":
            step = "".join(cur).strip()
            if step:
                steps.append(step)
            cur = []
            if i + 1 < n and xp[i + 1] == "/":
                i += 2
                continue
            i += 1
            continue
        cur.append(ch)
        i += 1
    step = "".join(cur).strip()
    if step:
        steps.append(step)
    return steps


def _split_step(step):
    step = step.strip()
    m = re.match(r"^([A-Za-z_][A-Za-z0-9_\-]*|\*)?", step)
    tag = m.group(1) or ""
    rest = step[m.end():].strip()
    preds = []
    while rest:
        if not rest.startswith("["):
            raise Unsupported("step %r" % step)
        end = _balance(rest, 0, "[", "]")
        if end < 0:
            raise Unsupported("unbalanced predicate in %r" % step)
        preds.append(rest[1:end])
        rest = rest[end + 1:].strip()
    return tag, preds


def translate_path(xp):
    """Translate a location path (no trailing @attr / text()) to {"s": css, "f": filters}."""
    xp = xp.strip()
    if xp in ("", ".", "./"):
        return {"s": ":root", "f": []}
    if JS_MARKERS.search(xp):
        raise Unsupported("javascript selector")
    if "::" in re.sub(r"\[[^\]]*\]", "", xp):
        raise Unsupported("xpath axis")
    xp = xp.lstrip("/")
    steps = split_steps(xp)
    combos = [("", [])]
    for step in steps:
        if step in (".", ""):
            continue
        if step.startswith("text(") or step.startswith("comment("):
            continue
        if step.startswith("@"):
            raise Unsupported("attribute step %r" % step)
        tag, preds = _split_step(step)
        if tag == "" and not preds:
            continue
        css_tag = tag if tag and tag != "*" else "*"
        variants = [("", [])]
        for pred in preds:
            pv = predicate_variants(pred)
            newv = []
            for c0, f0 in variants:
                for c1, f1 in pv:
                    c1r = c1.replace(":nth-child(", ":nth-of-type(") if tag not in ("", "*") and c1.startswith(":nth-child(") else c1
                    newv.append((c0 + c1r, f0 + list(f1)))
            seen = set()
            dedup = []
            for c, f in newv:
                k = (c, tuple(tuple(sorted(d.items())) for d in f))
                if k in seen:
                    continue
                seen.add(k)
                dedup.append((c, f))
            variants = dedup[:8]
        next_combos = []
        for base_css, base_f in combos:
            for suffix, filt in variants:
                elem = css_tag + suffix
                piece = elem if base_css in ("", ":root") else base_css + " " + elem
                next_combos.append((piece, base_f + filt))
        combos = next_combos[:32] or [("", [])]
    css = ",".join(dict.fromkeys(c for c, _ in combos)) or "*"
    filters = combos[0][1] if combos else []
    return {"s": css, "f": filters}


def _split_amp(s):
    depth, quote = 0, None
    for i, ch in enumerate(s):
        if quote:
            if ch == quote:
                quote = None
            continue
        if ch in ("'", '"'):
            quote = ch
        elif ch in "[(":
            depth += 1
        elif ch in "])":
            depth -= 1
        elif ch == "&" and depth == 0:
            return s[:i], s[i + 1:]
    return s, None


def _parse_regex_suffix(rest):
    rest = rest.strip()
    group = 1
    m = re.match(r"^(.*?)(?:#(\d+))?$", rest, re.S)
    if m:
        rest = m.group(1)
        if m.group(2):
            group = int(m.group(2))
    return (rest if rest else None), group


def _attrs_union(sel):
    inner = sel.strip()
    tail = ""
    parts = None
    if inner.startswith("("):
        end = _balance(inner, 0, "(", ")")
        if end > 0:
            body = inner[1:end]
            parts = split_top(body, " | ")
            tail = inner[end + 1:].strip()
    if parts is None:
        parts = split_top(inner, " | ")
        tail = ""
    if len(parts) < 2:
        return None
    attrs = []
    for p in parts:
        m = re.search(r"@([A-Za-z0-9_\-]+)\s*(?:\[[^\]]*\]\s*)*$", p.strip())
        if m and m.group(1).lower() not in attrs:
            attrs.append(m.group(1).lower())
    return [p + tail for p in parts], attrs


def parse_field(raw):
    if not isinstance(raw, str):
        return None
    raw = raw.strip()
    if not raw or raw in ("#", "@", "-"):
        return None
    sel, regex_part = _split_amp(raw)
    regex, group = None, 1
    if regex_part is not None:
        regex, group = _parse_regex_suffix(regex_part)
    sel = sel.strip()
    if not sel or sel == "#":
        return None

    whole = bool(re.match(r"^document\.documentElement\.(innerHTML|outerHTML)$", sel)) or sel == "document.body.innerHTML"
    if not whole and JS_MARKERS.search(sel):
        raise Unsupported("javascript selector %r" % raw)

    alts = None
    if not whole:
        union = _attrs_union(sel)
        if union:
            parts, attrs = union
            sel = parts[0].strip()
            alts = attrs
        sel = _strip_parens(sel)
        if sel.startswith(".//"):
            sel = sel[3:]
        elif sel.startswith("./"):
            sel = sel[2:]

    attr = None
    want_text = False
    body = sel
    if not whole:
        m = re.search(r"/@([A-Za-z0-9_\-]+)(\s*\[[^\]]*\])*\s*$", body)
        if m:
            attr = m.group(1).lower()
            body = body[: m.start()].strip()
        elif re.search(r"/text\(\)\s*$", body):
            want_text = True
            body = re.sub(r"/text\(\)\s*$", "", body).strip()
        elif re.match(r"^@([A-Za-z0-9_\-]+)$", body):
            attr = re.match(r"^@([A-Za-z0-9_\-]+)$", body).group(1).lower()
            body = "."
        elif body == "text()":
            want_text = True
            body = "."

    if whole:
        return {"whole": True, "r": regex, "g": group}
    if body in ("", "."):
        field = {"s": ":root", "f": []}
    else:
        field = translate_path(body)
    out = {"s": field["s"], "f": field.get("f", [])}
    if attr:
        out["a"] = attr
    if alts:
        merged = [attr] if attr else []
        for a in alts:
            if a not in merged:
                merged.append(a)
        out["a"] = merged[0]
        out["as"] = merged
    if want_text:
        out["t"] = 1
    if regex:
        out["r"] = regex
        out["g"] = group
    return out
