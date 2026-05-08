'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/routing';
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