# MyDouyin 外置源仓库（漫画 / 小说规则）

本仓库为 [MyDouyin](https://github.com/margbug01/MyDouyin) 提供可直接订阅的**第三方站点源规则**，同时保存一份从 MangaBox（mayd / `com.yjs.aimxw`）解密出来的原始站点规则，供转换与查阅。

> 源规则只是「怎么抓取」的配置，不包含任何作品内容。所有内容来自第三方站点，可用性取决于站点本身，站点改版或反爬升级后源可能失效。请遵守当地法律法规与站点条款，支持正版。

## 目录

| 路径 | 说明 |
|---|---|
| `comic/` | **MyComic 可用**：Venera 兼容漫画源（`index.json` + `sources/*.js`，53 个，实验性） |
| `raw/mangabox/` | MangaBox 原始站点规则（已解密，179 个 JSON，漫画 + 小说） |
| `novel/` | 小说源说明与格式（MyFanqie 声明式 JSON，见 `novel/README.md`） |
| `tools/` | 解密 / 转换 / 自检 / 线上探测脚本 |
| `tests/` | 仓库自检单元测试 |

## 在 MyDouyin 中使用漫画源

1. 安装 MyDouyin 自带/市场的 **MyComic** 插件（插件 ID `comic`）。
2. 打开「漫源管理」→ 仓库订阅，粘贴：

   ```
   https://raw.githubusercontent.com/xiangye277/mydouyin-sources/main/comic/index.json
   ```

3. 刷新订阅后按需安装即可；也可以只复制 `comic/sources/<key>.js` 的直链单独安装。

`comic/index.json` 是 Venera 仓库索引格式：

```json
[
  {
    "key": "src359",
    "name": "177漫畫",
    "fileName": "sources/src359.js",
    "version": "0.1.0",
    "description": "…"
  }
]
```

每个 `.js` 文件都是自包含的 Venera `ComicSource`（继承自 `ComicSource`，无 `import`/`require`），实现了 `explore`、`search`、`comic.loadInfo`、`comic.loadEp`。

## 漫画源的来源与现状

- 规则**由 `raw/mangabox/` 里的 MangaBox 规则自动转换而来**：`tools/generate_comic.py` 把 `manh_*` 的 XPath 子集编译成 CSS 选择器，再把描述符与运行时 `tools/venera_runtime.js` 一起生成单文件 Venera 源。
- 只收录**结构完整**（分类列表 + 章节列表 + 图片规则）且不依赖页面 JavaScript 的规则；依赖 JS 求值（如 `chapterImages.join()`、`document.querySelectorAll` 注入）、POST 请求或 WebView 的规则没有转换。成人向站点默认不收录。
- **现状抽查**（`python tools/probe.py . --timeout 8`，仅在开发者本机对线上站点取样，不等同于 MyDouyin 客户端实测）：53 个源中，分类列表能取到作品 33 个、详情能取到章节目录 28 个、章节页能取到图片 23 个。部分失败来自站点改版、Cloudflare 403、地区网络超时或 CSS 译法差异。**这些源属于实验性，不保证逐源可用**，欢迎提 issue/PR 修正。

## 小说源（`novel/`）

MyFanqie 的「自定义书源」只接受**声明式 JSON**：`search`/`detail`/`directory`/`chapter` 四段规则，取值方式只有 JSON 点路径或 RE2 正则（`mode: json | regex`），不支持 XPath、CSS 选择器，也明确拒绝 Legado 书源（含 `bookSourceUrl`/`ruleSearch` 等键）和任何 JS 规则。

而 `raw/mangabox/` 里的小说规则都是 XPath + 部分 JS 求值 + 部分 POST 搜索，无法机械地等价转换成正则规则；勉强转出来的规则在多数站点会错位或漏字段。因此本仓库**暂不提供自动生成的小说源**，只保留原始规则与格式说明 `novel/README.md`，欢迎按规范逐个贡献并附上实测结果。

## 工具与自检

```bash
# 用标准库 + pycryptodome 解密 MangaBox 规则
python tools/decrypt_mangabox.py <加密目录> <输出目录>

# 由 raw/mangabox 重新生成 comic/ 源
python tools/generate_comic.py raw/mangabox .

# 仓库自检（索引、文件、规则完整性）
python tools/validate.py .

# 运行单元测试
python -m unittest discover -s tests -v

# 线上探测（可选，需要 requests / lxml / cssselect）
python tools/probe.py . --timeout 8
```

`tools/comic_report.json` 记录了每条原始规则的转换结果：`ok` / `ok-with-warnings` / `incomplete` / `unsupported` / `skip-adult` 及原因，便于后续补规则。

### MangaBox 规则解密参数

```
明文 = Base64 解码 -> AES-256-CBC 解密
key  = SHA-256("y0j@P!s1u1$28^sn%Ms#9*s")
iv   = 16 字节全 0，PKCS#7 填充
明文 = UTF-8 JSON（个别文件带尾随逗号，需宽松解析）
```

## 致谢与来源

- 目标客户端：[margbug01/MyDouyin](https://github.com/margbug01/MyDouyin)（MyComic 的 Venera 运行时、MyFanqie 的声明式书源引擎）。
- 原始站点规则：从 MangaBox（`com.yjs.aimxw`，1.3.1）安装包内的规则包解密得到，仅作格式研究与迁移使用；如权利人认为不妥，请开 issue 联系移除。
- `raw/mangabox/` 已排除成人向站点（25 条漫画规则、27 个原始文件）。

## License

代码与生成的规则文件采用 [MIT](LICENSE)。原始规则归原站点/原作者所有。
