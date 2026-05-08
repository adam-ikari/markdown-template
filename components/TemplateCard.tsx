'use client';

import { Link } from '@/lib/routing';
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
