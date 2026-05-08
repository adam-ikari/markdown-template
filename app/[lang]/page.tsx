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
