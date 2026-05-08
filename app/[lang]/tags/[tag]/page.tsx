import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTemplatesByTag, getAllTags } from '@/lib/templates';
import { SupportedLocale } from '@/types/template';
import TemplateCard from '@/components/TemplateCard';
import TagFilter from '@/components/TagFilter';
import { Link } from '@/lib/routing';

interface TagPageProps {
  params: Promise<{ lang: string; tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  const locales = ['en', 'zh', 'ja'];
  const params: { lang: string; tag: string }[] = [];

  tags.forEach((tag) => {
    locales.forEach((lang) => {
      params.push({ lang, tag });
    });
  });

  return params;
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