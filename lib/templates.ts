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
