// MyDouyin / Venera compatible source generated from a MangaBox rule.
// Engine: mbox-compat v1 (single file, no imports).

const MB_CONFIG = {"key": "weebcentral", "name": "WeebCentral", "base": "https://weebcentral.com", "host": "weebcentral.com", "headers": {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36"}, "explore": [{"title": "Action", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Action&display_mode=Full+Display"}, {"title": "Adult", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Adult&display_mode=Full+Display"}, {"title": "Adventure", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Adventure&display_mode=Full+Display"}, {"title": "Comedy", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Comedy&display_mode=Full+Display"}, {"title": "Doujinshi", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Doujinshi&display_mode=Full+Display"}, {"title": "Drama", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Drama&display_mode=Full+Display"}, {"title": "Ecchi", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Ecchi&display_mode=Full+Display"}, {"title": "Fantasy", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Fantasy&display_mode=Full+Display"}, {"title": "Gender Bender", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Gender+Bender&display_mode=Full+Display"}, {"title": "Harem", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Harem&display_mode=Full+Display"}, {"title": "Hentai", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Hentai&display_mode=Full+Display"}, {"title": "Historical", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Historical&display_mode=Full+Display"}, {"title": "Horror", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Horror&display_mode=Full+Display"}, {"title": "Isekai", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Isekai&display_mode=Full+Display"}, {"title": "Josei", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Josei&display_mode=Full+Display"}, {"title": "Lolicon", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Lolicon&display_mode=Full+Display"}, {"title": "Martial Arts", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Martial+Arts&display_mode=Full+Display"}, {"title": "Mature", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Mature&display_mode=Full+Display"}, {"title": "Mecha", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Mecha&display_mode=Full+Display"}, {"title": "Mystery", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Mystery&display_mode=Full+Display"}, {"title": "Psychological", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Psychological&display_mode=Full+Display"}, {"title": "Romance", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Romance&display_mode=Full+Display"}, {"title": "School Life", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=School+Life&display_mode=Full+Display"}, {"title": "Sci-fi", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Sci-fi&display_mode=Full+Display"}, {"title": "Seinen", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Seinen&display_mode=Full+Display"}, {"title": "Shotacon", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Shotacon&display_mode=Full+Display"}, {"title": "Shoujo", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Shoujo&display_mode=Full+Display"}, {"title": "Shounen", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Shounen&display_mode=Full+Display"}, {"title": "Smut", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Smut&display_mode=Full+Display"}, {"title": "Sports", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Sports&display_mode=Full+Display"}, {"title": "Supernatural", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Supernatural&display_mode=Full+Display"}, {"title": "Tragedy", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Tragedy&display_mode=Full+Display"}, {"title": "Yaoi", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Yaoi&display_mode=Full+Display"}, {"title": "Yuri", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Yuri&display_mode=Full+Display"}, {"title": "Other", "url": "https://weebcentral.com/search/data?limit=32&offset={page}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&excluded_tag=Other&display_mode=Full+Display"}], "exploreList": {"item": {"s": "article.bg-base-300.flex.gap-4.p-4", "a": null, "r": null, "g": 1}, "name": {"s": "section:nth-of-type(2) div span:nth-of-type(3) a", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "section:nth-of-type(2) div:nth-of-type(4) span", "a": null, "r": null, "g": 1}, "cover": {"s": "section a article picture source", "a": "srcset", "r": null, "g": 1}, "detail": {"s": "section a", "a": "href", "r": "series/(.*?)/", "g": 1}, "update": null, "imgPre": "@", "pre": "https://weebcentral.com/series/@/full-chapter-list"}, "search": {"url": "https://weebcentral.com/search/data?author=&text={kw}&sort=Best+Match&order=Descending&official=Any&anime=Any&adult=Any&display_mode=Full+Display", "list": {"item": {"s": "article.bg-base-300.flex.gap-4.p-4", "a": null, "r": null, "g": 1}, "name": {"s": "section:nth-of-type(2) div span:nth-of-type(3) a", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "section:nth-of-type(2) div:nth-of-type(4) span", "a": null, "r": null, "g": 1}, "cover": {"s": "section a article picture source", "a": "srcset", "r": null, "g": 1}, "detail": {"s": "section a", "a": "href", "r": "series/(.*?)/", "g": 1}, "update": null, "imgPre": "@", "pre": "https://weebcentral.com/series/@/full-chapter-list"}}, "detail": {"chapters": {"item": {"s": "div.flex.items-center", "a": null, "r": null, "g": 1}, "name": {"s": "a span:nth-of-type(2) span", "a": null, "r": null, "g": 1}, "url": {"s": "a", "a": "href", "r": null, "g": 1}, "reverse": false, "pre": "https://weebcentral.com@/images?is_prev=False&current_page=1&reading_style=long_strip"}}, "content": {"item": {"s": "section img", "a": null, "r": null, "g": 1}, "img": {"s": "", "a": "src", "r": null, "g": 1}, "method": "get", "referer": "https://www.mangakakalot.gg/", "filter": ["mangakakalot.gg"], "imgPre": "", "pre": ""}, "source_file": "WeebCentral.json", "warnings": []};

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

class S_weebcentral extends ComicSource { constructor() { super(); mbInstall(this); } }
