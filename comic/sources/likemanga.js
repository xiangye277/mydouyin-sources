// MyDouyin / Venera compatible source generated from a MangaBox rule.
// Engine: mbox-compat v1 (single file, no imports).

const MB_CONFIG = {"key": "likemanga", "name": "LikeManga", "base": "https://likemanga.ink", "host": "likemanga.ink", "headers": {"User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"}, "explore": [{"title": "Action", "url": "https://likemanga.ink/?act=search&f[genres]=action&&pageNum={page}#pages"}, {"title": "Adult", "url": "https://likemanga.ink/?act=search&f[genres]=adult&&pageNum={page}#pages"}, {"title": "Adventure", "url": "https://likemanga.ink/?act=search&f[adaptation]=action&&pageNum={page}#pages"}, {"title": "Adventure", "url": "https://likemanga.ink/?act=search&f[genres]=adventure&&pageNum={page}#pages"}, {"title": "Anime", "url": "https://likemanga.ink/?act=search&f[genres]=anime&&pageNum={page}#pages"}, {"title": "Comedy", "url": "https://likemanga.ink/?act=search&f[genres]=comedy&&pageNum={page}#pages"}, {"title": "Completed", "url": "https://likemanga.ink/?act=search&f[genres]=completed&&pageNum={page}#pages"}, {"title": "Cooking", "url": "https://likemanga.ink/?act=search&f[genres]=cooking&&pageNum={page}#pages"}, {"title": "Crime", "url": "https://likemanga.ink/?act=search&f[genres]=crime&&pageNum={page}#pages"}, {"title": "Crossdressin", "url": "https://likemanga.ink/?act=search&f[genres]=crossdressin&&pageNum={page}#pages"}, {"title": "Delinquents", "url": "https://likemanga.ink/?act=search&f[genres]=delinquents&&pageNum={page}#pages"}, {"title": "Demons", "url": "https://likemanga.ink/?act=search&f[genres]=demons&&pageNum={page}#pages"}, {"title": "Detective", "url": "https://likemanga.ink/?act=search&f[genres]=detective&&pageNum={page}#pages"}, {"title": "Drama", "url": "https://likemanga.ink/?act=search&f[genres]=drama&&pageNum={page}#pages"}, {"title": "Ecchi", "url": "https://likemanga.ink/?act=search&f[genres]=ecchi&&pageNum={page}#pages"}, {"title": "Fantasy", "url": "https://likemanga.ink/?act=search&f[genres]=fantasy&&pageNum={page}#pages"}, {"title": "Game", "url": "https://likemanga.ink/?act=search&f[genres]=game&&pageNum={page}#pages"}, {"title": "Ghosts", "url": "https://likemanga.ink/?act=search&f[genres]=ghosts&&pageNum={page}#pages"}, {"title": "Harem", "url": "https://likemanga.ink/?act=search&f[genres]=harem&&pageNum={page}#pages"}, {"title": "Historical", "url": "https://likemanga.ink/?act=search&f[genres]=historical&&pageNum={page}#pages"}, {"title": "Horror", "url": "https://likemanga.ink/?act=search&f[genres]=horror&&pageNum={page}#pages"}, {"title": "Isekai", "url": "https://likemanga.ink/?act=search&f[genres]=isekai&&pageNum={page}#pages"}, {"title": "Josei", "url": "https://likemanga.ink/?act=search&f[genres]=josei&&pageNum={page}#pages"}, {"title": "Magic", "url": "https://likemanga.ink/?act=search&f[genres]=magic&&pageNum={page}#pages"}, {"title": "Magical", "url": "https://likemanga.ink/?act=search&f[genres]=magical&&pageNum={page}#pages"}, {"title": "Manhua", "url": "https://likemanga.ink/?act=search&f[genres]=manhua&&pageNum={page}#pages"}, {"title": "Manhwa", "url": "https://likemanga.ink/?act=search&f[genres]=manhwa&&pageNum={page}#pages"}, {"title": "Martial Arts", "url": "https://likemanga.ink/?act=search&f[genres]=martial-arts&&pageNum={page}#pages"}, {"title": "Mature", "url": "https://likemanga.ink/?act=search&f[genres]=mature&&pageNum={page}#pages"}, {"title": "Mecha", "url": "https://likemanga.ink/?act=search&f[genres]=mecha&&pageNum={page}#pages"}, {"title": "Medical", "url": "https://likemanga.ink/?act=search&f[genres]=medical&&pageNum={page}#pages"}, {"title": "Military", "url": "https://likemanga.ink/?act=search&f[genres]=military&&pageNum={page}#pages"}, {"title": "Moder", "url": "https://likemanga.ink/?act=search&f[genres]=moder&&pageNum={page}#pages"}, {"title": "Monsters", "url": "https://likemanga.ink/?act=search&f[genres]=monsters&&pageNum={page}#pages"}, {"title": "Music", "url": "https://likemanga.ink/?act=search&f[genres]=music&&pageNum={page}#pages"}, {"title": "Mystery", "url": "https://likemanga.ink/?act=search&f[genres]=mystery&&pageNum={page}#pages"}, {"title": "Office Workers", "url": "https://likemanga.ink/?act=search&f[genres]=office-workers&&pageNum={page}#pages"}, {"title": "One shot", "url": "https://likemanga.ink/?act=search&f[genres]=one-shot&&pageNum={page}#pages"}, {"title": "Philosophical", "url": "https://likemanga.ink/?act=search&f[genres]=philosophical&&pageNum={page}#pages"}, {"title": "Police", "url": "https://likemanga.ink/?act=search&f[genres]=police&&pageNum={page}#pages"}, {"title": "Reincarnation", "url": "https://likemanga.ink/?act=search&f[genres]=reincarnation&&pageNum={page}#pages"}, {"title": "Reverse", "url": "https://likemanga.ink/?act=search&f[genres]=reverse&&pageNum={page}#pages"}, {"title": "Reverse harem", "url": "https://likemanga.ink/?act=search&f[genres]=reverse-harem&&pageNum={page}#pages"}, {"title": "Romance", "url": "https://likemanga.ink/?act=search&f[genres]=romance&&pageNum={page}#pages"}, {"title": "Royal family", "url": "https://likemanga.ink/?act=search&f[genres]=royal-family&&pageNum={page}#pages"}, {"title": "School Life", "url": "https://likemanga.ink/?act=search&f[genres]=school-life&&pageNum={page}#pages"}, {"title": "Sci-fi", "url": "https://likemanga.ink/?act=search&f[genres]=scifi&&pageNum={page}#pages"}, {"title": "Seinen", "url": "https://likemanga.ink/?act=search&f[genres]=seinen&&pageNum={page}#pages"}, {"title": "Shoujo", "url": "https://likemanga.ink/?act=search&f[genres]=shoujo&&pageNum={page}#pages"}, {"title": "Smut", "url": "https://likemanga.ink/?act=search&f[genres]=smut&&pageNum={page}#pages"}, {"title": "Shoujo Ai", "url": "https://likemanga.ink/?act=search&f[genres]=shoujo-ai&&pageNum={page}#pages"}], "exploreList": {"item": {"s": "div.col-lg-3.col-md-4.col-sm-4.col-6.video.position-relative.mb-2 div", "a": null, "r": null, "g": 1}, "name": {"s": "div:nth-of-type(2) p a", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "ul li a", "a": null, "r": null, "g": 1}, "cover": {"s": "a img", "a": "src", "r": null, "g": 1}, "detail": {"s": "a", "a": "href", "r": null, "g": 1}, "update": null, "imgPre": "https://likemanga.ink/@", "pre": "https://likemanga.ink@"}, "search": {"url": "https://likemanga.ink/?act=search&f[status]=all&f[sortby]=lastest-chap&f[keyword]={kw}", "list": {"item": {"s": "div.col-lg-3.col-md-4.col-sm-4.col-6.video.position-relative.mb-2 div", "a": null, "r": null, "g": 1}, "name": {"s": "div:nth-of-type(2) p a", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "ul li a", "a": null, "r": null, "g": 1}, "cover": {"s": "a img", "a": "src", "r": null, "g": 1}, "detail": {"s": "a", "a": "href", "r": null, "g": 1}, "update": null, "imgPre": "https://likemanga.ink/@", "pre": "https://likemanga.ink@"}}, "detail": {"chapters": {"item": {"s": "ul[id=\"list_chapter_id_detail\"] li", "a": null, "r": null, "g": 1}, "name": {"s": "a", "a": null, "r": null, "g": 1}, "url": {"s": "a", "a": "href", "r": null, "g": 1}, "reverse": false, "pre": "https://likemanga.ink@"}, "intro": {"s": "meta[property=\"og:description\"]", "a": "content", "r": null, "g": 1}, "author": {"s": "meta[name=\"author\"]", "a": "content", "r": null, "g": 1}}, "content": {"item": {"s": "div.reading-detail.box_doc div div", "a": null, "r": null, "g": 1}, "img": {"s": "img", "a": "src", "r": null, "g": 1}, "method": "get", "referer": "https://likemanga.ink/", "filter": ["likemanga.ink"], "imgPre": "", "pre": ""}, "source_file": "LikeManga.json", "warnings": []};

function mbResolve(base, url) {
  if (url === null || url === undefined) return "";
  url = String(url).trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  var scheme = "https:";
  var m = /^(https?:)/i.exec(base || "");
  if (m) scheme = m[1];
  if (url.indexOf("//") === 0) return scheme + url;
  var mb = /^(https?:\/\/[^\/]+)/i.exec(base || "");
  var origin = mb ? mb[1] : (MB_CONFIG && MB_CONFIG.base) || "";
  if (url.charAt(0) === "/") return origin + url;
  var b = base || origin;
  var cut = b.lastIndexOf("/");
  var dir = cut >= 0 ? b.substring(0, cut + 1) : b + "/";
  if (/^[a-z]+:/i.test(b) && b.indexOf("://") < 0) dir = origin + "/";
  return dir + url;
}

function mbClean(s) {
  if (s === null || s === undefined) return "";
  return String(s).replace(/[\u00a0\u200b]/g, " ").replace(/\s+/g, " ").trim();
}

function mbReg(value, field) {
  if (!value) return "";
  if (field && field.r) {
    try {
      var re = new RegExp(field.r);
      var m = re.exec(value);
      if (m) {
        var g = field.g || 1;
        if (m.length > g) return m[g];
        return m[0];
      }
    } catch (e) {}
    return value;
  }
  return value;
}

function mbAttrs(node) {
  if (!node) return {};
  try { return node.attributes || {}; } catch (e) { return {}; }
}

function mbImgFrom(node, attr) {
  var a = mbAttrs(node);
  var v = a[attr] || "";
  if (!v && attr === "src") {
    var alt = ["data-src", "data-original", "data-lazy-src", "data-lazy", "data-url", "data-echo"];
    for (var i = 0; i < alt.length; i++) {
      if (a[alt[i]]) { v = a[alt[i]]; break; }
    }
  }
  if (!v && attr && attr !== "src") {
    v = a["data-" + attr] || "";
  }
  return v;
}

// Extract one field from an element or document.
function mbPick(el, field, base) {
  if (!field || !el) return "";
  var empty = "";
  try {
    var node = null;
    var sel = field.s || "";
    if (sel === "" || sel === ":root") {
      node = el;
    } else if (el.querySelector) {
      node = el.querySelector(sel);
    }
    if (!node) return empty;
    var val;
    if (field.a) {
      val = mbImgFrom(node, field.a);
    } else {
      val = node.text || "";
    }
    val = mbReg(val, field);
    val = mbClean(val);
    if (field.a && /^(href|src|data-src|data-original)$/i.test(field.a) && val) {
      val = mbResolve(base, val);
    }
    return val;
  } catch (e) {
    return empty;
  }
}

function mbItems(doc, itemField) {
  try {
    var sel = itemField && itemField.s;
    if (!sel || sel === ":root") return [doc];
    var list = doc.querySelectorAll(sel);
    return list || [];
  } catch (e) {
    return [];
  }
}

async function mbFetch(url, headers) {
  var h = {};
  var k;
  for (k in MB_CONFIG.headers) { if (Object.prototype.hasOwnProperty.call(MB_CONFIG.headers, k)) h[k] = MB_CONFIG.headers[k]; }
  if (headers) { for (k in headers) { if (Object.prototype.hasOwnProperty.call(headers, k)) h[k] = headers[k]; } }
  var res;
  try {
    res = await Network.get(url, h);
  } catch (e) {
    res = null;
  }
  if (res && res.status >= 400 && headers && headers.Referer) {
    try { res = await Network.get(url, h); } catch (e2) { res = null; }
  }
  if (!res) throw new Error("request failed: " + url);
  if (res.status >= 400) throw new Error("HTTP " + res.status + ": " + url);
  return res.body || "";
}

function mbParseComics(doc, spec, pageUrl) {
  var out = [];
  var els = mbItems(doc, spec.item);
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    var title = mbPick(el, spec.name, pageUrl);
    var detail = "";
    if (spec.detail) detail = mbPick(el, spec.detail, pageUrl);
    if (!title) continue;
    if (!detail) continue;
    var cover = "";
    if (spec.cover) cover = mbPick(el, spec.cover, pageUrl);
    var item = { id: detail, title: title, cover: cover };
    if (spec.author) item.subTitle = mbPick(el, spec.author, pageUrl);
    if (spec.intro) item.description = mbPick(el, spec.intro, pageUrl);
    out.push(item);
  }
  return out;
}


function mbInstall(src) {
    var self = src;
    src.name = MB_CONFIG.name;
    src.key = MB_CONFIG.key;
    src.version = "0.1.0";
    src.description = "Converted from MangaBox rule. Site changes may break it.";
    src._tabs = [];
    var ex = MB_CONFIG.explore || [];
    for (var i = 0; i < ex.length; i++) {
      src._tabs.push({ title: ex[i].title, url: ex[i].url });
    }
    src.explore = src._tabs.map(function (tab, idx) {
      return {
        title: tab.title,
        type: "multiPageComicList",
        load: async function (page) {
          var url = tab.url.replace(/\{page\}/g, String(page || 1));
          var html = await mbFetch(url, null);
          var doc = new HTMLDocument(html);
          var comics = mbParseComics(doc, MB_CONFIG.exploreList, url);
          return { comics: comics, maxPage: 0 };
        }
      };
    });

    if (MB_CONFIG.search) {
      var sp = MB_CONFIG.search;
      src.search = {
        load: async function (keyword, options, page) {
          var url = sp.url
            .replace(/\{kw\}/g, encodeURIComponent(String(keyword || "")))
            .replace(/\{page\}/g, String(page || 1));
          var html = await mbFetch(url, null);
          var doc = new HTMLDocument(html);
          var comics = mbParseComics(doc, sp.list, url);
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
          var h1 = doc.querySelector("h1");
          if (h1) title = mbClean(h1.text || "");
        }
        var desc = "";
        if (detailCfg.intro) desc = mbPick(doc, detailCfg.intro, url);
        if (!desc) {
          try {
            var mEl = doc.querySelector('meta[property="og:description"]');
            if (mEl) desc = mbClean(mbAttrs(mEl)["content"] || "");
          } catch (e1) {}
        }
        var cover = "";
        if (detailCfg.cover) cover = mbPick(doc, detailCfg.cover, url);
        if (!cover) {
          try {
            var iEl = doc.querySelector('meta[property="og:image"]');
            if (iEl) cover = mbResolve(url, mbAttrs(iEl)["content"] || "");
          } catch (e2) {}
        }
        var chapters = new Map();
        var chCfg = detailCfg.chapters;
        if (chCfg) {
          var els = mbItems(doc, chCfg.item);
          var order = [];
          for (var i = 0; i < els.length; i++) {
            var el = els[i];
            var cname = chCfg.name ? mbPick(el, chCfg.name, url) : ("第" + (i + 1) + "话");
            var curl = chCfg.url ? mbPick(el, chCfg.url, url) : "";
            if (!curl) continue;
            order.push([curl, cname]);
          }
          if (chCfg.reverse) order.reverse();
          for (var j = 0; j < order.length; j++) chapters.set(order[j][0], order[j][1]);
        }
        var details = {
          id: url,
          title: title || url,
          cover: cover,
          description: desc,
          tags: {},
          chapters: chapters
        };
        return details;
      },

      loadEp: async function (comicId, epId) {
        if (!contentCfg) throw new Error("no content rule");
        var url = String(epId || "");
        var headers = null;
        if (contentCfg.referer) headers = { Referer: contentCfg.referer };
        var html = await mbFetch(url, headers);
        var doc = new HTMLDocument(html);
        var imgs = [];
        var seen = {};
        var els = mbItems(doc, contentCfg.item);
        var base = contentCfg.referer || url;
        for (var i = 0; i < els.length; i++) {
          var v;
          if (contentCfg.item.s === ":root") {
            v = mbPick(els[i], contentCfg.img, url);
            if (v && !seen[v]) { seen[v] = 1; imgs.push(v); }
            break;
          }
          v = mbPick(els[i], contentCfg.img, base);
          if (!v) v = mbPick(els[i], contentCfg.img, url);
          if (v && !seen[v]) { seen[v] = 1; imgs.push(v); }
        }
        if (!imgs.length) throw new Error("no images found: " + url);
        return imgs;
      }
    };
}

class S_likemanga extends ComicSource { constructor() { super(); mbInstall(this); } }
