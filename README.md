# LiteTools

轻量、纯前端、打开即用的个人效率小工具箱。

无需登录、不依赖后端，所有计算均在浏览器本地完成；偏好设置与收藏记录通过 `localStorage` 持久化。

## 项目状态

当前已完成 **第 1--5 章**（全局响应式骨架、亮/暗主题、全部 3 个 MVP 工具及通用组件重构均已落地），详细进度与验收标准见 [ROADMAP.md](./ROADMAP.md)。

## MVP 规划范围（V1.0）

以 **3 个典型工具 + 1 套配置驱动骨架** 跑通从产品、设计到前端工程化的完整闭环：

### 核心功能
- 首页响应式工具卡片网格（桌面端 3 列 / 移动端 1 列）
- 左侧常驻导航栏（桌面端 `240px` 固定，移动端 `< 768px` 抽屉式滑出）
- 亮 / 暗主题切换（基于 CSS 变量，刷新保持状态）
- 工具实时关键词搜索与收藏置顶
- 完整覆盖正常态、空态、报错态、复制反馈态 4 种交互体验

### 精选 3 个工具
1. **工具 #1（纯计算与表单联动）**：Token / 密码生成器（已上线）
2. **工具 #2（双向转换与边界校验）**：JSON 格式化与校验器（已上线）
3. **工具 #3（浏览器 API 与文件产出）**：二维码生成器（已上线，Canvas 实时绘制 + PNG 下载）

## 技术栈

- **构建与框架**：Vite + Vue 3（`<script setup>`）+ TypeScript
- **样式与主题**：UnoCSS + 原生 CSS 变量
- **路由与状态**：Vue Router + Pinia（第 6 章接入）
- **常用工具库**：`@vueuse/core`、`qrcode`
- **包管理器**：`npm`（兼容 `pnpm`）

## 开发路线（6 个里程碑）

| 章节 | 目标 | 状态 |
| :--- | :--- | :--- |
| 第 1 章 | 项目搭建与全局骨架（响应式布局、亮/暗换肤、假数据网格） | 已完成 |
| 第 2 章 | 工具 #1（Token / 密码生成器：表单联动与 `service.ts` 纯函数解耦） | 已完成 |
| 第 3 章 | 工具 #2（JSON 格式化与校验器：异常校验、报错态 UI、`useCopy` 剪贴板反馈） | 已完成 |
| 第 4 章 | 工具 #3（二维码生成器：Canvas 实时重绘与 PNG 本地下载） | 已完成 |
| 第 5 章 | 通用组件抽离重构（`<ToolCard>`、`<CopyableBox>`） | 已完成 |
| 第 6 章 | 配置驱动自动注册、Pinia 收藏与搜索、构建上线 | 待开始 |

## 目录结构

```text
src/
├── assets/          # 全局样式与主题 CSS 变量（theme.css）
├── layouts/         # 全局骨架（MainLayout.vue）
├── components/      # 通用组件（ToolCard.vue、CopyableBox.vue）
├── composables/     # 组合式函数（useCopy.ts）
├── stores/          # Pinia 状态（第 6 章：tools.store.ts）
├── router/          # 路由配置（第 6 章：由 tools 清单自动生成）
└── tools/           # 按目录隔离的独立工具
    ├── token-generator/    # 已上线：Token / 密码生成器
    ├── json-formatter/     # 已上线：JSON 格式化与校验器
    └── qr-code-generator/  # 已上线：二维码生成器
```

## 本地开发

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 类型检查与生产构建
npm run build

# 预览生产构建产物
npm run preview
```

## 相关文档

- [CLAUDE.md](./CLAUDE.md)：项目技术约定、设计系统与开发规范
- [ROADMAP.md](./ROADMAP.md)：项目实时进度、待确认项与章节验收标准
