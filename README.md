# typescript-react-antd-git-diff-view-comment-demo

## 简介

最小化演示 `@git-diff-view/react` 的 comment 能力：在 diff 行上添加 comment，并把已保存 comment 挂到对应行下方。

## 快速开始

### 环境要求

- Node.js 18+
- pnpm

### 运行

```bash
cd typescript-react-antd-git-diff-view-demo
pnpm install
pnpm dev
```

浏览器会自动打开 demo 页面。

## 核心实现

1. `sampleSource.ts` 提供旧版/新版源码字符串
2. `buildDiffFile.ts` 用 `generateDiffFile` 生成可渲染 diff
3. `App.tsx` 固定 unified 视图，只保留 comment 添加与展示
4. `ReviewWidgetLine.tsx` 负责输入 comment
5. `SavedReviewExtendLine.tsx` 负责渲染已保存 comment

## 参考

- npm: https://www.npmjs.com/package/@git-diff-view/react
- 在线 demo: https://mrwangjusttodo.github.io/git-diff-view
