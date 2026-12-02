# 待补充 / 待确认

站点已经可以部署。以下是仍需你确认或补充的内容。

## 待确认

- [ ] **中文姓名**：目前是「陈浩」（据 Google Scholar 的 Hao Chen 推断）
- [ ] **公司英文名**：目前使用
      Shanghai Weipu Testing Co., Ltd. / Shanghai Personal Biotechnology Co., Ltd. /
      Shanghai Biotree Biotech Co., Ltd.，请确认是否为官方英文名
- [ ] **个人简介**：`src/data/cv/zh.md` 与 `en.md` 已按你提供的经历重写，请通读并补充具体工作内容（如分析的组学类型、项目方向）
- [ ] **英文简介**：请通读一遍
- [ ] **教育经历细节**：是否需要补充导师、硕士论文题目
- [ ] **论文列表**：目前 5 篇，来自 Google Scholar；请确认是否完整、作者顺序是否正确、是否需要补充在投/预印本

## 建议补充

- [ ] **照片**：目前是 `public/images/avatar.svg`（HC 字样的占位图），替换为 `public/images/photo.jpg` 后改 `src/data/site.ts` 的 `photo`
- [ ] 获奖与荣誉（`cv/*.md` frontmatter 的 `awards`）
- [ ] 学术服务 / 审稿经历（`cv/*.md` frontmatter 的 `service`）
- [ ] 技能清单（如 Python / R / 测序数据分析流程），可加到 CV
- [ ] ORCID（如有）
- [ ] 个人 CV 的 PDF：放到 `public/cv.pdf`，CV 页会自动出现下载按钮
- [ ] 自定义域名：见 README「部署」一节
- [ ] 首页 News 是否保留「网站上线」这一条

## 可选调整

- [ ] 是否在首页显示引用数 / h-index
- [ ] 是否增加 Blog / Notes 栏目
- [ ] 是否需要其他语言版本
