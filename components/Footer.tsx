'use client';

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
