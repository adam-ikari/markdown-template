'use client';

import { useTranslations } from 'next-intl';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { SupportedLocale } from '@/types/template';

interface TemplatePreviewProps {
  content: string;
  templateId: string;
  availableLocales: SupportedLocale[];
  currentLocale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

const localeNames: Record<SupportedLocale, string> = {
  en: 'English',
  zh: '中文',
  ja: '日本語'
};

export default function TemplatePreview({
  content,
  templateId,
  availableLocales,
  currentLocale,
  onLocaleChange
}: TemplatePreviewProps) {
  const t = useTranslations('template');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-1" />
                {t('copied')}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-1" />
                {t('copyCode')}
              </>
            )}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">{t('language')}:</span>
          <div className="flex gap-1">
            {availableLocales.map((locale) => (
              <Badge
                key={locale}
                variant={locale === currentLocale ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => onLocaleChange(locale)}
              >
                {localeNames[locale]}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Preview Tabs */}
      <Tabs defaultValue="preview" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="preview">{t('renderedPreview')}</TabsTrigger>
          <TabsTrigger value="source">{t('sourceCode')}</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-4">
          <div className="markdown-preview border rounded-lg p-6 bg-white min-h-[400px]">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {content}
            </ReactMarkdown>
          </div>
        </TabsContent>
        <TabsContent value="source" className="mt-4">
          <div className="border rounded-lg overflow-hidden">
            <SyntaxHighlighter
              language="markdown"
              style={oneDark}
              customStyle={{
                margin: 0,
                padding: '1rem',
                fontSize: '0.875rem',
                minHeight: '400px'
              }}
              showLineNumbers
            >
              {content}
            </SyntaxHighlighter>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}