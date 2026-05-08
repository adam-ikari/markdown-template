# Markdown 模板分享网站实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个 Markdown 模板分享网站，支持浏览、预览、下载模板，多语言支持。

**Architecture:** Next.js 15 App Router + 静态生成 + 客户端搜索。模板存储在本地 Markdown 文件中，构建时解析为静态 JSON，运行时使用 FlexSearch 实现客户端搜索。

**Tech Stack:** Next.js 15, Tailwind CSS, react-markdown, FlexSearch, next-intl, shadcn/ui, Lucide React

---

## Task 1: 项目初始化

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `app/globals.css`
- Create: `app/layout.tsx`

- [ ] **Step 1: 创建 Next.js 项目**

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --turbopack --yes
```

- [ ] **Step 2: 安装依赖**

```bash
npm install react-markdown remark-gfm react-syntax-highlighter flexsearch next-intl lucide-react
npm install -D @types/react-syntax-highlighter @types/flexsearch
```

- [ ] **Step 3: 初始化 shadcn/ui**

```bash
npx shadcn@latest init -y
```

- [ ] **Step 4: 安装 shadcn 组件**

```bash
npx shadcn@latest add button card input badge tabs -y
```

- [ ] **Step 5: 验证项目运行**

```bash
npm run dev
```

访问 http://localhost:3000 确认页面正常显示。

- [ ] **Step 6: 提交初始化**

```bash
git add .
git commit -m "chore: initialize Next.js project with dependencies"
```

---

## Task 2: 多语言配置

**Files:**
- Create: `messages/en.json`
- Create: `messages/zh.json`
- Create: `messages/ja.json`
- Create: `lib/i18n.ts`
- Create: `middleware.ts`
- Modify: `next.config.ts`

- [ ] **Step 1: 创建英文翻译文件**

```json
{
  "site": {
    "title": "Markdown Templates",
    "description": "A collection of Markdown templates for better documentation"
  },
  "nav": {
    "home": "Home",
    "tags": "Tags"
  },
  "search": {
    "placeholder": "Search templates...",
    "noResults": "No templates found"
  },
  "template": {
    "preview": "Preview",
    "download": "Download",
    "copyCode": "Copy Code",
    "copied": "Copied!",
    "sourceCode": "Source Code",
    "renderedPreview": "Rendered Preview",
    "relatedTemplates": "Related Templates",
    "language": "Language"
  },
  "tags": {
    "all": "All",
    "popular": "Popular Tags"
  },
  "pagination": {
    "previous": "Previous",
    "next": "Next",
    "page": "Page {current} of {total}"
  },
  "footer": {
    "about": "In the AI era, Markdown has become the preferred format for documentation. Quality Markdown templates help you work more efficiently.",
    "copyright": "© 2026 Markdown Templates. All rights reserved."
  }
}
```

- [ ] **Step 2: 创建中文翻译文件**

```json
{
  "site": {
    "title": "Markdown 模板库",
    "description": "精选 Markdown 模板集合，助力高效文档编写"
  },
  "nav": {
    "home": "首页",
    "tags": "标签"
  },
  "search": {
    "placeholder": "搜索模板...",
    "noResults": "未找到相关模板"
  },
  "template": {
    "preview": "预览",
    "download": "下载",
    "copyCode": "复制代码",
    "copied": "已复制！",
    "sourceCode": "源码",
    "renderedPreview": "渲染预览",
    "relatedTemplates": "相关模板",
    "language": "语言"
  },
  "tags": {
    "all": "全部",
    "popular": "热门标签"
  },
  "pagination": {
    "previous": "上一页",
    "next": "下一页",
    "page": "第 {current} 页，共 {total} 页"
  },
  "footer": {
    "about": "在 AI 时代，Markdown 已成为文档格式的首选。优质的 Markdown 模板可以帮助用户更高效地使用 Markdown，快速创建结构清晰的文档。",
    "copyright": "© 2026 Markdown 模板库. 保留所有权利."
  }
}
```

- [ ] **Step 3: 创建日文翻译文件**

```json
{
  "site": {
    "title": "Markdownテンプレート",
    "description": "効率的なドキュメント作成のためのMarkdownテンプレート集"
  },
  "nav": {
    "home": "ホーム",
    "tags": "タグ"
  },
  "search": {
    "placeholder": "テンプレートを検索...",
    "noResults": "テンプレートが見つかりません"
  },
  "template": {
    "preview": "プレビュー",
    "download": "ダウンロード",
    "copyCode": "コードをコピー",
    "copied": "コピーしました！",
    "sourceCode": "ソースコード",
    "renderedPreview": "プレビュー",
    "relatedTemplates": "関連テンプレート",
    "language": "言語"
  },
  "tags": {
    "all": "すべて",
    "popular": "人気のタグ"
  },
  "pagination": {
    "previous": "前へ",
    "next": "次へ",
    "page": "{current}ページ / {total}ページ"
  },
  "footer": {
    "about": "AI時代において、Markdownはドキュメント形式の首选となっています。高品質なMarkdownテンプレートは、より効率的にMarkdownを使用するのに役立ちます。",
    "copyright": "© 2026 Markdownテンプレート. All rights reserved."
  }
}
```

- [ ] **Step 4: 创建 i18n 配置**

```typescript
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
```

- [ ] **Step 5: 创建路由配置**

```typescript
import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'zh', 'ja'],
  defaultLocale: 'en'
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
```

- [ ] **Step 6: 创建中间件**

```typescript
import createMiddleware from 'next-intl/middleware';
import { routing } from './routing';

export default createMiddleware(routing);

export const config = {
  matcher: ['/', '/(zh|en|ja)/:path*']
};
```

- [ ] **Step 7: 更新 next.config.ts**

```typescript
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./lib/i18n.ts');

const nextConfig: NextConfig = {
  /* config options here */
};

export default withNextIntl(nextConfig);
```

- [ ] **Step 8: 提交多语言配置**

```bash
git add .
git commit -m "feat: add i18n configuration with en/zh/ja support"
```

---

## Task 3: 模板数据结构与示例模板

**Files:**
- Create: `content/templates/todo-simple/meta.json`
- Create: `content/templates/todo-simple/en.md`
- Create: `content/templates/todo-simple/zh.md`
- Create: `content/templates/todo-simple/ja.md`
- Create: `content/templates/meeting-notes/meta.json`
- Create: `content/templates/meeting-notes/en.md`
- Create: `content/templates/meeting-notes/zh.md`
- Create: `content/templates/meeting-notes/ja.md`
- Create: `content/templates/project-plan/meta.json`
- Create: `content/templates/project-plan/en.md`
- Create: `content/templates/project-plan/zh.md`
- Create: `content/templates/project-plan/ja.md`

- [ ] **Step 1: 创建待办清单模板元数据**

```json
{
  "id": "todo-simple",
  "name": {
    "en": "Simple Todo List",
    "zh": "简单待办清单",
    "ja": "シンプルなToDoリスト"
  },
  "description": {
    "en": "A clean and simple todo list template for daily task management",
    "zh": "简洁的待办清单模板，适合日常任务管理",
    "ja": "シンプルで使いやすいToDoリストテンプレート"
  },
  "tags": ["todo", "productivity", "simple"],
  "author": "admin",
  "createdAt": "2024-01-01"
}
```

- [ ] **Step 2: 创建待办清单英文模板**

```markdown
# 📋 Todo List

## Today's Tasks

- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

## In Progress

- [ ] Current task

## Completed

- [x] Finished task

## Notes

Add any notes here...
```

- [ ] **Step 3: 创建待办清单中文模板**

```markdown
# 📋 待办清单

## 今日任务

- [ ] 任务 1
- [ ] 任务 2
- [ ] 任务 3

## 进行中

- [ ] 当前任务

## 已完成

- [x] 已完成的任务

## 备注

在此添加备注...
```

- [ ] **Step 4: 创建待办清单日文模板**

```markdown
# 📋 ToDoリスト

## 今日のタスク

- [ ] タスク 1
- [ ] タスク 2
- [ ] タスク 3

## 進行中

- [ ] 現在のタスク

## 完了

- [x] 完了したタスク

## メモ

メモを追加...
```

- [ ] **Step 5: 创建会议记录模板元数据**

```json
{
  "id": "meeting-notes",
  "name": {
    "en": "Meeting Notes",
    "zh": "会议记录",
    "ja": "会議メモ"
  },
  "description": {
    "en": "A structured meeting notes template with agenda and action items",
    "zh": "结构化的会议记录模板，包含议程和行动项",
    "ja": "アジェンダとアクションアイテムを含む会議メモテンプレート"
  },
  "tags": ["meeting", "notes", "business"],
  "author": "admin",
  "createdAt": "2024-01-15"
}
```

- [ ] **Step 6: 创建会议记录英文模板**

```markdown
# 📝 Meeting Notes

**Date:** YYYY-MM-DD
**Time:** HH:MM - HH:MM
**Location:** / **Online Meeting**
**Attendees:** Name 1, Name 2, Name 3

---

## Agenda

1. Topic 1
2. Topic 2
3. Topic 3

---

## Discussion

### Topic 1

- Key points
- Decisions made

### Topic 2

- Key points
- Decisions made

---

## Action Items

| Task | Owner | Due Date | Status |
|------|-------|----------|--------|
| Task 1 | Name | YYYY-MM-DD | Pending |
| Task 2 | Name | YYYY-MM-DD | Pending |

---

## Next Meeting

**Date:** YYYY-MM-DD
**Agenda:** TBD
```

- [ ] **Step 7: 创建会议记录中文模板**

```markdown
# 📝 会议记录

**日期：** YYYY-MM-DD
**时间：** HH:MM - HH:MM
**地点：** / **线上会议**
**参会人员：** 姓名1, 姓名2, 姓名3

---

## 会议议程

1. 议题 1
2. 议题 2
3. 议题 3

---

## 讨论内容

### 议题 1

- 关键要点
- 决议事项

### 议题 2

- 关键要点
- 决议事项

---

## 待办事项

| 任务 | 负责人 | 截止日期 | 状态 |
|------|--------|----------|------|
| 任务 1 | 姓名 | YYYY-MM-DD | 待处理 |
| 任务 2 | 姓名 | YYYY-MM-DD | 待处理 |

---

## 下次会议

**日期：** YYYY-MM-DD
**议程：** 待定
```

- [ ] **Step 8: 创建会议记录日文模板**

```markdown
# 📝 会議メモ

**日付：** YYYY-MM-DD
**時間：** HH:MM - HH:MM
**場所：** / **オンライン会議**
**参加者：** 名前1, 名前2, 名前3

---

## アジェンダ

1. トピック 1
2. トピック 2
3. トピック 3

---

## 議事内容

### トピック 1

- 重要ポイント
- 決定事項

### トピック 2

- 重要ポイント
- 決定事項

---

## アクションアイテム

| タスク | 担当者 | 期限 | ステータス |
|--------|--------|------|------------|
| タスク 1 | 名前 | YYYY-MM-DD | 未着手 |
| タスク 2 | 名前 | YYYY-MM-DD | 未着手 |

---

## 次回会議

**日付：** YYYY-MM-DD
**アジェンダ：** TBD
```

- [ ] **Step 9: 创建项目计划模板元数据**

```json
{
  "id": "project-plan",
  "name": {
    "en": "Project Plan",
    "zh": "项目计划",
    "ja": "プロジェクト計画"
  },
  "description": {
    "en": "A comprehensive project plan template with milestones and timeline",
    "zh": "完整的项目计划模板，包含里程碑和时间线",
    "ja": "マイルストーンとタイムラインを含むプロジェクト計画テンプレート"
  },
  "tags": ["project", "planning", "business"],
  "author": "admin",
  "createdAt": "2024-02-01"
}
```

- [ ] **Step 10: 创建项目计划英文模板**

```markdown
# 📊 Project Plan

## Project Overview

**Project Name:**
**Start Date:**
**End Date:**
**Project Manager:**

---

## Objectives

1. Objective 1
2. Objective 2
3. Objective 3

---

## Milestones

| Milestone | Description | Due Date | Status |
|-----------|-------------|----------|--------|
| M1 | Description | YYYY-MM-DD | Not Started |
| M2 | Description | YYYY-MM-DD | Not Started |
| M3 | Description | YYYY-MM-DD | Not Started |

---

## Timeline

### Phase 1: Planning (Week 1-2)

- [ ] Task 1
- [ ] Task 2

### Phase 2: Development (Week 3-6)

- [ ] Task 1
- [ ] Task 2

### Phase 3: Testing (Week 7-8)

- [ ] Task 1
- [ ] Task 2

### Phase 4: Launch (Week 9)

- [ ] Task 1
- [ ] Task 2

---

## Resources

| Resource | Role | Availability |
|----------|------|--------------|
| Name 1 | Role | 100% |
| Name 2 | Role | 50% |

---

## Risks

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Risk 1 | High | Medium | Mitigation plan |
| Risk 2 | Medium | Low | Mitigation plan |

---

## Notes

Additional notes...
```

- [ ] **Step 11: 创建项目计划中文模板**

```markdown
# 📊 项目计划

## 项目概述

**项目名称：**
**开始日期：**
**结束日期：**
**项目经理：**

---

## 项目目标

1. 目标 1
2. 目标 2
3. 目标 3

---

## 里程碑

| 里程碑 | 描述 | 截止日期 | 状态 |
|--------|------|----------|------|
| M1 | 描述 | YYYY-MM-DD | 未开始 |
| M2 | 描述 | YYYY-MM-DD | 未开始 |
| M3 | 描述 | YYYY-MM-DD | 未开始 |

---

## 时间线

### 阶段 1：规划（第 1-2 周）

- [ ] 任务 1
- [ ] 任务 2

### 阶段 2：开发（第 3-6 周）

- [ ] 任务 1
- [ ] 任务 2

### 阶段 3：测试（第 7-8 周）

- [ ] 任务 1
- [ ] 任务 2

### 阶段 4：上线（第 9 周）

- [ ] 任务 1
- [ ] 任务 2

---

## 资源

| 资源 | 角色 | 可用时间 |
|------|------|----------|
| 姓名 1 | 角色 | 100% |
| 姓名 2 | 角色 | 50% |

---

## 风险

| 风险 | 影响 | 概率 | 缓解措施 |
|------|------|------|----------|
| 风险 1 | 高 | 中 | 缓解计划 |
| 风险 2 | 中 | 低 | 缓解计划 |

---

## 备注

其他备注...
```

- [ ] **Step 12: 创建项目计划日文模板**

```markdown
# 📊 プロジェクト計画

## プロジェクト概要

**プロジェクト名：**
**開始日：**
**終了日：**
**プロジェクトマネージャー：**

---

## 目標

1. 目標 1
2. 目標 2
3. 目標 3

---

## マイルストーン

| マイルストーン | 説明 | 期限 | ステータス |
|----------------|------|------|------------|
| M1 | 説明 | YYYY-MM-DD | 未着手 |
| M2 | 説明 | YYYY-MM-DD | 未着手 |
| M3 | 説明 | YYYY-MM-DD | 未着手 |

---

## タイムライン

### フェーズ 1：計画（第 1-2 週）

- [ ] タスク 1
- [ ] タスク 2

### フェーズ 2：開発（第 3-6 週）

- [ ] タスク 1
- [ ] タスク 2

### フェーズ 3：テスト（第 7-8 週）

- [ ] タスク 1
- [ ] タスク 2

### フェーズ 4：ローンチ（第 9 週）

- [ ] タスク 1
- [ ] タスク 2

---

## リソース

| リソース | 役割 | 可用性 |
|----------|------|--------|
| 名前 1 | 役割 | 100% |
| 名前 2 | 役割 | 50% |

---

## リスク

| リスク | 影響 | 確率 | 軽減策 |
|--------|------|------|--------|
| リスク 1 | 高 | 中 | 軽減計画 |
| リスク 2 | 中 | 低 | 軽減計画 |

---

## メモ

その他のメモ...
```

- [ ] **Step 13: 提交模板文件**

```bash
git add .
git commit -m "feat: add sample templates (todo, meeting, project-plan)"
```

---

## Task 4: 模板解析库

**Files:**
- Create: `lib/templates.ts`
- Create: `types/template.ts`

- [ ] **Step 1: 创建类型定义**

```typescript
export type SupportedLocale = 'en' | 'zh' | 'ja';

export interface TemplateMeta {
  id: string;
  name: Record<SupportedLocale, string>;
  description: Record<SupportedLocale, string>;
  tags: string[];
  author: string;
  createdAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  tags: string[];
  author: string;
  createdAt: string;
  content: Record<SupportedLocale, string>;
  availableLocales: SupportedLocale[];
}

export interface TemplateSummary {
  id: string;
  name: string;
  description: string;
  tags: string[];
  availableLocales: SupportedLocale[];
}
```

- [ ] **Step 2: 创建模板解析函数**

```typescript
import fs from 'fs';
import path from 'path';
import { Template, TemplateMeta, TemplateSummary, SupportedLocale } from '@/types/template';

const templatesDir = path.join(process.cwd(), 'content/templates');
const SUPPORTED_LOCALES: SupportedLocale[] = ['en', 'zh', 'ja'];
const DEFAULT_LOCALE: SupportedLocale = 'en';

export function getTemplateIds(): string[] {
  if (!fs.existsSync(templatesDir)) {
    return [];
  }
  return fs.readdirSync(templatesDir).filter(name => {
    const templatePath = path.join(templatesDir, name);
    return fs.statSync(templatePath).isDirectory();
  });
}

export function getTemplateMeta(id: string): TemplateMeta | null {
  const metaPath = path.join(templatesDir, id, 'meta.json');
  if (!fs.existsSync(metaPath)) {
    return null;
  }
  const content = fs.readFileSync(metaPath, 'utf-8');
  return JSON.parse(content) as TemplateMeta;
}

export function getTemplateContent(id: string, locale: SupportedLocale): string | null {
  const contentPath = path.join(templatesDir, id, `${locale}.md`);
  if (!fs.existsSync(contentPath)) {
    // Fallback to default locale
    const defaultPath = path.join(templatesDir, id, `${DEFAULT_LOCALE}.md`);
    if (!fs.existsSync(defaultPath)) {
      return null;
    }
    return fs.readFileSync(defaultPath, 'utf-8');
  }
  return fs.readFileSync(contentPath, 'utf-8');
}

export function getAvailableLocales(id: string): SupportedLocale[] {
  const locales: SupportedLocale[] = [];
  for (const locale of SUPPORTED_LOCALES) {
    const contentPath = path.join(templatesDir, id, `${locale}.md`);
    if (fs.existsSync(contentPath)) {
      locales.push(locale);
    }
  }
  return locales;
}

export function getTemplate(id: string, locale: SupportedLocale = DEFAULT_LOCALE): Template | null {
  const meta = getTemplateMeta(id);
  if (!meta) return null;

  const content: Record<SupportedLocale, string> = {} as Record<SupportedLocale, string>;
  const availableLocales = getAvailableLocales(id);

  for (const loc of availableLocales) {
    const templateContent = getTemplateContent(id, loc);
    if (templateContent) {
      content[loc] = templateContent;
    }
  }

  return {
    id: meta.id,
    name: meta.name[locale] || meta.name[DEFAULT_LOCALE],
    description: meta.description[locale] || meta.description[DEFAULT_LOCALE],
    tags: meta.tags,
    author: meta.author,
    createdAt: meta.createdAt,
    content,
    availableLocales
  };
}

export function getAllTemplates(locale: SupportedLocale = DEFAULT_LOCALE): TemplateSummary[] {
  const ids = getTemplateIds();
  return ids
    .map(id => {
      const meta = getTemplateMeta(id);
      if (!meta) return null;
      const availableLocales = getAvailableLocales(id);
      return {
        id: meta.id,
        name: meta.name[locale] || meta.name[DEFAULT_LOCALE],
        description: meta.description[locale] || meta.description[DEFAULT_LOCALE],
        tags: meta.tags,
        availableLocales
      };
    })
    .filter((t): t is TemplateSummary => t !== null);
}

export function getAllTags(): string[] {
  const ids = getTemplateIds();
  const tagSet = new Set<string>();
  ids.forEach(id => {
    const meta = getTemplateMeta(id);
    if (meta) {
      meta.tags.forEach(tag => tagSet.add(tag));
    }
  });
  return Array.from(tagSet).sort();
}

export function getTemplatesByTag(tag: string, locale: SupportedLocale = DEFAULT_LOCALE): TemplateSummary[] {
  const allTemplates = getAllTemplates(locale);
  return allTemplates.filter(t => t.tags.includes(tag));
}
```

- [ ] **Step 3: 提交模板解析库**

```bash
git add .
git commit -m "feat: add template parsing library"
```

---

## Task 5: 搜索功能

**Files:**
- Create: `lib/search.ts`

- [ ] **Step 1: 创建搜索功能**

```typescript
import FlexSearch from 'flexsearch';
import { TemplateSummary, SupportedLocale } from '@/types/template';
import { getAllTemplates } from './templates';

let searchIndex: FlexSearch.Index | null = null;
let templateMap: Map<number, TemplateSummary> = new Map();

export function buildSearchIndex(locale: SupportedLocale): void {
  const templates = getAllTemplates(locale);
  searchIndex = new FlexSearch.Index({
    tokenize: 'forward',
    cache: 100
  });

  templateMap.clear();

  templates.forEach((template, index) => {
    const searchText = `${template.name} ${template.description} ${template.tags.join(' ')}`;
    searchIndex!.add(index, searchText);
    templateMap.set(index, template);
  });
}

export function searchTemplates(query: string, locale: SupportedLocale): TemplateSummary[] {
  if (!searchIndex) {
    buildSearchIndex(locale);
  }

  if (!query.trim()) {
    return Array.from(templateMap.values());
  }

  const results = searchIndex!.search(query, { limit: 100 }) as number[];
  return results.map(index => templateMap.get(index)).filter((t): t is TemplateSummary => t !== undefined);
}

export function getSearchIndex(locale: SupportedLocale): { index: FlexSearch.Index; map: Map<number, TemplateSummary> } {
  if (!searchIndex) {
    buildSearchIndex(locale);
  }
  return { index: searchIndex!, map: templateMap };
}
```

- [ ] **Step 2: 提交搜索功能**

```bash
git add .
git commit -m "feat: add FlexSearch-based search functionality"
```

---

## Task 6: 基础布局组件

**Files:**
- Create: `components/Header.tsx`
- Create: `components/Footer.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: 创建 Header 组件**

```tsx
import { Link, usePathname, useRouter } from '@/routing';
import { useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import { useState } from 'react';

const locales = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' }
] as const;

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const [showLangMenu, setShowLangMenu] = useState(false);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            {t('site.title')}
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-gray-900 ${
                pathname === '/' ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {t('nav.home')}
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Language</span>
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-md shadow-lg">
                  {locales.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => {
                        router.replace(pathname, { locale: locale.code });
                        setShowLangMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {locale.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: 创建 Footer 组件**

```tsx
import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t bg-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm text-gray-600 mb-4">
          {t('about')}
        </p>
        <p className="text-xs text-gray-400">
          {t('copyright')}
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: 更新全局样式**

```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* Markdown preview styles */
.markdown-preview h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.markdown-preview h2 {
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.markdown-preview h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.markdown-preview p {
  margin-bottom: 1rem;
}

.markdown-preview ul, .markdown-preview ol {
  margin-bottom: 1rem;
  padding-left: 1.5rem;
}

.markdown-preview ul {
  list-style-type: disc;
}

.markdown-preview ol {
  list-style-type: decimal;
}

.markdown-preview li {
  margin-bottom: 0.25rem;
}

.markdown-preview table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;
}

.markdown-preview th, .markdown-preview td {
  border: 1px solid #e5e7eb;
  padding: 0.5rem 0.75rem;
  text-align: left;
}

.markdown-preview th {
  background-color: #f9fafb;
  font-weight: 600;
}

.markdown-preview code {
  background-color: #f3f4f6;
  padding: 0.125rem 0.25rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
}

.markdown-preview pre {
  background-color: #1f2937;
  color: #f9fafb;
  padding: 1rem;
  border-radius: 0.5rem;
  overflow-x: auto;
  margin-bottom: 1rem;
}

.markdown-preview pre code {
  background-color: transparent;
  padding: 0;
}

.markdown-preview blockquote {
  border-left: 4px solid #e5e7eb;
  padding-left: 1rem;
  margin: 1rem 0;
  color: #6b7280;
}

.markdown-preview hr {
  border: none;
  border-top: 1px solid #e5e7eb;
  margin: 1.5rem 0;
}

.markdown-preview input[type="checkbox"] {
  margin-right: 0.5rem;
}
```

- [ ] **Step 4: 提交布局组件**

```bash
git add .
git commit -m "feat: add Header and Footer components"
```

---

## Task 7: 根布局和多语言路由

**Files:**
- Create: `app/[lang]/layout.tsx`
- Create: `app/[lang]/page.tsx`
- Delete: `app/layout.tsx`
- Delete: `app/page.tsx`

- [ ] **Step 1: 创建多语言布局**

```tsx
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/routing';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import '@/app/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ lang: locale }));
}

export default async function LangLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  setRequestLocale(lang);

  const messages = await getMessages();

  return (
    <html lang={lang}>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: 创建临时首页**

```tsx
import { setRequestLocale } from 'next-intl/server';

export default async function HomePage({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  setRequestLocale(lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Markdown Templates
      </h1>
      <p className="text-gray-600">
        Loading templates...
      </p>
    </div>
  );
}
```

- [ ] **Step 3: 删除旧的布局文件**

```bash
rm -f app/layout.tsx app/page.tsx
```

- [ ] **Step 4: 验证项目运行**

```bash
npm run dev
```

访问 http://localhost:3000 确认多语言路由正常工作。

- [ ] **Step 5: 提交多语言布局**

```bash
git add .
git commit -m "feat: add multilingual routing layout"
```

---

## Task 8: 模板卡片组件

**Files:**
- Create: `components/TemplateCard.tsx`

- [ ] **Step 1: 创建模板卡片组件**

```tsx
'use client';

import { Link } from '@/routing';
import { useTranslations } from 'next-intl';
import { TemplateSummary } from '@/types/template';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';

interface TemplateCardProps {
  template: TemplateSummary;
  locale: string;
}

export default function TemplateCard({ template, locale }: TemplateCardProps) {
  const t = useTranslations('template');

  return (
    <div className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-3">
        <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">
            {template.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 mt-1">
            {template.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {template.tags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${tag}`}
            className="inline-block"
          >
            <Badge variant="secondary" className="text-xs">
              {tag}
            </Badge>
          </Link>
        ))}
      </div>

      <div className="flex gap-2">
        <Link href={`/template/${template.id}`} className="flex-1">
          <Button variant="outline" className="w-full">
            {t('preview')}
          </Button>
        </Link>
        <Link href={`/template/${template.id}?action=download`} className="flex-1">
          <Button className="w-full">
            <Download className="w-4 h-4 mr-1" />
            {t('download')}
          </Button>
        </Link>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 提交模板卡片组件**

```bash
git add .
git commit -m "feat: add TemplateCard component"
```

---

## Task 9: 搜索栏和标签筛选组件

**Files:**
- Create: `components/SearchBar.tsx`
- Create: `components/TagFilter.tsx`

- [ ] **Step 1: 创建搜索栏组件**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from '@/routing';

interface SearchBarProps {
  initialValue?: string;
  onSearch?: (query: string) => void;
}

export default function SearchBar({ initialValue = '', onSearch }: SearchBarProps) {
  const t = useTranslations('search');
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(initialValue);

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else {
      const params = new URLSearchParams();
      if (query) {
        params.set('q', query);
      }
      const search = params.toString();
      router.push(`${pathname}${search ? `?${search}` : ''}`);
    }
  };

  const handleClear = () => {
    setQuery('');
    if (onSearch) {
      onSearch('');
    } else {
      router.push(pathname);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
      <Input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('placeholder')}
        className="pl-10 pr-10"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </form>
  );
}
```

- [ ] **Step 2: 创建标签筛选组件**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/routing';
import { Badge } from '@/components/ui/badge';

interface TagFilterProps {
  tags: string[];
  selectedTag?: string;
}

export default function TagFilter({ tags, selectedTag }: TagFilterProps) {
  const t = useTranslations('tags');
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-gray-700">
        {t('popular')}:
      </span>
      <Link href="/">
        <Badge
          variant={!selectedTag ? 'default' : 'outline'}
          className="cursor-pointer"
        >
          {t('all')}
        </Badge>
      </Link>
      {tags.map((tag) => (
        <Link key={tag} href={`/tags/${tag}`}>
          <Badge
            variant={selectedTag === tag ? 'default' : 'outline'}
            className="cursor-pointer"
          >
            {tag}
          </Badge>
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: 提交搜索和筛选组件**

```bash
git add .
git commit -m "feat: add SearchBar and TagFilter components"
```

---

## Task 10: 分页组件

**Files:**
- Create: `components/Pagination.tsx`

- [ ] **Step 1: 创建分页组件**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter, usePathname } from '@/routing';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  searchQuery?: string;
  selectedTag?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  searchQuery,
  selectedTag
}: PaginationProps) {
  const t = useTranslations('pagination');
  const router = useRouter();
  const pathname = usePathname();

  const buildUrl = (page: number) => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (page > 1) params.set('page', page.toString());
    const search = params.toString();
    return `${pathname}${search ? `?${search}` : ''}`;
  };

  const handlePageChange = (page: number) => {
    router.push(buildUrl(page));
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between py-4">
      <p className="text-sm text-gray-500">
        {t('page', { current: currentPage, total: totalPages })}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          {t('previous')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          {t('next')}
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 提交分页组件**

```bash
git add .
git commit -m "feat: add Pagination component"
```

---

## Task 11: 首页实现

**Files:**
- Modify: `app/[lang]/page.tsx`

- [ ] **Step 1: 更新首页**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { getAllTemplates, getAllTags } from '@/lib/templates';
import { TemplateSummary, SupportedLocale } from '@/types/template';
import TemplateCard from '@/components/TemplateCard';
import SearchBar from '@/components/SearchBar';
import TagFilter from '@/components/TagFilter';
import Pagination from '@/components/Pagination';

const TEMPLATES_PER_PAGE = 12;

interface HomePageProps {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string; page?: string; tag?: string }>;
}

export default async function HomePage({ params, searchParams }: HomePageProps) {
  const { lang } = await params;
  const { q: searchQuery = '', page: pageParam = '1' } = await searchParams;

  setRequestLocale(lang);
  const t = await getTranslations();

  const locale = lang as SupportedLocale;
  const currentPage = parseInt(pageParam, 10) || 1;

  let templates: TemplateSummary[] = getAllTemplates(locale);
  const allTags = getAllTags();

  // Filter by search query
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    templates = templates.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  // Calculate pagination
  const totalPages = Math.ceil(templates.length / TEMPLATES_PER_PAGE);
  const startIndex = (currentPage - 1) * TEMPLATES_PER_PAGE;
  const paginatedTemplates = templates.slice(startIndex, startIndex + TEMPLATES_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t('site.title')}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          {t('site.description')}
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <SearchBar initialValue={searchQuery} />
        <TagFilter tags={allTags} />
      </div>

      {/* Templates Grid */}
      {paginatedTemplates.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                locale={lang}
              />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            searchQuery={searchQuery}
          />
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">{t('search.noResults')}</p>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: 验证首页运行**

```bash
npm run dev
```

访问 http://localhost:3000 确认首页正常显示模板列表。

- [ ] **Step 3: 提交首页实现**

```bash
git add .
git commit -m "feat: implement home page with search, filter, and pagination"
```

---

## Task 12: 模板详情页

**Files:**
- Create: `app/[lang]/template/[id]/page.tsx`
- Create: `components/TemplatePreview.tsx`
- Create: `components/DownloadButton.tsx`

- [ ] **Step 1: 创建下载按钮组件**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface DownloadButtonProps {
  content: string;
  filename: string;
}

export default function DownloadButton({ content, filename }: DownloadButtonProps) {
  const t = useTranslations('template');

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Button onClick={handleDownload}>
      <Download className="w-4 h-4 mr-2" />
      {t('download')}
    </Button>
  );
}
```

- [ ] **Step 2: 创建模板预览组件**

```tsx
'use client';

import { useTranslations } from 'next-intl';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { SupportedLocale } from '@/types/template';

interface TemplatePreviewProps {
  content: string;
  templateId: string;
  availableLocales: SupportedLocale[];
  currentLocale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

const localeNames: Record<SupportedLocale, string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語'
};

export default function TemplatePreview({
  content,
  templateId,
  availableLocales,
  currentLocale,
  onLocaleChange
}: TemplatePreviewProps) {
  const t = useTranslations('template');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                {t('copied')}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1" />
                {t('copyCode')}
              </>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{t('language')}:</span>
          <div className="flex gap-1">
            {availableLocales.map((locale) => (
              <Badge
                key={locale}
                variant={locale === currentLocale ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => onLocaleChange(locale)}
              >
                {localeNames[locale]}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Preview Tabs */}
      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="preview">{t('renderedPreview')}</TabsTrigger>
          <TabsTrigger value="source">{t('sourceCode')}</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-4">
          <div className="markdown-preview border rounded-lg p-6 bg-white min-h-[400px]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>
        </TabsContent>
        <TabsContent value="source" className="mt-4">
          <div className="border rounded-lg overflow-hidden">
            <SyntaxHighlighter
              language="markdown"
              style={oneDark}
              customStyle={{
                margin: 0,
                padding: '1rem',
                fontSize: '0.875rem',
                minHeight: '400px'
              }}
              showLineNumbers
            >
              {content}
            </SyntaxHighlighter>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
```

- [ ] **Step 3: 创建模板详情页**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { getTemplate, getTemplatesByTag, getAllTemplates } from '@/lib/templates';
import { Template, SupportedLocale } from '@/types/template';
import TemplatePreview from '@/components/TemplatePreview';
import TemplateCard from '@/components/TemplateCard';
import DownloadButton from '@/components/DownloadButton';
import { Link } from '@/routing';

interface TemplatePageProps {
  params: Promise<{ lang: string; id: string }>;
  searchParams: Promise<{ locale?: string; action?: string }>;
}

export async function generateStaticParams() {
  const templates = getAllTemplates('en');
  return templates.map((template) => ({
    id: template.id
  }));
}

export default async function TemplatePage({ params, searchParams }: TemplatePageProps) {
  const { lang, id } = await params;
  const { locale: localeParam, action } = await searchParams;

  setRequestLocale(lang);
  const t = await getTranslations();

  const currentLocale = (localeParam || lang) as SupportedLocale;
  const template = getTemplate(id, currentLocale);

  if (!template) {
    notFound();
  }

  // Handle download action
  if (action === 'download') {
    const content = template.content[currentLocale] || template.content['en'];
    if (content) {
      // Return download response handled by client component
    }
  }

  // Get related templates
  const relatedTemplates = getTemplatesByTag(template.tags[0], currentLocale as SupportedLocale)
    .filter((t) => t.id !== template.id)
    .slice(0, 3);

  const currentContent = template.content[currentLocale] || template.content['en'] || '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          {t('nav.home')}
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-sm text-gray-900">{template.name}</span>
      </nav>

      {/* Template Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {template.name}
        </h1>
        <p className="text-gray-600 mb-4">{template.description}</p>
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            {template.tags.map((tag) => (
              <Link key={tag} href={`/tags/${tag}`}>
                <span className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                  {tag}
                </span>
              </Link>
            ))}
          </div>
          <DownloadButton
            content={currentContent}
            filename={template.id}
          />
        </div>
      </div>

      {/* Template Preview */}
      <div className="mb-12">
        <TemplatePreview
          content={currentContent}
          templateId={template.id}
          availableLocales={template.availableLocales}
          currentLocale={currentLocale}
          onLocaleChange={() => {}}
        />
      </div>

      {/* Related Templates */}
      {relatedTemplates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {t('template.relatedTemplates')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTemplates.map((relatedTemplate) => (
              <TemplateCard
                key={relatedTemplate.id}
                template={relatedTemplate}
                locale={lang}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: 验证详情页运行**

```bash
npm run dev
```

访问 http://localhost:3000/template/todo-simple 确认详情页正常显示。

- [ ] **Step 5: 提交模板详情页**

```bash
git add .
git commit -m "feat: implement template detail page with preview and download"
```

---

## Task 13: 标签页

**Files:**
- Create: `app/[lang]/tags/[tag]/page.tsx`

- [ ] **Step 1: 创建标签页**

```tsx
import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTemplatesByTag, getAllTags } from '@/lib/templates';
import { TemplateSummary, SupportedLocale } from '@/types/template';
import TemplateCard from '@/components/TemplateCard';
import TagFilter from '@/components/TagFilter';
import { Link } from '@/routing';

interface TagPageProps {
  params: Promise<{ lang: string; tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag
  }));
}

export default async function TagPage({ params }: TagPageProps) {
  const { lang, tag } = await params;

  setRequestLocale(lang);
  const t = await getTranslations();

  const locale = lang as SupportedLocale;
  const templates = getTemplatesByTag(tag, locale);
  const allTags = getAllTags();

  if (templates.length === 0) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          {t('nav.home')}
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
          {t('nav.tags')}
        </Link>
        <span className="mx-2 text-gray-400">/</span>
        <span className="text-sm text-gray-900">{tag}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {t('tags.popular')}: {tag}
        </h1>
        <p className="text-gray-600">
          {templates.length} templates found
        </p>
      </div>

      {/* Tag Filter */}
      <div className="mb-8">
        <TagFilter tags={allTags} selectedTag={tag} />
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            locale={lang}
          />
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: 验证标签页运行**

```bash
npm run dev
```

访问 http://localhost:3000/tags/todo 确认标签页正常显示。

- [ ] **Step 3: 提交标签页**

```bash
git add .
git commit -m "feat: implement tag page"
```

---

## Task 14: SEO 优化

**Files:**
- Modify: `app/[lang]/layout.tsx`
- Modify: `app/[lang]/page.tsx`
- Modify: `app/[lang]/template/[id]/page.tsx`

- [ ] **Step 1: 添加根布局元数据**

在 `app/[lang]/layout.tsx` 中添加 generateMetadata 函数：

```tsx
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = await getTranslations({ locale: lang, namespace: 'site' });

  return {
    title: {
      default: t('title'),
      template: `%s | ${t('title')}`
    },
    description: t('description'),
    openGraph: {
      type: 'website',
      locale: lang,
      alternateLocale: ['en', 'zh', 'ja']
    }
  };
}
```

- [ ] **Step 2: 添加模板详情页元数据**

在 `app/[lang]/template/[id]/page.tsx` 中添加：

```tsx
export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang, id } = await params;
  const template = getTemplate(id, lang as SupportedLocale);

  if (!template) {
    return { title: 'Template Not Found' };
  }

  return {
    title: template.name,
    description: template.description,
    openGraph: {
      type: 'article',
      title: template.name,
      description: template.description
    }
  };
}
```

- [ ] **Step 3: 添加 JSON-LD 结构化数据**

在模板详情页中添加 JSON-LD：

```tsx
export default async function TemplatePage({ params, searchParams }: TemplatePageProps) {
  // ... existing code ...

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: template.name,
    description: template.description,
    author: {
      '@type': 'Person',
      name: template.author
    },
    datePublished: template.createdAt,
    keywords: template.tags.join(', ')
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ... rest of the component ... */}
    </div>
  );
}
```

- [ ] **Step 4: 提交 SEO 优化**

```bash
git add .
git commit -m "feat: add SEO metadata and JSON-LD structured data"
```

---

## Task 15: 构建和部署测试

**Files:**
- Create: `vercel.json` (optional)

- [ ] **Step 1: 运行构建**

```bash
npm run build
```

确认构建成功，无错误。

- [ ] **Step 2: 运行 lint**

```bash
npm run lint
```

确认无 lint 错误。

- [ ] **Step 3: 本地预览生产构建**

```bash
npm run start
```

访问 http://localhost:3000 确认生产构建正常运行。

- [ ] **Step 4: 初始化 Git 仓库（如果还没有）**

```bash
git init
git add .
git commit -m "feat: complete markdown template website"
```

- [ ] **Step 5: 推送到远程仓库**

```bash
git remote add origin <your-repo-url>
git push -u origin main
```

- [ ] **Step 6: 部署到 Vercel**

在 Vercel Dashboard 中导入仓库，或使用 CLI：

```bash
npx vercel
```

---

## 完成检查清单

- [ ] 项目初始化完成，所有依赖安装正确
- [ ] 多语言配置正常，支持 en/zh/ja
- [ ] 示例模板文件创建完成
- [ ] 模板解析库正常工作
- [ ] 搜索功能正常
- [ ] 首页显示模板列表，支持搜索和分页
- [ ] 模板详情页正常显示预览和下载
- [ ] 标签页正常工作
- [ ] SEO 元数据和结构化数据正确
- [ ] 构建成功，无错误
- [ ] 部署到 Vercel 成功
