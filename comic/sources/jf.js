// MyDouyin / Venera compatible source generated from a MangaBox rule.
// Engine: mbox-compat v1 (single file, no imports).

const MB_CONFIG = {"key": "jf", "name": "JF", "base": "https://jestful.net", "host": "jestful.net", "headers": {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"}, "explore": [{"title": "Action", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Action&ungenre=&sort=views&sort_type=DESC"}, {"title": "Adult", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Adult&ungenre=&sort=views&sort_type=DESC"}, {"title": "Adventure", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Adventure&ungenre=&sort=views&sort_type=DESC"}, {"title": "Comedy", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Comedy&ungenre=&sort=views&sort_type=DESC"}, {"title": "Drama", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Drama&ungenre=&sort=views&sort_type=DESC"}, {"title": "Ecchi", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Ecchi&ungenre=&sort=views&sort_type=DESC"}, {"title": "Fantasy", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Fantasy&ungenre=&sort=views&sort_type=DESC"}, {"title": "Gender Bender", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Gender+Bender&ungenre=&sort=views&sort_type=DESC"}, {"title": "Harem", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Harem&ungenre=&sort=views&sort_type=DESC"}, {"title": "Historical", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Historical&ungenre=&sort=views&sort_type=DESC"}, {"title": "Horror", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Horror&ungenre=&sort=views&sort_type=DESC"}, {"title": "Martial Art", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Martial+Art&ungenre=&sort=views&sort_type=DESC"}, {"title": "Mature", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Mature&ungenre=&sort=views&sort_type=DESC"}, {"title": "Mecha", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Mecha&ungenre=&sort=views&sort_type=DESC"}, {"title": "Mystery", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Mystery&ungenre=&sort=views&sort_type=DESC"}, {"title": "Psychological", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Psychological&ungenre=&sort=views&sort_type=DESC"}, {"title": "Romance", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Romance&ungenre=&sort=views&sort_type=DESC"}, {"title": "School Life", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=School+Life&ungenre=&sort=views&sort_type=DESC"}, {"title": "Sci-fi", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Sci-fi&ungenre=&sort=views&sort_type=DESC"}, {"title": "Seinen", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Seinen&ungenre=&sort=views&sort_type=DESC"}, {"title": "Shoujo", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Shoujo&ungenre=&sort=views&sort_type=DESC"}, {"title": "Shounen", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Shounen&ungenre=&sort=views&sort_type=DESC"}, {"title": "Slice of Life", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Slice+of+Life&ungenre=&sort=views&sort_type=DESC"}, {"title": "Sports", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Sports&ungenre=&sort=views&sort_type=DESC"}, {"title": "Supernatural", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Supernatural&ungenre=&sort=views&sort_type=DESC"}, {"title": "Tragedy", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Tragedy&ungenre=&sort=views&sort_type=DESC"}, {"title": "Yuri", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Yuri&ungenre=&sort=views&sort_type=DESC"}, {"title": "Demons", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Demons&ungenre=&sort=views&sort_type=DESC"}, {"title": "Josei", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Josei&ungenre=&sort=views&sort_type=DESC"}, {"title": "Magic", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Magic&ungenre=&sort=views&sort_type=DESC"}, {"title": "Smut", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Smut&ungenre=&sort=views&sort_type=DESC"}, {"title": "Isekai", "url": "https://jestful.net/manga-list.html?listType=pagination&page={page}&artist=&author=&group=&m_status=&name=&genre=Isekai&ungenre=&sort=views&sort_type=DESC"}], "exploreList": {"item": {"s": "div.bodythumb div", "a": null, "r": null, "g": 1}, "name": {"s": "div:nth-of-type(2) a h3", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "div div div a", "a": null, "r": null, "g": 1}, "cover": {"s": "div a div div", "a": "data-bg", "r": null, "g": 1}, "detail": {"s": "div a", "a": "href", "r": "hwms-(.*?).html", "g": 1}, "update": null, "imgPre": "@", "pre": "https://jestful.net/eNhlt3LaJGaIl6TgkKfH9FbuK.lstc?slug=@"}, "search": {"url": "https://jestful.net/manga-list.html?name={kw}", "list": {"item": {"s": "div.bodythumb div", "a": null, "r": null, "g": 1}, "name": {"s": "div:nth-of-type(2) a h3", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "div div div a", "a": null, "r": null, "g": 1}, "cover": {"s": "div a div div", "a": "data-bg", "r": null, "g": 1}, "detail": {"s": "div a", "a": "href", "r": "hwms-(.*?).html", "g": 1}, "update": null, "imgPre": "@", "pre": "https://jestful.net/eNhlt3LaJGaIl6TgkKfH9FbuK.lstc?slug=@"}}, "detail": {"chapters": {"item": {"s": "table.table.table-hover tbody tr", "a": null, "r": null, "g": 1}, "name": {"s": "td a b", "a": null, "r": null, "g": 1}, "url": {"s": "td a", "a": "href", "r": null, "g": 1}, "reverse": false, "pre": "https://jestful.net/@"}}, "content": {"item": {"s": ":root", "a": null, "r": null, "g": 1}, "img": {"s": "", "a": "src", "r": null, "g": 1}, "method": "web", "referer": "https://jestful.net/", "filter": ["jestful.net"], "imgPre": "", "pre": ""}, "source_file": "JF.json", "warnings": []};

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

class S_jf extends ComicSource { constructor() { super(); mbInstall(this); } }
