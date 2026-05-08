import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { getTemplate, getTemplatesByTag, getAllTemplates } from '@/lib/templates';
import { SupportedLocale } from '@/types/template';
import TemplatePreview from '@/components/TemplatePreview';
import TemplateCard from '@/components/TemplateCard';
import DownloadButton from '@/components/DownloadButton';
import { Link } from '@/lib/routing';

interface TemplatePageProps {
  params: Promise<{ lang: string; id: string }>;
  searchParams: Promise<{ locale?: string; action?: string }>;
}

export async function generateStaticParams() {
  const templates = getAllTemplates('en');
  const locales = ['en', 'zh', 'ja'];
  const params: { lang: string; id: string }[] = [];

  templates.forEach((template) => {
    locales.forEach((lang) => {
      params.push({ lang, id: template.id });
    });
  });

  return params;
}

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

export default async function TemplatePage({ params, searchParams }: TemplatePageProps) {
  const { lang, id } = await params;
  const { locale: localeParam } = await searchParams;

  setRequestLocale(lang);
  const t = await getTranslations();

  const currentLocale = (localeParam || lang) as SupportedLocale;
  const template = getTemplate(id, currentLocale);

  if (!template) {
    notFound();
  }

  // Get related templates
  const relatedTemplates = getTemplatesByTag(template.tags[0] || '', currentLocale as SupportedLocale)
    .filter((t) => t.id !== template.id)
    .slice(0, 3);

  const currentContent = template.content[currentLocale] || template.content['en'] || '';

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