# xiaotian's Blog

基于 Next.js 的静态博客，部署在 GitHub Pages。

## 命令

| Command | Action |
| :-- | :-- |
| `pnpm install` | 安装依赖 |
| `pnpm dev` | 启动开发服务器，默认 `http://localhost:3000` |
| `pnpm build` | 构建静态站点到 `./out/` |
| `pnpm preview` | 预览静态构建结果 |

## 内容

文章放在 `src/content/blog/`，使用 YAML frontmatter：

```yaml
---
title: "文章标题"
date: 2026-03-29T12:00:00+08:00
draft: false
---
```

`draft: true` 的文章不会出现在站点中。文章 URL 使用文件名，例如 `hooks.md` 对应 `/posts/hooks/`。
