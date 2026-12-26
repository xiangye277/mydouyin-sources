// MyDouyin / Venera compatible comic source (generated from a MangaBox rule).
// Engine: mbox-compat v2 — single file, no imports.

const MB_CONFIG = {"v": 2, "key": "likemanga", "name": "LikeManga", "base": "https://likemanga.ink", "host": "likemanga.ink", "headers": {"User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"}, "explore": [{"t": "Action", "u": "https://likemanga.ink/?act=search&f[genres]=action&&pageNum={page}{page}pages"}, {"t": "Adult", "u": "https://likemanga.ink/?act=search&f[genres]=adult&&pageNum={page}{page}pages"}, {"t": "Adventure", "u": "https://likemanga.ink/?act=search&f[adaptation]=action&&pageNum={page}{page}pages"}, {"t": "Adventure", "u": "https://likemanga.ink/?act=search&f[genres]=adventure&&pageNum={page}{page}pages"}, {"t": "Anime", "u": "https://likemanga.ink/?act=search&f[genres]=anime&&pageNum={page}{page}pages"}, {"t": "Comedy", "u": "https://likemanga.ink/?act=search&f[genres]=comedy&&pageNum={page}{page}pages"}, {"t": "Completed", "u": "https://likemanga.ink/?act=search&f[genres]=completed&&pageNum={page}{page}pages"}, {"t": "Cooking", "u": "https://likemanga.ink/?act=search&f[genres]=cooking&&pageNum={page}{page}pages"}, {"t": "Crime", "u": "https://likemanga.ink/?act=search&f[genres]=crime&&pageNum={page}{page}pages"}, {"t": "Crossdressin", "u": "https://likemanga.ink/?act=search&f[genres]=crossdressin&&pageNum={page}{page}pages"}, {"t": "Delinquents", "u": "https://likemanga.ink/?act=search&f[genres]=delinquents&&pageNum={page}{page}pages"}, {"t": "Demons", "u": "https://likemanga.ink/?act=search&f[genres]=demons&&pageNum={page}{page}pages"}, {"t": "Detective", "u": "https://likemanga.ink/?act=search&f[genres]=detective&&pageNum={page}{page}pages"}, {"t": "Drama", "u": "https://likemanga.ink/?act=search&f[genres]=drama&&pageNum={page}{page}pages"}, {"t": "Ecchi", "u": "https://likemanga.ink/?act=search&f[genres]=ecchi&&pageNum={page}{page}pages"}, {"t": "Fantasy", "u": "https://likemanga.ink/?act=search&f[genres]=fantasy&&pageNum={page}{page}pages"}, {"t": "Game", "u": "https://likemanga.ink/?act=search&f[genres]=game&&pageNum={page}{page}pages"}, {"t": "Ghosts", "u": "https://likemanga.ink/?act=search&f[genres]=ghosts&&pageNum={page}{page}pages"}, {"t": "Harem", "u": "https://likemanga.ink/?act=search&f[genres]=harem&&pageNum={page}{page}pages"}, {"t": "Historical", "u": "https://likemanga.ink/?act=search&f[genres]=historical&&pageNum={page}{page}pages"}, {"t": "Horror", "u": "https://likemanga.ink/?act=search&f[genres]=horror&&pageNum={page}{page}pages"}, {"t": "Isekai", "u": "https://likemanga.ink/?act=search&f[genres]=isekai&&pageNum={page}{page}pages"}, {"t": "Josei", "u": "https://likemanga.ink/?act=search&f[genres]=josei&&pageNum={page}{page}pages"}, {"t": "Magic", "u": "https://likemanga.ink/?act=search&f[genres]=magic&&pageNum={page}{page}pages"}, {"t": "Magical", "u": "https://likemanga.ink/?act=search&f[genres]=magical&&pageNum={page}{page}pages"}, {"t": "Manhua", "u": "https://likemanga.ink/?act=search&f[genres]=manhua&&pageNum={page}{page}pages"}, {"t": "Manhwa", "u": "https://likemanga.ink/?act=search&f[genres]=manhwa&&pageNum={page}{page}pages"}, {"t": "Martial Arts", "u": "https://likemanga.ink/?act=search&f[genres]=martial-arts&&pageNum={page}{page}pages"}, {"t": "Mature", "u": "https://likemanga.ink/?act=search&f[genres]=mature&&pageNum={page}{page}pages"}, {"t": "Mecha", "u": "https://likemanga.ink/?act=search&f[genres]=mecha&&pageNum={page}{page}pages"}, {"t": "Medical", "u": "https://likemanga.ink/?act=search&f[genres]=medical&&pageNum={page}{page}pages"}, {"t": "Military", "u": "https://likemanga.ink/?act=search&f[genres]=military&&pageNum={page}{page}pages"}, {"t": "Moder", "u": "https://likemanga.ink/?act=search&f[genres]=moder&&pageNum={page}{page}pages"}, {"t": "Monsters", "u": "https://likemanga.ink/?act=search&f[genres]=monsters&&pageNum={page}{page}pages"}, {"t": "Music", "u": "https://likemanga.ink/?act=search&f[genres]=music&&pageNum={page}{page}pages"}, {"t": "Mystery", "u": "https://likemanga.ink/?act=search&f[genres]=mystery&&pageNum={page}{page}pages"}, {"t": "Office Workers", "u": "https://likemanga.ink/?act=search&f[genres]=office-workers&&pageNum={page}{page}pages"}, {"t": "One shot", "u": "https://likemanga.ink/?act=search&f[genres]=one-shot&&pageNum={page}{page}pages"}, {"t": "Philosophical", "u": "https://likemanga.ink/?act=search&f[genres]=philosophical&&pageNum={page}{page}pages"}, {"t": "Police", "u": "https://likemanga.ink/?act=search&f[genres]=police&&pageNum={page}{page}pages"}, {"t": "Reincarnation", "u": "https://likemanga.ink/?act=search&f[genres]=reincarnation&&pageNum={page}{page}pages"}, {"t": "Reverse", "u": "https://likemanga.ink/?act=search&f[genres]=reverse&&pageNum={page}{page}pages"}, {"t": "Reverse harem", "u": "https://likemanga.ink/?act=search&f[genres]=reverse-harem&&pageNum={page}{page}pages"}, {"t": "Romance", "u": "https://likemanga.ink/?act=search&f[genres]=romance&&pageNum={page}{page}pages"}, {"t": "Royal family", "u": "https://likemanga.ink/?act=search&f[genres]=royal-family&&pageNum={page}{page}pages"}, {"t": "School Life", "u": "https://likemanga.ink/?act=search&f[genres]=school-life&&pageNum={page}{page}pages"}, {"t": "Sci-fi", "u": "https://likemanga.ink/?act=search&f[genres]=scifi&&pageNum={page}{page}pages"}, {"t": "Seinen", "u": "https://likemanga.ink/?act=search&f[genres]=seinen&&pageNum={page}{page}pages"}, {"t": "Shoujo", "u": "https://likemanga.ink/?act=search&f[genres]=shoujo&&pageNum={page}{page}pages"}, {"t": "Smut", "u": "https://likemanga.ink/?act=search&f[genres]=smut&&pageNum={page}{page}pages"}, {"t": "Shoujo Ai", "u": "https://likemanga.ink/?act=search&f[genres]=shoujo-ai&&pageNum={page}{page}pages"}], "list": {"item": {"s": "div.col-lg-3.col-md-4.col-sm-4.col-6.video.position-relative.mb-2 div", "f": []}, "name": {"s": "div:nth-of-type(2) p a", "f": []}, "intro": {"s": "ul li a", "f": []}, "cover": {"s": "a img", "f": [], "a": "src"}, "detail": {"s": "a", "f": [], "a": "href"}}, "search": {"u": "https://likemanga.ink/?act=search&f[status]=all&f[sortby]=lastest-chap&f[keyword]={kw}", "m": "GET", "list": {"item": {"s": "div.col-lg-3.col-md-4.col-sm-4.col-6.video.position-relative.mb-2 div", "f": []}, "name": {"s": "div:nth-of-type(2) p a", "f": []}, "intro": {"s": "ul li a", "f": []}, "cover": {"s": "a img", "f": [], "a": "src"}, "detail": {"s": "a", "f": [], "a": "href"}}}, "detail": {"chapters": {"item": {"s": "ul[id=\"list_chapter_id_detail\"] li", "f": []}, "name": {"s": "a", "f": []}, "url": {"s": "a", "f": [], "a": "href"}, "rev": false}, "intro": {"s": "meta[property=\"og:description\"]", "f": [], "a": "content"}, "author": {"s": "meta[name=\"author\"]", "f": [], "a": "content"}}, "content": {"m": "html", "item": {"s": "div.reading-detail.box_doc div div", "f": []}, "img": {"s": "img", "f": [], "a": "src"}, "ref": "https://likemanga.ink/"}, "source_file": "LikeManga.json", "warnings": []};

function mbResolve(base, url) {
  if (url === null || url === undefined) return "";
  url = String(url).trim();
  if (!url) return "";
  if (/^(https?:)?\/\//i.test(url)) {
    if (url.indexOf("//") === 0) {
      var m0 = /^(https?:)/i.exec(base || MB_CONFIG.base || "");
      return (m0 ? m0[1] : "https:") + url;
    }
    return url;
  }
  var origin = "";
  var mb = /^(https?:\/\/[^\/]+)/i.exec(base || MB_CONFIG.base || "");
  if (mb) origin = mb[1];
  if (url.charAt(0) === "/") return origin + url;
  if (!base) base = MB_CONFIG.base || "";
  var cut = base.lastIndexOf("/");
  var dir = cut >= 0 ? base.substring(0, cut + 1) : base + "/";
  if (base.indexOf("://") < 0) dir = origin + "/";
  return dir + url;
}

function mbClean(s) {
  if (s === null || s === undefined) return "";
  return String(s).replace(/[\u00a0\u200b\ufeff]/g, " ").replace(/\s+/g, " ").trim();
}

function mbUnescape(s) {
  return s.replace(/\\u([0-9a-fA-F]{4})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/\\x([0-9a-fA-F]{2})/g, function (m, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/\\(.)/g, "$1");
}

function mbReg(value, field) {
  if (!value) return "";
  if (field && field.r) {
    try {
      var re = new RegExp(field.r);
      var m = re.exec(value);
      if (m) {
        var g = field.g || 1;
        if (m.length > g && m[g] !== undefined) return m[g];
        return m[0];
      }
      return "";
    } catch (e) {
      return value;
    }
  }
  return value;
}

function mbAttrs(node) {
  if (!node) return {};
  try { return node.attributes || {}; } catch (e) { return {}; }
}

var MB_IMG_ATTRS = ["data-src", "data-original", "data-lazy-src", "data-lazy", "data-url", "data-echo"];

function mbAttrValue(node, attrs) {
  var a = mbAttrs(node);
  var list = (attrs || []).slice();
  var isImgAttr = false;
  for (var j = 0; j < list.length; j++) {
    if (list[j] === "src" || list[j] === "data-src" || list[j] === "data-original" || list[j] === "data-lazy-src") isImgAttr = true;
  }
  if (isImgAttr) {
    for (var k = 0; k < MB_IMG_ATTRS.length; k++) {
      if (list.indexOf(MB_IMG_ATTRS[k]) < 0) list.push(MB_IMG_ATTRS[k]);
    }
  }
  for (var i = 0; i < list.length; i++) {
    var v = a[list[i]];
    if (v !== undefined && v !== null && String(v).trim() !== "") return String(v).trim();
  }
  return "";
}

function mbPass(node, filters) {
  if (!filters || !filters.length) return true;
  for (var i = 0; i < filters.length; i++) {
    var f = filters[i];
    try {
      if (f.h) {
        if (!node.querySelector(f.h)) return false;
      } else if (f.nh) {
        if (node.querySelector(f.nh)) return false;
      } else if (f.te !== undefined) {
        if (mbClean(node.text) !== mbClean(f.te)) return false;
      } else if (f.tc !== undefined) {
        if (mbClean(node.text).indexOf(mbClean(f.tc)) < 0) return false;
      }
    } catch (e) {}
  }
  return true;
}

function mbPick(el, field, base, html) {
  if (!field) return "";
  if (field.whole) return mbReg(html || "", field);
  if (!el) return "";
  var val = "";
  try {
    var sel = field.s || "";
    if (sel === ":root" || sel === "") {
      val = field.a ? mbAttrValue(el, field.as || [field.a]) : (el.text !== undefined ? el.text : "");
    } else {
      var found = el.querySelectorAll ? el.querySelectorAll(sel) : [];
      for (var i = 0; i < found.length; i++) {
        var node = found[i];
        if (!mbPass(node, field.f)) continue;
        val = field.a ? mbAttrValue(node, field.as || [field.a]) : (node.text !== undefined ? node.text : "");
        break;
      }
    }
    val = mbReg(val, field);
    if (field.a) {
      val = String(val || "").trim();
      if (val) val = mbResolve(base, val);
    } else {
      val = mbClean(val);
    }
    return val;
  } catch (e) {
    return "";
  }
}

function mbPickList(el, field, base) {
  var out = [];
  if (!field || !el) return out;
  try {
    var sel = field.s || "";
    var found = sel === ":root" || sel === "" ? [el] : el.querySelectorAll(sel);
    for (var i = 0; i < found.length; i++) {
      var node = found[i];
      if (!mbPass(node, field.f)) continue;
      var v = field.a ? mbAttrValue(node, field.as || [field.a]) : (node.text !== undefined ? node.text : "");
      if (v) {
        v = mbResolve(base, String(v).trim());
        out.push(v);
      }
    }
  } catch (e) {}
  return out;
}

// -------- inline JavaScript value extraction (webview rules) --------

function mbBalanced(text, start, openCh, closeCh) {
  var depth = 0, quote = null;
  for (var i = start; i < text.length; i++) {
    var ch = text.charAt(i);
    if (quote) {
      if (ch === "\\") { i++; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") { quote = ch; continue; }
    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return text.substring(start, i + 1);
    }
  }
  return "";
}

function mbParseStrings(arrText) {
  var out = [];
  var i = 0;
  while (i < arrText.length) {
    var ch = arrText.charAt(i);
    if (ch === '"' || ch === "'" || ch === "`") {
      var quote = ch, buf = "";
      i++;
      while (i < arrText.length) {
        var c = arrText.charAt(i);
        if (c === "\\") { buf += c + arrText.charAt(i + 1); i += 2; continue; }
        if (c === quote) { i++; break; }
        buf += c;
        i++;
      }
      out.push(mbUnescape(buf));
    } else {
      i++;
    }
  }
  return out;
}

function mbJsVar(html, path, sep) {
  var name = String(path || "").split(".").pop();
  if (!name) return [];
  var esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var best = [];
  var bestScore = -1;
  var scanList = function (items) {
    var score = 0;
    for (var i = 0; i < items.length; i++) {
      if (/^(https?:)?\/\//i.test(items[i]) || /\.(jpe?g|png|webp|gif|bmp|avif)(\?|$)/i.test(items[i])) score++;
    }
    if (items.length > 0 && items.length <= 5) score += 1;
    if (score > bestScore) { bestScore = score; best = items; }
  };
  var re = new RegExp(esc + "\\s*[:=]\\s*\\[", "g");
  var m;
  while ((m = re.exec(html)) !== null) {
    var start = m.index + m[0].length - 1;
    var bal = mbBalanced(html, start, "[", "]");
    if (!bal) continue;
    var items = mbParseStrings(bal);
    if (items.length) scanList(items);
    if (m[0].length === 0) re.lastIndex++;
  }
  if (bestScore < 0) {
    // string value, e.g. var qTcms_S_m_murl_e = "url$qingtiandy$url..."
    var re2 = new RegExp(esc + "\\s*[:=]\\s*([\"'])", "g");
    while ((m = re2.exec(html)) !== null) {
      var q = m[1];
      var qs = m.index + m[0].length;
      var j = qs, buf = "";
      while (j < html.length) {
        var c = html.charAt(j);
        if (c === "\\") { buf += c + html.charAt(j + 1); j += 2; continue; }
        if (c === q) break;
        buf += c;
        j++;
      }
      var str = mbUnescape(buf);
      var parts = sep ? str.split(sep) : str.split(/[,\n]\s*/);
      if (parts.length) scanList(parts);
    }
  }
  return best;
}

function mbFinalizeImages(list, spec, pageUrl) {
  var out = [];
  var seen = {};
  for (var i = 0; i < list.length; i++) {
    var u = String(list[i] || "").trim();
    if (!u) continue;
    if (spec.pre && !/^(https?:)?\/\//i.test(u)) {
      var pre = spec.pre.replace(/\/$/, "");
      u = pre + (u.charAt(0) === "/" ? "" : "/") + u;
    }
    if (!/^(https?:)?\/\//i.test(u)) u = mbResolve(spec.ref || pageUrl, u);
    if (u.indexOf("//") === 0) u = "https:" + u;
    u = rw2(spec, u);
    if (!/^https?:\/\//i.test(u)) continue;
    if (seen[u]) continue;
    seen[u] = 1;
    out.push(u);
  }
  return out;
}

function rw2(spec, u) {
  if (!spec.rw) return u;
  var v = u;
  for (var k in spec.rw) {
    if (Object.prototype.hasOwnProperty.call(spec.rw, k) && v.indexOf(k) >= 0) v = v.split(k).join(spec.rw[k]);
  }
  return v;
}

function mbRawImages(html, spec, pageUrl) {
  var text = html || "";
  if (spec.cut && (spec.cut[0] || spec.cut[1])) {
    var a = spec.cut[0] ? text.indexOf(spec.cut[0]) : 0;
    if (a >= 0) text = text.substring(a);
    if (spec.cut[1]) {
      var b = text.indexOf(spec.cut[1]);
      if (b >= 0) text = text.substring(0, b);
    }
  }
  if (spec.crep) {
    for (var k in spec.crep) {
      if (Object.prototype.hasOwnProperty.call(spec.crep, k)) text = text.split(k).join(spec.crep[k]);
    }
  }
  var blocks = [text];
  if (spec.list) {
    blocks = [];
    var lre = new RegExp(spec.list, "g");
    var lm;
    var guard = 0;
    while ((lm = lre.exec(text)) !== null && guard++ < 200) {
      blocks.push(lm.length > 1 && lm[1] !== undefined ? lm[1] : lm[0]);
      if (lm.index === lre.lastIndex) lre.lastIndex++;
    }
  }
  var out = [];
  var ire = new RegExp(spec.img, "g");
  for (var bi = 0; bi < blocks.length; bi++) {
    var blk = blocks[bi];
    var im;
    var g = 0;
    while ((im = ire.exec(blk)) !== null && g++ < 2000) {
      var val = im.length > (spec.g || 1) && im[spec.g || 1] !== undefined ? im[spec.g || 1] : im[0];
      if (spec.split) {
        var parts = String(val).split(spec.split);
        for (var pi = 0; pi < parts.length; pi++) if (String(parts[pi]).trim()) out.push(parts[pi]);
      } else if (val !== undefined && val !== null && String(val).trim()) {
        out.push(val);
      }
      if (im.index === ire.lastIndex) ire.lastIndex++;
    }
  }
  return mbFinalizeImages(out, spec, pageUrl);
}

async function mbFetch(url, headers, method, body) {
  var h = {};
  var k;
  for (k in MB_CONFIG.headers) { if (Object.prototype.hasOwnProperty.call(MB_CONFIG.headers, k)) h[k] = MB_CONFIG.headers[k]; }
  if (headers) { for (k in headers) { if (Object.prototype.hasOwnProperty.call(headers, k)) h[k] = headers[k]; } }
  var res;
  if (String(method || "GET").toUpperCase() === "POST") {
    h["Content-Type"] = h["Content-Type"] || "application/x-www-form-urlencoded";
    try { res = await Network.post(url, h, body || ""); } catch (e) { res = null; }
  } else {
    try { res = await Network.get(url, h); } catch (e) { res = null; }
  }
  if (res && headers && headers.Referer && res.status >= 400) {
    try {
      res = String(method || "GET").toUpperCase() === "POST" ? await Network.post(url, h, body || "") : await Network.get(url, h);
    } catch (e2) { res = null; }
  }
  if (!res) throw new Error("request failed: " + url);
  if (res.status >= 400) throw new Error("HTTP " + res.status + ": " + url);
  return res.body || "";
}

function mbRedirect(html) {
  if (!html) return "";
  var m = /(?:location\.(?:replace|assign)\s*\(\s*|location\.href\s*=\s*|window\.location\s*=\s*)["']([^"']+)["']/.exec(html);
  return m ? m[1] : "";
}

function mbParseComics(doc, html, spec, pageUrl) {
  var out = [];
  if (!spec) return out;
  var els;
  try {
    var sel = spec.item.s;
    els = sel === ":root" || sel === "" ? [doc] : doc.querySelectorAll(sel);
  } catch (e) {
    els = [];
  }
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    if (!mbPass(el, spec.item.f)) continue;
    var title = mbPick(el, spec.name, pageUrl, html);
    var detail = mbPick(el, spec.detail, pageUrl, html);
    if (!title || !detail) continue;
    var item = { id: detail, title: title, cover: mbPick(el, spec.cover, pageUrl, html) };
    var sub = mbPick(el, spec.author, pageUrl, html);
    if (sub) item.subTitle = sub;
    var desc = mbPick(el, spec.intro, pageUrl, html);
    if (desc) item.description = desc;
    out.push(item);
  }
  return out;
}

function mbLoadImages(html, doc, content, pageUrl) {
  if (!content) throw new Error("no content rule");
  var imgs = [];
  if (content.m === "imgs") {
    imgs = mbPickList(doc, { s: content.s, a: content.a, as: content.as || [content.a] }, pageUrl);
    imgs = mbFinalizeImages(imgs, content, pageUrl);
  } else if (content.m === "var") {
    var list = mbJsVar(html, content.v, content.sep);
    imgs = mbFinalizeImages(list, content, pageUrl);
  } else if (content.m === "raw") {
    imgs = mbRawImages(html, content, pageUrl);
  } else {
    var els;
    var sel = content.item && content.item.s;
    try {
      els = (!sel || sel === ":root") ? [doc] : doc.querySelectorAll(sel);
    } catch (e) {
      els = [];
    }
    var raw = [];
    var baseRef = content.ref || pageUrl;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!mbPass(el, content.item.f)) continue;
      var vals = mbPickList(el, content.img, pageUrl);
      if (!vals.length) {
        var one = mbPick(el, content.img, pageUrl, html);
        if (one) vals = [one];
      }
      for (var j = 0; j < vals.length; j++) raw.push(vals[j]);
      if (!sel || sel === ":root") break;
    }
    imgs = mbFinalizeImages(raw, content, pageUrl);
  }
  if (!imgs.length) throw new Error("no images found: " + pageUrl);
  return imgs;
}

function mbInstall(src) {
  src.name = MB_CONFIG.name;
  src.key = MB_CONFIG.key;
  src.version = "0.2.0";
  src.description = "MangaBox 规则转换（实验性）— 站点改版可能失效";

  var tabs = MB_CONFIG.explore || [];
  src.explore = tabs.map(function (tab) {
    return {
      title: tab.t,
      type: "multiPageComicList",
      load: async function (page) {
        var url = tab.u.replace(/\{page\}/g, String(page || 1));
        var html = await mbFetch(url, null);
        var doc = new HTMLDocument(html);
        var comics = mbParseComics(doc, html, MB_CONFIG.list, url);
        return { comics: comics, maxPage: 0 };
      }
    };
  });

  var sp = MB_CONFIG.search;
  if (sp) {
    src.search = {
      load: async function (keyword, options, page) {
        var kw = String(keyword || "");
        var pg = String(page || 1);
        var url = sp.u.replace(/\{kw\}/g, encodeURIComponent(kw)).replace(/\{page\}/g, pg);
        var html;
        if (sp.m === "POST") {
          var pairs = [];
          var b = sp.b || {};
          for (var k in b) {
            if (!Object.prototype.hasOwnProperty.call(b, k)) continue;
            var v = String(b[k]).replace(/\{kw\}/g, kw).replace(/\{page\}/g, pg);
            pairs.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
          }
          html = await mbFetch(url, null, "POST", pairs.join("&"));
        } else {
          html = await mbFetch(url, null);
        }
        var doc = new HTMLDocument(html);
        var comics = mbParseComics(doc, html, sp.list, url);
        return { comics: comics, maxPage: 0 };
      }
    };
  } else {
    src.search = {
      load: async function (keyword, options, page) {
        return { comics: [], maxPage: 0 };
      }
    };
  }

  var detailCfg = MB_CONFIG.detail || {};
  var contentCfg = MB_CONFIG.content;

  src.comic = {
    loadInfo: async function (id) {
      var url = String(id || "");
      var html = await mbFetch(url, null);
      var doc = new HTMLDocument(html);
      var title = "";
      try {
        var tEl = doc.querySelector("title");
        if (tEl) title = mbClean(tEl.text || "");
      } catch (e) {}
      if (!title) {
        try {
          var h1 = doc.querySelector("h1");
          if (h1) title = mbClean(h1.text || "");
        } catch (e1) {}
      }
      var desc = mbPick(doc, detailCfg.intro, url, html);
      if (!desc) {
        try {
          var mEl = doc.querySelector('meta[property="og:description"]');
          if (mEl) desc = mbClean(mbAttrs(mEl)["content"] || "");
        } catch (e2) {}
      }
      var cover = mbPick(doc, detailCfg.cover, url, html);
      if (!cover) {
        try {
          var iEl = doc.querySelector('meta[property="og:image"]');
          if (iEl) cover = mbResolve(url, mbAttrs(iEl)["content"] || "");
        } catch (e3) {}
      }
      var chapters = new Map();
      var ch = detailCfg.chapters;
      if (ch) {
        var els;
        try {
          els = ch.item.s === ":root" ? [doc] : doc.querySelectorAll(ch.item.s);
        } catch (e4) {
          els = [];
        }
        var order = [];
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (!mbPass(el, ch.item.f)) continue;
          var cname = ch.name ? mbPick(el, ch.name, url, html) : ("第" + (i + 1) + "话");
          var curl = ch.url ? mbPick(el, ch.url, url, html) : "";
          if (!curl) continue;
          order.push([curl, cname || ("第" + (i + 1) + "话")]);
        }
        if (ch.rev) order.reverse();
        for (var j = 0; j < order.length; j++) chapters.set(order[j][0], order[j][1]);
      }
      return {
        id: url,
        title: title || url,
        cover: cover,
        description: desc,
        tags: {},
        chapters: chapters
      };
    },

    loadEp: async function (comicId, epId) {
      var url = String(epId || "");
      var headers = null;
      if (contentCfg && contentCfg.ref) headers = { Referer: contentCfg.ref };
      var html = await mbFetch(url, headers);
      var doc = new HTMLDocument(html);
      try {
        return await mbLoadImages(html, doc, contentCfg, url);
      } catch (e0) {
        // JS-only page redirect (location.replace): follow once and retry.
        if (html.length < 6000) {
          var nxt = mbRedirect(html);
          if (nxt) {
            var u2 = mbResolve(url, nxt);
            var html2 = await mbFetch(u2, headers);
            var doc2 = new HTMLDocument(html2);
            return await mbLoadImages(html2, doc2, contentCfg, u2);
          }
        }
        throw e0;
      }
    }
  };
}

class S_likemanga extends ComicSource { constructor() { super(); mbInstall(this); } }
