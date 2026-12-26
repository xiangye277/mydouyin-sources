# 小说源（MyFanqie 自定义书源）

MyFanqie 的「自定义书源」是**声明式 JSON**（`internal/fq.BookSource`），不接受 XPath、CSS 或 JS：

```json
{
  "id": "demo_novel",
  "name": "示例小说站",
  "base_url": "https://example.com",
  "enabled": true,
  "allow_local": false,
  "headers": { "User-Agent": "Mozilla/5.0" },

  "search_url": "https://example.com/search?q={query}&page={page}",
  "search_mode": "regex",
  "search": {
    "list": "(?s)<li class=\"book-item\">(.*?)</li>",
    "book_id": "/book/(\\d+)/",
    "title": "<h3><a[^>]*>([^<]+)</a>",
    "author": "作者：<span>([^<]+)</span>",
    "abstract": "<p class=\"intro\">([^<]*)</p>",
    "cover_url": "<img[^>]+src=\"([^\"]+)\"",
    "page_url": "<a href=\"(/book/\\d+/)\""
  },

  "detail": { "url": "https://example.com/book/{book_id}/", "mode": "regex", "title": "…", "author": "…" },
  "directory": { "url": "https://example.com/book/{book_id}/", "mode": "regex", "list": "…", "item_id": "…", "title": "…" },
  "chapter": { "url": "https://example.com/book/{book_id}/{item_id}.html", "mode": "regex", "content": "…" }
}
```

要点（以 MyDouyin 源码 `internal/fq/source_rule.go`、`source_client.go` 为准）：

- 导入形式：单对象、对象数组、或 `{"version":1,"sources":[…]}` 信封；`mode` 只能是 `json` 或 `regex`。
- URL 模板变量：搜索 `{query}`、`{page}`；详情/目录 `{book_id}`；章节 `{book_id}`、`{item_id}`。路径段会做 PathEscape，斜杠会被转义，所以 `book_id` 一般取纯数字/短 slug。
- `regex` 模式：使用 Go RE2（**不支持反向引用/环视**），每个字段取**第 1 个捕获组**；`list` 用全部匹配切块，字段正则逐块求值。
- `json` 模式：点路径，支持 `$.a.b`、`a.b[0]`、`items.0.title`。
- 不支持的格式：Legado（`bookSourceUrl`/`bookSourceName`/`ruleSearch`/`ruleToc`/`ruleContent`）会被直接拒绝（`legado book source format is not supported`）；任何 JS 规则不可用。
- 单源 `id` 不能是 `fanqie`、`local-txt`、`local-*` 或以 `plugin-`/`external` 开头；单次导入 ≤ 4 MiB，最多 500 个源；正则 ≤ 2048 字节。

## 为什么这里暂时没有小说源文件

`raw/mangabox/` 里的 35 条小说规则都是 MangaBox 的 XPath 规则，且普遍依赖：

- XPath 谓词/轴（`contains(concat(...))`、`following-sibling::`、`normalize-space()` 比较）；
- POST 搜索（`manh_RequestIsPost` + `manh_Params`）；
- 页面内 JS 变量（`chapterImages.join()` 等）或多页拼接。

这些都无法无损表达成上面的 JSON + RE2 正则，因此没有自动生成。欢迎按下面的要求提交 PR：

1. 一个源一个文件：`novel/sources/<id>.json`（单个 `BookSource` 对象）。
2. 只使用 `mode: json` 或 `mode: regex`，不要含 JS，不要用 Legado 键名。
3. 在 PR 描述里写明**实测日期**和至少一次「搜索 → 目录 → 正文」的真实抓取样例（字段值）。
4. `python tools/validate.py .` 通过。
