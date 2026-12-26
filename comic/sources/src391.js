// MyDouyin / Venera compatible source generated from a MangaBox rule.
// Engine: mbox-compat v1 (single file, no imports).

const MB_CONFIG = {"key": "src391", "name": "127漫画", "base": "https://www.127manhua.com", "host": "www.127manhua.com", "headers": {"User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"}, "explore": [{"title": "热血", "url": "https://www.127manhua.com/category/tags/6/page/{page}"}, {"title": "冒险", "url": "https://www.127manhua.com/category/tags/7/page/{page}"}, {"title": "科幻", "url": "https://www.127manhua.com/category/tags/8/page/{page}"}, {"title": "霸总", "url": "https://www.127manhua.com/category/tags/9/page/{page}"}, {"title": "玄幻", "url": "https://www.127manhua.com/category/tags/10/page/{page}"}, {"title": "校园", "url": "https://www.127manhua.com/category/tags/11/page/{page}"}, {"title": "修真", "url": "https://www.127manhua.com/category/tags/12/page/{page}"}, {"title": "搞笑", "url": "https://www.127manhua.com/category/tags/13/page/{page}"}, {"title": "穿越", "url": "https://www.127manhua.com/category/tags/14/page/{page}"}, {"title": "后宫", "url": "https://www.127manhua.com/category/tags/15/page/{page}"}, {"title": "耽美", "url": "https://www.127manhua.com/category/tags/16/page/{page}"}, {"title": "恋爱", "url": "https://www.127manhua.com/category/tags/17/page/{page}"}, {"title": "悬疑", "url": "https://www.127manhua.com/category/tags/18/page/{page}"}, {"title": "恐怖", "url": "https://www.127manhua.com/category/tags/19/page/{page}"}, {"title": "战争", "url": "https://www.127manhua.com/category/tags/20/page/{page}"}, {"title": "动作", "url": "https://www.127manhua.com/category/tags/21/page/{page}"}, {"title": "同人", "url": "https://www.127manhua.com/category/tags/22/page/{page}"}, {"title": "竞技", "url": "https://www.127manhua.com/category/tags/23/page/{page}"}, {"title": "励志", "url": "https://www.127manhua.com/category/tags/24/page/{page}"}, {"title": "架空", "url": "https://www.127manhua.com/category/tags/25/page/{page}"}, {"title": "灵异", "url": "https://www.127manhua.com/category/tags/26/page/{page}"}, {"title": "百合", "url": "https://www.127manhua.com/category/tags/27/page/{page}"}, {"title": "古风", "url": "https://www.127manhua.com/category/tags/28/page/{page}"}, {"title": "生活", "url": "https://www.127manhua.com/category/tags/29/page/{page}"}, {"title": "真人", "url": "https://www.127manhua.com/category/tags/30/page/{page}"}, {"title": "都市", "url": "https://www.127manhua.com/category/tags/31/page/{page}"}, {"title": "侦探", "url": "https://www.127manhua.com/category/tags/48/page/{page}"}, {"title": "剧情", "url": "https://www.127manhua.com/category/tags/49/page/{page}"}, {"title": "魔法", "url": "https://www.127manhua.com/category/tags/50/page/{page}"}, {"title": "惊栗", "url": "https://www.127manhua.com/category/tags/51/page/{page}"}, {"title": "萌系", "url": "https://www.127manhua.com/category/tags/52/page/{page}"}, {"title": "神鬼", "url": "https://www.127manhua.com/category/tags/53/page/{page}"}, {"title": "机战", "url": "https://www.127manhua.com/category/tags/54/page/{page}"}, {"title": "格斗", "url": "https://www.127manhua.com/category/tags/55/page/{page}"}, {"title": "图片", "url": "https://www.127manhua.com/category/tags/56/page/{page}"}, {"title": "韩漫", "url": "https://www.127manhua.com/category/tags/57/page/{page}"}, {"title": "港漫", "url": "https://www.127manhua.com/category/tags/58/page/{page}"}, {"title": "3D", "url": "https://www.127manhua.com/category/tags/61/page/{page}"}, {"title": "伪娘", "url": "https://www.127manhua.com/category/tags/63/page/{page}"}, {"title": "经典", "url": "https://www.127manhua.com/category/tags/64/page/{page}"}, {"title": "厨艺", "url": "https://www.127manhua.com/category/tags/65/page/{page}"}, {"title": "亲情", "url": "https://www.127manhua.com/category/tags/66/page/{page}"}, {"title": "欧美", "url": "https://www.127manhua.com/category/tags/67/page/{page}"}, {"title": "English", "url": "https://www.127manhua.com/category/tags/68/page/{page}"}, {"title": "系统", "url": "https://www.127manhua.com/category/tags/69/page/{page}"}, {"title": "纯爱", "url": "https://www.127manhua.com/category/tags/70/page/{page}"}, {"title": "大陆", "url": "https://www.127manhua.com/category/tags/71/page/{page}"}, {"title": "青春", "url": "https://www.127manhua.com/category/tags/72/page/{page}"}, {"title": "重生", "url": "https://www.127manhua.com/category/tags/73/page/{page}"}, {"title": "女神", "url": "https://www.127manhua.com/category/tags/74/page/{page}"}, {"title": "宅斗", "url": "https://www.127manhua.com/category/tags/75/page/{page}"}, {"title": "逆袭", "url": "https://www.127manhua.com/category/tags/76/page/{page}"}, {"title": "大女主", "url": "https://www.127manhua.com/category/tags/77/page/{page}"}, {"title": "彩虹", "url": "https://www.127manhua.com/category/tags/152/page/{page}"}, {"title": "TS", "url": "https://www.127manhua.com/category/tags/153/page/{page}"}, {"title": "橘味", "url": "https://www.127manhua.com/category/tags/158/page/{page}"}, {"title": "BL", "url": "https://www.127manhua.com/category/tags/174/page/{page}"}, {"title": "ゆり", "url": "https://www.127manhua.com/category/tags/176/page/{page}"}, {"title": "同居", "url": "https://www.127manhua.com/category/tags/179/page/{page}"}, {"title": "调教", "url": "https://www.127manhua.com/category/tags/182/page/{page}"}, {"title": "巨乳", "url": "https://www.127manhua.com/category/tags/184/page/{page}"}, {"title": "大尺度", "url": "https://www.127manhua.com/category/tags/185/page/{page}"}, {"title": "肉慾", "url": "https://www.127manhua.com/category/tags/186/page/{page}"}, {"title": "正妹", "url": "https://www.127manhua.com/category/tags/187/page/{page}"}, {"title": "好友", "url": "https://www.127manhua.com/category/tags/190/page/{page}"}, {"title": "日漫", "url": "https://www.127manhua.com/category/tags/191/page/{page}"}], "exploreList": {"item": {"s": "ul.clearfix.catagory-list li", "a": null, "r": null, "g": 1}, "name": {"s": "div p", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "div p:nth-of-type(2)", "a": null, "r": null, "g": 1}, "cover": {"s": "a img", "a": "data-src", "r": null, "g": 1}, "detail": {"s": "a", "a": "href", "r": null, "g": 1}, "update": null, "imgPre": "@", "pre": "https://www.127manhua.com@"}, "search": {"url": "https://www.127manhua.com/search?key={kw}", "list": {"item": {"s": "div.search-result div", "a": null, "r": null, "g": 1}, "name": {"s": "div p a", "a": null, "r": null, "g": 1}, "author": null, "intro": {"s": "div p:nth-of-type(3)", "a": null, "r": null, "g": 1}, "cover": {"s": "a img", "a": "src", "r": null, "g": 1}, "detail": {"s": "a", "a": "href", "r": null, "g": 1}, "update": {"s": "div p:nth-of-type(2)", "a": null, "r": null, "g": 1}, "imgPre": "@", "pre": "https://www.127manhua.com@"}}, "detail": {"chapters": {"item": {"s": "div.catalog-list ul li", "a": null, "r": null, "g": 1}, "name": {"s": "a", "a": null, "r": null, "g": 1}, "url": {"s": "a", "a": "href", "r": null, "g": 1}, "reverse": false, "pre": "https://www.127manhua.com@"}, "intro": {"s": "span.comic-intro", "a": null, "r": null, "g": 1}, "author": {"s": "div.au-name", "a": null, "r": null, "g": 1}}, "content": {"item": {"s": "ul.comic-list li", "a": null, "r": null, "g": 1}, "img": {"s": "img", "a": "src", "r": null, "g": 1}, "method": "get", "referer": null, "filter": ["127manhua.com"], "imgPre": "", "pre": ""}, "source_file": "k127漫画.json", "warnings": []};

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

class S_src391 extends ComicSource { constructor() { super(); mbInstall(this); } }
