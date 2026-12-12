import React, { useRef, useState } from 'react';
import { Box, Button, Stack, Text } from '@mantine/core';
import { IconDownload } from '@tabler/icons-react';
import { toPng } from 'html-to-image';
import { useLanguage } from '../../i18n';
import type { SchedulingExportPreview } from '../../types/scheduling';
import ExportPaper from './ExportPaper';

interface MonthlyScaleImageProps {
  preview: SchedulingExportPreview;
}

/**
 * Imagem vertical para WhatsApp. Usa a mesma fotografia e a mesma gramática
 * visual da prévia, com logo/monograma, versículo, versão, atualização e QR.
 * Nenhum telefone pessoal entra na imagem.
 */
export default function MonthlyScaleImage({
  preview,
}: MonthlyScaleImageProps) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState('');

  const download = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: '#ffffff',
      });
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `escala-${preview.month}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setError('');
    } catch {
      setError(t.scheduling.imageError);
    }
  };

  return (
    <Stack gap="sm">
      <Box>
        <Text fw={600}>{t.scheduling.imageTitle}</Text>
        <Text size="xs" c="dimmed">
          {t.scheduling.imageDescription}
        </Text>
      </Box>

      <Box
        ref={cardRef}
        data-testid="monthly-scale-image"
        style={{
          width: '100%',
          maxWidth: 380,
          backgroundColor: '#ffffff',
          border: '1px solid #d1d5db',
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <ExportPaper preview={preview} compact maxActivities={10} />
      </Box>

      {error ? (
        <Text size="sm" c="red" role="alert">
          {error}
        </Text>
      ) : null}

      <Button
        leftSection={<IconDownload size={18} aria-hidden="true" />}
        onClick={download}
        style={{ minHeight: 48 }}
        variant="light"
      >
        {t.scheduling.imageDownload}
      </Button>
    </Stack>
  );
}
