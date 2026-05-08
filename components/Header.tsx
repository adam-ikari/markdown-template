'use client';

import { Link, usePathname, useRouter } from '@/lib/routing';
import { useTranslations } from 'next-intl';
import { Globe } from 'lucide-react';
import { useState } from 'react';

const locales = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' }
] as const;

export default function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();
  const [showLangMenu, setShowLangMenu] = useState(false);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            {t('site.title')}
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-gray-900 ${
                pathname === '/' ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {t('nav.home')}
            </Link>

            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>Language</span>
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-2 w-32 bg-white border rounded-md shadow-lg">
                  {locales.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => {
                        router.replace(pathname, { locale: locale.code });
                        setShowLangMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      {locale.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
