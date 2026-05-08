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
