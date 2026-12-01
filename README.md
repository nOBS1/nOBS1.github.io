# 叶间手记

[访问博客](https://nobs1.github.io/)

这是一个直接由 GitHub Pages 托管的静态博客。发布源为 `main` 分支的根目录。推送到该分支后，GitHub Pages 会更新站点。

## 写一篇文章

1. 复制 `posts/` 下的一篇 HTML，换成新的英文文件名，修改标题、摘要、正文和日期。
2. 把配图放进 `assets/`，在文章里更新图片地址、替代文字和来源链接。
3. 在 `archive.html` 中复制一个 `article.archive-row` 条目，更新文章链接、标题、摘要、日期和主题。分类筛选读取条目的 `data-topic` 属性。如果新增分类，也在筛选栏添加同名按钮。
4. 如要在首页推荐，在 `index.html` 中更新刊首或最近手记的条目。
5. 提交改动并推送到 `main`。

双击 `index.html` 即可在本机阅读。全站共用的样式在 `assets/site.css`，简介在 `about.html`。
