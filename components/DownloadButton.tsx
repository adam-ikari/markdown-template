'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

interface DownloadButtonProps {
  content: string;
  filename: string;
}

export default function DownloadButton({ content, filename }: DownloadButtonProps) {
  const t = useTranslations('template');

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Button onClick={handleDownload}>
      <Download className="w-4 h-4 mr-2" />
      {t('download')}
    </Button>
  );
}