# inbox

把要更新的文档放在这里，然后运行：

```bash
npm run import:docx
```

- 支持 `.docx`（pandoc 转换）和 `.md`
- `.doc` 会用 LibreOffice 先转成 `.docx`
- 转换结果在 `inbox/converted/`（已被 git 忽略）
- 原始文档会保留在 git 里，方便追溯版本

转换完成后，把内容整理进 `src/data/` 或 `src/data/cv/`，再提交。
