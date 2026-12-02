# AGENTS.md

给在本仓库工作的 AI agent 的说明。人类读者请先看 `README.md`。

## 项目概况

- 个人学术主页，中英双语，Astro 静态站点，部署到 `https://oucfish.github.io`
- 中文路由在 `/`，英文在 `/en/`；两边共用组件与论文数据
- 没有数据库、CMS、前端框架；所有内容都是仓库内的 Markdown / JSON / TS
- 构建命令：`npm run build`（提交前必须通过）

## 内容的事实来源

| 内容 | 文件 |
| --- | --- |
| 姓名、身份、单位、邮箱、社交链接、研究兴趣 | `src/data/site.ts` |
| 个人简介、教育、工作、获奖、学术服务 | `src/data/cv/zh.md`、`src/data/cv/en.md` |
| 论文 | `src/data/publications.json` |
| 引用数、h-index、i10 | `src/data/metrics.json` |
| 研究方向 | `src/data/research.ts` |
| 首页动态 | `src/data/news.ts` |
| 页面文案（导航、标题） | `src/i18n/ui.ts` |
| 样式 | `src/styles/global.css` |

## 硬性规则

1. **不要编造事实。** 论文、奖项、基金、职位、教育经历只能来自用户提供的文档或可核实的公开主页（Google Scholar / ResearchGate / ORCID）。不确定的内容留空或写入 `CONTENT_TODO.md`。
2. **中英文必须同时更新。** 修改 `cv/zh.md` 时同步修改 `cv/en.md`；修改 `research.ts` / `news.ts` 时补齐两个语言字段。
3. **论文数据只改 `publications.json`。** 页面会自动按年份分组、加粗 `self`、生成 DOI 与 Scholar 链接。不要手写论文 HTML。
4. **`cites` 与 `metrics.json` 可以被脚本覆盖。** 需要更新时运行 `npm run sync:scholar`，不要为了改引用数去改模板。
5. **提交前运行 `npm run build`。** 不要提交 `dist/`、`node_modules/`、`.astro/`、`inbox/converted/`。
6. **路由成对存在。** 新增页面时同时创建 `src/pages/xxx.astro` 与 `src/pages/en/xxx.astro`，并在 `src/components/Header.astro` 的 `items` 与 `src/i18n/ui.ts` 中登记。
7. **不要引入客户端 JS 框架。** 需要交互时优先用原生 JS，且保持零第三方请求（字体、统计、CDN 都不要）。
8. **中文排版**：中英文之间加空格（如「使用 Astro 构建」），论文标题与期刊名保持英文原样。

## 内容更新流程

1. 用户把 `.docx` / `.md` 放进 `inbox/`
2. `npm run import:docx` → 输出到 `inbox/converted/`
3. 校对后整理进对应数据文件
4. `npm run build`，必要时 `npm run preview` 检查
5. `git add -A && git commit -m "content: ..."`（内容）、`fix: ...`、`feat: ...`

## 设计约定

- 设计变量集中在 `src/styles/global.css` 的 `:root` 与 `[data-theme='dark']`
- 强调色为海洋蓝 `#155a78`，浅色背景 `#fbfaf7`
- 标题衬线、正文无衬线；不加载外部字体
- 响应式断点：`820px`
- 打印样式只服务于 CV 页面

## 已知待办

见 `CONTENT_TODO.md`。
