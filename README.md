# 个人学术主页

Hao Chen（陈浩）的个人学术网站：中英双语，展示简历、论文与研究方向。
使用 [Astro](https://astro.build) 生成纯静态页面，通过 GitHub Actions 自动部署到 GitHub Pages。

- 线上地址：<https://oucfish.github.io>
- 中文：`/`　英文：`/en/`
- 技术栈：Astro 5 + 手写 CSS + Markdown / JSON 数据，无数据库、无前端框架

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 生成 dist/
npm run preview  # 预览构建结果
```

需要 Node 20 以上（仓库内 `.nvmrc` 为 22）。

## 目录结构

```text
src/
├── data/
│   ├── site.ts            姓名、身份、单位、邮箱、社交链接、研究兴趣
│   ├── cv/zh.md, en.md    个人简介（正文）+ 教育/工作/获奖/服务（frontmatter）
│   ├── publications.json  论文列表
│   ├── metrics.json       引用数、h-index、i10（脚本更新）
│   ├── research.ts        研究方向（中英）
│   └── news.ts            首页动态（中英）
├── components/            页头、页脚、论文条目等
├── components/pages/      各页面主体（同一套组件渲染中英文）
├── layouts/BaseLayout.astro
├── lib/                   数据读取与路径工具
├── pages/                 路由：中文在根目录，英文在 /en/
└── styles/global.css      全部样式与设计变量
```

## 更新内容

### 改文字 / 数据

| 想改什么 | 改哪里 |
| --- | --- |
| 姓名、身份、单位、邮箱、社交链接 | `src/data/site.ts` |
| 个人简介、教育背景、获奖、学术服务 | `src/data/cv/zh.md`、`src/data/cv/en.md` |
| 论文 | `src/data/publications.json` |
| 研究方向 | `src/data/research.ts` |
| 首页动态 | `src/data/news.ts` |
| 引用数 / h-index | `src/data/metrics.json`，或运行 `npm run sync:scholar` |
| 颜色、字体、间距 | `src/styles/global.css` 顶部的设计变量 |

中文与英文是两套文案，但共用同一份论文数据。**每次更新请同时检查两种语言。**

### 用 Word 文档更新

1. 把 `.docx`（或 `.md`）放进 `inbox/`
2. 运行 `npm run import:docx`
3. 校对 `inbox/converted/` 中生成的 Markdown
4. 把内容整理进上表对应的文件
5. `npm run build` 确认无误后提交

原始文档保留在 `inbox/` 并进入 git，方便以后追溯；转换结果被忽略。

## 论文数据格式

```json
{
  "title": "论文标题",
  "authors": ["Yue Liu", "Hao Chen", "..."],
  "self": "Hao Chen",
  "journal": "Aquaculture",
  "year": 2025,
  "volume": "594",
  "pages": "741473",
  "doi": "10.1016/j.aquaculture.2024.741473",
  "cites": 2,
  "featured": true,
  "type": "journal"
}
```

- `self` 用于在作者列表中加粗自己
- `featured: true` 会出现在首页“代表性论文”
- `cites` 由 `npm run sync:scholar` 更新，也可以手改

## 部署

推送到 `main` 分支后，`.github/workflows/deploy.yml` 会自动构建并发布。

首次使用需在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

自定义域名：

1. 在 `public/` 下新建 `CNAME`，内容为域名（如 `chenhao.com`）
2. 在域名服务商添加 CNAME 记录指向 `oucfish.github.io`
3. 在仓库 Pages 设置中填写域名并开启 HTTPS

## 常用命令

```bash
npm run dev           # 本地开发
npm run build         # 构建
npm run preview       # 预览构建结果
npm run import:docx   # 转换 inbox/ 里的 Word 文档
npm run sync:scholar  # 从 Google Scholar 同步引用数与 h-index
```

## 说明

- Google Scholar 没有公开 API，`sync:scholar` 读取公开主页，可能因限流或页面改版失败；失败时手动更新 `metrics.json` 即可。
- 站点不加载任何第三方字体、统计脚本或 CDN 资源，国内访问速度稳定。
