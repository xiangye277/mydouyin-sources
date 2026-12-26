# MyDouyin 外置源仓库（漫画 / MyComic）

本仓库为 [MyDouyin](https://github.com/margbug01/MyDouyin) 的 **MyComic** 插件提供可直接订阅的第三方站点漫画源，并保存一份从 MangaBox（mayd / `com.yjs.aimxw`）解密出来的原始站点规则，供转换与查阅。

> 源规则只是「怎么抓取」的配置，不包含任何作品内容。所有内容来自第三方站点，可用性取决于站点本身，站点改版或反爬升级后源可能失效。部分源为成人向 / 限制级站点（索引 description 里带 `nsfw` 标记的有 11 个，未逐一穷举），请自行判断。请遵守当地法律法规与站点条款，支持正版。

## 目录

| 路径 | 说明 |
|---|---|
| `comic/` | **MyComic 可用**：Venera 兼容漫画源（`index.json` + `sources/*.js`，111 个） |
| `raw/mangabox/` | MangaBox 原始漫画站点规则（已解密，163 个 JSON） |
| `tools/` | 解密 / 转换 / 自检 / 线上探测脚本 |
| `tests/` | 仓库自检单元测试 |

## 在 MyDouyin 中使用

1. 安装 MyDouyin 的 **MyComic** 插件（插件 ID `comic`）。
2. 「漫源管理」→ 仓库订阅，粘贴：

   ```
   https://raw.githubusercontent.com/xiangye277/mydouyin-sources/main/comic/index.json
   ```

3. 刷新订阅后按需安装；也可以只复制 `comic/sources/<key>.js` 的直链单独安装。

`comic/index.json` 为 Venera 仓库索引格式（`key` / `name` / `fileName` / `version` / `description`），`description` 里的方括号标记说明该源的实现方式：

| 标记 | 含义 |
|---|---|
| `css-list` | 内容页图片列表由纯 HTML 选择器（`#chapter-images img[data-src]` 这类）获取 |
| `json-regex` | 内容页图片由页面内嵌 JSON（`"images": [...]` 等）用正则提取，很多站点无需浏览器即可用 |
| `js-var` | 内容页图片来自页面 JS 变量（`chapterImages.join()` / `params.chapter_images` 等）；若站点用 JS 打包/加密变量则无法取到 |
| `post-search` | 搜索为 POST 表单（搜索接口要求） |
| `nsfw` | 成人向站点 |

## 已支持的 MangaBox 规则形态

`tools/generate_comic.py` + `tools/mb2venera.py` + `tools/venera_runtime.js` 把 `manh_*` 规则自动转换成 Venera `ComicSource`：

- **XPath 子集 → CSS + 运行时过滤器**：支持位置 `[n]`、`@属性` 判断、`contains/starts-with/normalize-space` 类名判断、`or`/`and` 组合、`[.//a]`/`[a[@href]]` 这类后代存在判断（转成运行时 `has`/`notHas`/文本过滤）、`(.//img/@data-src | .//img/@src)` 这类属性并集（转成属性回退列表）。
- **POST 搜索**：`manh_Params` 生成 `application/x-www-form-urlencoded` 表单体，`@` 为关键词、`#` 为页码。
- **WebView 形态规则（近似实现，不依赖真实浏览器）**：
  - `Array.from(document.querySelectorAll('#chapter-images img.chapter-image[data-src]'), img => img.dataset.src)` → CSS 列表 + 属性；
  - `chapterImages.join()` / `params.images.join()` / `params.chapter_images.join()` / `qTcms_S_m_murl_e` 等 → 从页面内联脚本里抽取同名数组/字符串（`"images": [...]`、`var X = [...]`、`var X = "a$sep$b"`）；
  - `manh_ParserType 12/3/4`（`ts_reader.run`、`push(...)`、`qTcms_S_m_murl_e="..."` 等）→ 页内正则 + 截取区间 + 反转义；
  - 章节页若是纯 JS 跳转（`location.replace(...)`）→ 跟跳一次重试；
  - `manh_ParImgUrlRepDic` 域名替换、`manh_PreUrl` 前缀均会应用。
- **详情页**：章节列表（`manh_ParList` / `ParChapterName` / `ParChpaterUrl`）、`ListSort` 反序、简介/封面/作者（含 `og:*` 兜底）。

## 未转换的规则（会列在 `tools/comic_report.json`）

1. **JSON API 型**（含 `manh_NodeArr` / `manh_ChapterNodeArr` / `manh_NodeInArr`，如拷贝漫画、神漫画、看漫画、香香腐宅、禁漫天堂、漫画台、猕猴桃漫等）：MangaBox 为这些站点写了专用的 JSON 取值/内容解析器（`manh_ParserType` 2/15/21/22/29/55 等），语义远多于普通规则，未做机械转换。
2. **专用内置解析器**（`manh_ParserType` 999/1000，MangaFire、MangaHub、mangabz、x漫画、yy漫画、漫画宝、漫画柜等）：逻辑写死在 MangaBox 客户端里。
3. **章节来自页面属性模板**（`manh_ParChapterUpA` + `manh_PreUrl` 模板，包子漫画新/One、GoDa 系等）。
4. **需要真实浏览器执行站点 JS** 才能得到图片地址（页面把图片列表加密成一段脚本变量，由站点自己的 JS 解密）：如 31漫画/世纪漫画（packer 混淆）、开心漫/蜡笔漫画（`params` 加密串）。这类规则的源文件仍在 `comic/sources/` 里，但运行时大概率取不到图，索引已标记 `js-var`。

## 线上抽样（仅开发机实测，不代表 MyDouyin 客户端）

`python tools/probe.py . --timeout 8`（`tools/probe.py` 用 Python 复刻了运行时语义）对 111 个源逐个跑「分类 → 详情 → 章节 → 图片」：

- 分类列表能取到作品：**64**
- 详情能取到章节目录：**57**
- 章节页能取到图片：**42**

失败原因分布（大量是站点侧而非转换侧）：Cloudflare/站点 403（本机直连被拦）、SSL/超时、站点已改版或域名失效（404/521）。实际取到章节图片的 42 个源包括：Madara 系（GoManga / KingOfShojo / ThunderScans / VioletScans / MadaraScans / UpManga / LagoonScans / AthreaScans）、WeebCentral、WeLoMa、鸟鸟韩漫系、P5韩漫、妖精漫画、漫小肆韩漫系、漫画1234、Hentai20、笨狗漫画、X禁漫 / 龙禁漫 / 禁漫大王 / 18禁漫 / A漫 等。

**这些源属于实验性，不保证逐源可用**，欢迎 issue/PR 修正单源。

## 工具

```bash
# 用标准库 + pycryptodome 解密 MangaBox 规则
python tools/decrypt_mangabox.py <加密目录> <输出目录>

# 由 raw/mangabox 重新生成 comic/ 源
python tools/generate_comic.py raw/mangabox .

# 仓库自检（索引、文件、规则完整性、无小说残留）
python tools/validate.py .

# 单元测试
python -m unittest discover -s tests -v

# 线上探测（需要 requests / lxml / cssselect / pycryptodome）
python tools/probe.py . --timeout 8
```

`tools/comic_report.json` 记录每条原始规则的转换结果：`ok` / `ok-with-warnings` / `incomplete` / `unsupported` 及原因。

### MangaBox 规则解密参数

```
明文 = Base64 解码 -> AES-256-CBC 解密
key  = SHA-256("y0j@P!s1u1$28^sn%Ms#9*s")
iv   = 16 字节全 0，PKCS#7 填充
明文 = UTF-8 JSON（个别文件带尾随逗号，需宽松解析）
```

## 致谢与来源

- 目标客户端：[margbug01/MyDouyin](https://github.com/margbug01/MyDouyin)（MyComic 的 Venera 运行时）。
- 原始站点规则：从 MangaBox（`com.yjs.aimxw`，1.3.1）安装包内的规则包解密得到，仅作格式研究与迁移使用；如权利人认为不妥，请开 issue 联系移除。

## License

代码与生成的规则文件采用 [MIT](LICENSE)。原始规则归原站点/原作者所有。
