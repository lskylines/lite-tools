# CLAUDE.md — LiteTools 项目规范

## 1. 项目概览

- **项目名称**：LiteTools（个人效率小工具箱）
- **产品定位**：轻量、纯前端、打开即用的个人效率工具站，无需登录、不依赖后端、本地计算。
- **需求与方案源**：Google Drive `learn/LiteTools/lite-tools-mvp-plan.md`
- **核心原则**：MVP 先行，按 6 个章节顺序推进，每章独立可运行、独立验收，不跳章。

## 2. 技术栈约定

- **构建与框架**：Vite + Vue 3（`<script setup>`）+ TypeScript
- **样式方案**：UnoCSS（原子化 CSS）+ 原生 CSS 变量（亮/暗主题切换）
- **UI 组件方案**：待确认（默认推荐纯手写基础样式 + UnoCSS；备选 Naive UI）
- **路由与状态**：Vue Router + Pinia + `@vueuse/core`
- **工具依赖**：`qrcode`（第 4 章二维码生成）；新增依赖前须确认现有依赖或标准库无法覆盖
- **包管理器**：`pnpm`
- **持久化**：仅使用浏览器 `localStorage`（主题偏好、收藏列表）

## 3. 目录结构约定

项目初始化后按以下结构组织代码：

```text
src/
├── assets/          # 全局样式与 CSS 变量（theme.css）
├── layouts/         # 全局骨架（MainLayout.vue：侧边栏 + 顶栏 + 主容器）
├── components/      # 通用业务组件（ToolCard.vue、CopyableBox.vue）
├── composables/     # 复用逻辑钩子（useCopy.ts）
├── stores/          # Pinia 状态（tools.store.ts：收藏夹、搜索词）
├── router/          # 路由配置（第 6 章改为从 tools 清单自动生成）
└── tools/           # 工具按目录隔离
    ├── index.ts     # 统一注册清单（配置驱动核心）
    ├── types.ts     # Tool 元数据类型定义
    ├── <tool-1>/    # 工具 #1（含 *.service.ts 与页面组件）
    ├── <tool-2>/    # 工具 #2
    └── qr-code-generator/ # 工具 #3
```

## 4. 设计与交互红线

- **响应式布局**：
  - 桌面端（`>= 768px`）：左侧固定 `240px` 侧边栏 + 右侧主内容区（最大宽度 `1024px` 居中）。
  - 移动端（`< 768px`）：侧边栏隐藏，顶栏提供汉堡按钮以抽屉（Drawer）滑出；`375px` 宽度下不得出现横向滚动条。
- **主题 Design Tokens**（统一定义在 `src/assets/theme.css`）：
  - `--bg-page`：亮 `#f5f7fa` / 暗 `#121212`
  - `--bg-card`：亮 `#ffffff` / 暗 `#1e1e1e`
  - `--text-primary`：亮 `#1f2937` / 暗 `#f3f4f6`
  - `--text-muted`：亮 `#6b7280` / 暗 `#9ca3af`
  - `--border-color`：亮 `#e5e7eb` / 暗 `#2e2e2e`
  - `--accent`：亮 `#18a058` / 暗 `#63e2b7`
  - `--danger`：亮 `#d03050` / 暗 `#e88080`
- **4 种必做交互状态**：
  1. **正常态**：输入变化即实时输出结果。
  2. **空态**：搜索无结果或收藏夹为空时给出明确提示。
  3. **报错态**：非法输入时红框标出并展示可读错误原因，控制台无未捕获异常。
  4. **反馈态**：复制操作后提供短暂状态反馈（如 1.5 秒「已复制」或 Toast）。

## 5. 开发与工程规范

- **逻辑解耦**：工具的核心计算/转换逻辑必须抽离到独立 `*.service.ts` 纯函数中，避免与 `.vue` 视图强耦合。
- **按章推进**：严格按 `ROADMAP.md` 中第 1～6 章顺序实施，每章须跑通验收标准（DoD）后再进入下一章。
- **进度同步**：每次完成章节开发、修复或重要决策后，同步更新 `ROADMAP.md`；未验证的事项不得标记为已完成。
- **验证命令**（初始化项目后生效）：
  - 开发预览：`pnpm dev`
  - 构建与类型检查：`pnpm build`
- **Git 与忽略规则**：`.gitignore` 须排除 `node_modules/`、`dist/`、`.env*`、`.DS_Store`、编辑器及 AI 本地配置。
