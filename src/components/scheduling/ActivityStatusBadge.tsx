import React from 'react';
import { Badge } from '@mantine/core';
import { useLanguage } from '../../i18n';
import type { SchedulingActivityStatus } from '../../types/scheduling';
import { StatusIcon, statusMantineColor } from './statusVisuals';

interface ActivityStatusBadgeProps {
  status: SchedulingActivityStatus;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Situação da atividade sempre com texto + ícone + cor.
 * Cor nunca é o único sinal (WCAG 1.4.1).
 */
export default function ActivityStatusBadge({
  status,
  size = 'md',
}: ActivityStatusBadgeProps) {
  const { t } = useLanguage();

  const label = {
    READY: t.scheduling.statusReady,
    OPEN_SLOTS: t.scheduling.statusOpenSlots,
    PENDING_CONFIRMATION: t.scheduling.statusPendingConfirmation,
    NO_SCALE: t.scheduling.statusNoScale,
    CANCELLED: t.scheduling.statusCancelled,
  }[status];
  const color = statusMantineColor[status];

  return (
    <Badge
      color={color}
      variant="light"
      size={size}
      leftSection={<StatusIcon status={status} size={14} />}
      aria-label={`${t.scheduling.statusLabel}: ${label}`}
    >
      {label}
    </Badge>
  );
}
