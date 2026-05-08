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
