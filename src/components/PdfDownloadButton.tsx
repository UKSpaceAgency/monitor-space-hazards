'use client';

import { usePDF } from '@react-pdf/renderer';
import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';

import { generatePdfSections, waitForPdfReady } from '@/libs/Pdf';
import { PdfTemplate } from '@/templates/PdfTemplate';
import Button from '@/ui/button/button';

const PdfDownloadButton = ({
  title,
  subtitle,
  autoDownload = false,
}: {
  title: string;
  subtitle?: string;
  autoDownload?: boolean;
}) => {
  const tCommon = useTranslations('Common');
  const [downloading, setDownloading] = useState(false);
  const [instance, update] = usePDF({ document: <PdfTemplate title={title} subtitle={subtitle} sections={[]} /> });
  const autoDownloadStarted = useRef(false);

  const handleDownload = useCallback(async () => {
    if (downloading) {
      return;
    }
    setDownloading(true);
    await waitForPdfReady();
    update(<PdfTemplate title={title} subtitle={subtitle} sections={generatePdfSections()} />);
  }, [downloading, subtitle, title, update]);

  useEffect(() => {
    if (downloading && !instance.loading && instance.blob) {
      const link = document.createElement('a');
      link.style.display = 'none';
      link.href = URL.createObjectURL(instance.blob);
      link.download = title;

      // It needs to be added to the DOM so it can be clicked
      document.body.appendChild(link);
      link.click();

      // To make this work on Firefox we need to wait
      // a little while before removing it.
      setTimeout(() => {
        URL.revokeObjectURL(link.href);
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
      }, 0);
      setDownloading(false);

      if (autoDownload) {
        const url = new URL(window.location.href);
        if (url.searchParams.get('download') === 'pdf') {
          url.searchParams.delete('download');
          window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
        }
      }
    }
  }, [instance, downloading, title, autoDownload]);

  useEffect(() => {
    if (!autoDownload || !instance.url || autoDownloadStarted.current) {
      return;
    }
    autoDownloadStarted.current = true;
    void handleDownload();
  }, [autoDownload, handleDownload, instance.url]);

  if (!instance.url) {
    return null;
  }

  return (
    <Button onClick={handleDownload} disabled={downloading} aria-label={`${tCommon('download_event_as', { as: 'PDF' })} - ${title}`}>
      {tCommon('download_event_as', { as: 'PDF' })}
    </Button>
  );
};

export { PdfDownloadButton };
