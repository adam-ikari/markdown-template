# Markdown 模板分享网站设计文档

## 项目概述

一个用于分享 Markdown 模板的网站，用户可以浏览、预览和下载各种 Markdown 模板（如待办事项、会议记录等）。

### 网站定位

在 AI 时代，Markdown 已成为文档格式的首选。它简洁、通用、易于版本控制，被广泛应用于技术文档、笔记、博客等场景。优质的 Markdown 模板可以帮助用户更高效地使用 Markdown，快速创建结构清晰的文档，提升工作效率。本网站致力于收集和分享各类实用的 Markdown 模板，让每个人都能轻松上手。

## 核心需求

- **用户角色**：仅浏览，无需登录
- **模板分类**：标签系统（灵活扩展）
- **模板数量**：支持大量模板（数百个），需要搜索和分页
- **模板功能**：预览渲染效果 + 下载文件
- **多语言**：界面多语言 + 模板内容多语言
- **技术栈**：Next.js App Router
- **存储方式**：本地 Markdown 文件
- **网站风格**：简约专业
- **部署平台**：Vercel

## 技术选型

| 功能 | 开源项目 | 说明 |
|------|----------|------|
| 框架 | Next.js 15 | React 全栈框架，App Router |
| 样式 | Tailwind CSS | 原子化 CSS 框架 |
| Markdown 渲染 | react-markdown + remark-gfm | 支持 GitHub 风格 Markdown |
| 代码高亮 | react-syntax-highlighter | 源码显示语法高亮 |
| 搜索 | FlexSearch | 高性能客户端全文搜索 |
| 多语言 | next-intl | Next.js 国际化方案 |
| 图标 | Lucide React | 轻量级图标库 |
| UI 组件 | shadcn/ui | 基于 Radix UI 的组件库 |

## 项目架构

```
markdown-template/
├── app/                    # Next.js App Router
│   ├── [lang]/             # 多语言路由
│   │   ├── page.tsx        # 首页（模板列表）
│   │   ├── template/[id]/  # 模板详情页
│   │   └── tags/[tag]/     # 标签筛选页
│   └── api/                # API 路由（可选）
├── content/                # 模板文件存储
│   └── templates/          # Markdown 模板文件
│       ├── todo-simple/
│       │   ├── en.md       # 英文版本
│       │   ├── zh.md       # 中文版本
│       │   ├── ja.md       # 日文版本
│       │   └── meta.json   # 模板元数据
│       └── ...
├── lib/                    # 核心逻辑
│   ├── templates.ts        # 模板解析
│   ├── search.ts           # 搜索功能
│   └── i18n.ts             # 多语言配置
├── components/             # UI 组件
│   ├── TemplateCard.tsx    # 模板卡片
│   ├── TemplatePreview.tsx # Markdown 预览
│   ├── SearchBar.tsx       # 搜索栏
│   ├── TagFilter.tsx       # 标签筛选
│   └── DownloadButton.tsx  # 下载按钮
└── messages/               # 多语言翻译文件
    ├── en.json
    ├── zh.json
    └── ...
```

## 模板元数据格式

**meta.json 示例：**
```json
{
  "id": "todo-simple",
  "name": {
    "en": "Simple Todo List",
    "zh": "简单待办清单",
    "ja": "シンプルなToDoリスト"
  },
  "description": {
    "en": "A clean and simple todo list template",
    "zh": "简洁的待办清单模板",
    "ja": "シンプルで使いやすいToDoリストテンプレート"
  },
  "tags": ["todo", "productivity", "simple"],
  "author": "admin",
  "createdAt": "2024-01-01"
}
```

**语言回退策略**：如果某语言版本不存在，回退到英文版本。

## 页面功能设计

### 首页 (`/[lang]/`)

- 搜索栏：支持按模板名称、描述、标签搜索
- 标签筛选：显示热门标签，点击可筛选
- 模板网格：卡片式展示
  - 模板名称（当前语言）
  - 描述（当前语言）
  - 标签
  - 预览按钮
- 分页：每页 12 个模板

### 模板详情页 (`/[lang]/template/[id]/`)

- 左侧：Markdown 源码显示（可复制）
- 右侧：渲染预览
- 下载按钮：下载当前语言版本的 `.md` 文件
- 语言切换：可切换查看其他语言版本
- 相关模板推荐（同标签）

### 标签页 (`/[lang]/tags/[tag]/`)

- 显示该标签下所有模板
- 复用首页的模板网格组件

## 核心组件设计

### TemplateCard 组件
```
┌─────────────────────────────┐
│  📋 简单待办清单             │
│  简洁的待办清单模板           │
│                             │
│  [todo] [productivity]      │
│                             │
│  [预览]  [下载]              │
└─────────────────────────────┘
```

### TemplatePreview 组件
```
┌─────────────────────────────────────────┐
│  [复制源码]  [下载]    语言: [中文 ▼]    │
├──────────────────┬──────────────────────┤
│                  │                      │
│   Markdown源码    │     渲染预览         │
│   (语法高亮)      │     (实时渲染)       │
│                  │                      │
└──────────────────┴──────────────────────┘
```

### SearchBar 组件
```
┌─────────────────────────────────────────┐
│  🔍 搜索模板...                          │
└─────────────────────────────────────────┘
```

### TagFilter 组件
```
热门标签: [全部] [todo] [会议] [笔记] [计划] ...
```

## 数据流设计

### 模板加载流程

```
构建时：
Markdown文件 + meta.json → 解析 → 生成静态JSON数据

运行时：
用户访问 → 加载静态JSON → FlexSearch索引 → 客户端搜索/过滤
```

### 状态管理

- 使用 React 状态（useState）管理搜索关键词、选中标签
- 使用 URL 参数同步搜索状态（支持分享链接）
- 无需引入 Redux 等状态管理库

### 多语言切换

- 使用 next-intl 管理界面语言
- 模板内容根据当前语言自动加载对应 `.md` 文件

## SEO 与性能优化

### SEO 优化

- 每个模板详情页生成静态元数据（title、description）
- 结构化数据（JSON-LD）标记模板信息
- 多语言 SEO：每个语言版本独立 URL

### 性能优化

- 静态生成所有页面，无需服务器渲染
- 图片使用 Next.js Image 组件自动优化
- FlexSearch 索引按需加载
- 分页减少首屏数据量

### 部署配置

- 平台：Vercel
- 自动部署，无需配置
- 边缘缓存，全球加速

## 实现方案

采用 **静态生成 + 客户端搜索** 方案：

- 构建时从本地 Markdown 文件生成静态页面
- 使用 FlexSearch 实现客户端全文搜索
- 标签过滤在客户端完成
- 模板更新需要重新构建部署

**优点**：部署简单，无需数据库，加载快，SEO 友好
