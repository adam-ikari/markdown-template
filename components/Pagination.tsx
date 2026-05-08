'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter, usePathname } from '@/lib/routing';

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