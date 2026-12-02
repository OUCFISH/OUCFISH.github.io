# 待补充 / 待确认

站点已经可以部署，以下内容是按公开主页推断的占位版本，需要你确认或替换。

## 必须确认

- [ ] **中文姓名**：目前是「陈浩」（据 Google Scholar 的 Hao Chen 推断）
- [ ] **身份**：目前是「博士研究生 / Ph.D. Candidate」
- [ ] **邮箱**：`src/data/site.ts` 中 `email` 为空，联系方式页暂不显示邮箱；填上后会自动出现
- [ ] **照片**：目前是 `public/images/avatar.svg`（HC 字样的占位图），替换为 `public/images/photo.jpg` 后改 `site.ts` 的 `photo`
- [ ] **教育经历**：目前只有「中国海洋大学 · 博士研究生 · 至今」，缺起止年份、导师、本科/硕士经历
- [ ] **个人简介**：`src/data/cv/zh.md` 与 `en.md` 是根据论文主题写的初稿，请按你的实际经历修改
- [ ] **英文简介**：请母语者或你自己通读一遍
- [ ] **论文列表**：目前 5 篇，来自 Google Scholar；请确认是否完整、作者顺序是否正确、是否需要补充在投/预印本

## 建议补充

- [ ] 获奖与荣誉（`cv/*.md` frontmatter 的 `awards`）
- [ ] 科研项目 / 基金（可加到 `research.ts` 或 CV）
- [ ] 教学与学术服务（`cv/*.md` frontmatter 的 `service`）
- [ ] ORCID（如有）
- [ ] 个人 CV 的 PDF：放到 `public/cv.pdf`，CV 页会自动出现下载按钮
- [ ] 自定义域名：见 README「部署」一节
- [ ] 首页 News 是否保留「网站上线」这一条

## 可选调整

- [ ] 是否在首页显示引用数 / h-index
- [ ] 是否增加 Blog / Notes 栏目
- [ ] 是否需要中英自动翻译以外的语言
