# ROADMAP.md — LiteTools 项目进度

> 本文档为项目唯一真实进度源；仅已实现并验证的事项可记入「已完成」。

## 当前阶段

**MVP V1.0（第 1--6 章）全部开发与验收完成**（`dist/` 已就绪，待按需部署上线或进入 V1.1+ 演进）

## 已完成

- [x] **2026-12-12 18:38** 第 6 章：配置驱动架构、搜索与收藏夹（安装 `vue-router` 与 `pinia`，建立 `src/tools/types.ts` 与 `src/tools/index.ts` 单一注册源、路由自动生成与按需懒加载、Pinia `tools.store.ts` 持久化收藏夹与实时关键词搜索，彻底移除 `App.vue` 与侧边栏硬编码）
- [x] **2026-12-10 22:56** 第 5 章：通用组件抽离与代码重构（封装 `ToolCard.vue` 与 `CopyableBox.vue`，在 `theme.css` 统一 `--text-on-accent` 按钮对比度变量，用通用组件重构首页与 3 个工具页，消除重复样式并补齐 Token / 二维码一键复制）
- [x] **2026-12-10 21:48** 第 4 章：工具 #3（`二维码生成器` -- 安装 `qrcode` 与 `@types/qrcode`，抽离 `qrCode.service.ts` 异步 Canvas 绘制与 PNG 下载服务，落地 `QrCodeGenerator.vue` 尺寸/前背景色/容错级别实时重绘与竞态保护，并接入首页）
- [x] **2026-12-10 20:30** 第 3 章：工具 #2（`JSON 格式化与校验器` -- 抽离 `useCopy.ts` 异步剪贴板与 1.5 秒反馈钩子、`jsonFormatter.service.ts` 异常安全解析与格式化服务、`JsonFormatter.vue` 双栏实时校验/报错态 UI，并接入首页）
- [x] **2026-12-09 23:15** 第 2 章：工具 #1（`Token / 密码生成器` -- 抽离 `tokenGenerator.service.ts` 纯函数，落地 `TokenGenerator.vue` 滑块/开关实时联动、强度评估、空态提示与一键重新生成，并接入首页）
- [x] **2026-12-09 21:40** 第 1 章：项目搭建与全局骨架（Vite + Vue 3 + TypeScript + UnoCSS、7 个主题 CSS 变量与 `localStorage` 持久化、`MainLayout.vue` 桌面端双栏/移动端抽屉、3 条假数据响应式卡片网格）
- [x] **2026-12-09 21:30** 完善 `README.md`，建立 `CLAUDE.md` 与 `ROADMAP.md`
- [x] 初始化 Git 仓库与基础 `README.md`

## 进行中

- 无

## 待确认

- 无（MVP 3 个工具均已按主线选型落地或排期）

## 待办（MVP V1.0）

- [ ] **可选上线发布**：将 `dist/` 部署到 Cloudflare Pages / Vercel / GitHub Pages（待主人指定平台后操作）

## 后续规划（V1.1+，本期 Out of Scope）

- **V1.1**：全局快捷键搜索（`Cmd/Ctrl + K`）、最近使用记录
- **V1.2**：自用工具扩展（Markdown 公众号排版预览、Prompt 模板变量填充器等）
- **V1.3**：`service.ts` 补齐 Vitest 单元测试、工具生成脚手架

## 阻塞

- 无

## 最近验证

- **2026-12-12 18:38**：第 6 章与 MVP V1.0 闭环验收通过。`npm run build`（`vue-tsc -b && vite build`）207ms 零错误通过，3 个工具路由均自动拆分为独立懒加载 chunk；Playwright 实测初始收藏空态、卡片星标收藏不冒泡跳转、刷新后收藏持久化、中英文关键词实时搜索与空态重置、侧边栏跳转与 `/qr-code-generator` URL 直达、动态 `document.title`、工具页取消收藏，桌面/移动端零横向溢出与零控制台报错，完成 4 张截图视觉核对。
- **2026-12-10 22:56**：第 5 章重构验收通过。`npm run build`（`vue-tsc -b && vite build`）179ms 零错误通过，打包 CSS 体积由 `20.36 kB` 降至 `18.82 kB`；Playwright 全量回归验收首页 `<ToolCard>`、3 个工具页 `<CopyableBox>` 一键复制反馈、Token 重生成、JSON 报错态、二维码 PNG 下载及移动端零横向溢出，4 张暗黑渲染截图视觉核对通过（确认 `--text-on-accent` 按钮对比度一致）。
- **2026-12-10 21:48**：第 4 章验收通过。`npm run build`（`vue-tsc -b && vite build`）182ms 零错误通过；Playwright 实测 240px 初始 Canvas 绘制、修改前景色与容错级别触发异步重绘、点击「下载 PNG」真实下载合法 PNG 文件（4227 字节，与预览一致）、空输入提示与 5000 字符超容错报错均稳定且控制台零报错，桌面/移动端零横向溢出，完成 3 张页面截图与下载 PNG 视觉核对。
- **2026-12-10 20:30**：第 3 章验收通过。`npm run build`（`vue-tsc -b && vite build`）172ms 零错误通过；Playwright 实测 2 空格美化（13 行）/ 压缩单行（1 行）、点击复制 1.5 秒「已复制 ✓」自动复位、空串提示、500 条超长 JSON 正常解析、残缺 JSON 红框报错且控制台零未捕获异常，桌面/移动端无横向溢出，完成 3 张渲染截图视觉核对。
- **2026-12-09 23:15**：第 2 章验收通过。`npm run build`（`vue-tsc -b && vite build`）零错误通过；Playwright 实测默认 32 位生成、滑块切 64 位实时联动、点击「重新生成」变更输出、4 个字符集全关时展示空态并禁用按钮，桌面/移动端零横向溢出、零控制台报错；视觉自检发现并修复暗黑模式主按钮文字对比度问题。
- **2026-12-09 21:40**：第 1 章验收通过。`npm run build`（`vue-tsc -b && vite build`）零错误通过；Playwright 实测 `1440px` 亮/暗桌面端与 `375px` 移动端及抽屉展开均无横向滚动条、无控制台报错，亮/暗主题切换刷新后持久化生效，并完成 4 张渲染截图视觉核对。说明：本机未全局安装 `pnpm`，当前使用 `npm` 安装项目内依赖并构建。
- **2026-12-09**：新增 `CLAUDE.md` 与 `ROADMAP.md`；当前仓库尚无前端工程代码，待第 1 章初始化后开始执行构建与页面验证。
