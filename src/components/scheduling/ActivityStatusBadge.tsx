import React from 'react';
import { Badge } from '@mantine/core';
import {
  IconAlertTriangle,
  IconBan,
  IconCalendarOff,
  IconCheck,
  IconClock,
} from '@tabler/icons-react';
import { useLanguage } from '../../i18n';
import type { SchedulingActivityStatus } from '../../types/scheduling';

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

  const config = {
    READY: {
      label: t.scheduling.statusReady,
      color: 'green',
      icon: <IconCheck size={14} aria-hidden="true" />,
    },
    OPEN_SLOTS: {
      label: t.scheduling.statusOpenSlots,
      color: 'orange',
      icon: <IconAlertTriangle size={14} aria-hidden="true" />,
    },
    PENDING_CONFIRMATION: {
      label: t.scheduling.statusPendingConfirmation,
      color: 'yellow',
      icon: <IconClock size={14} aria-hidden="true" />,
    },
    NO_SCALE: {
      label: t.scheduling.statusNoScale,
      color: 'gray',
      icon: <IconCalendarOff size={14} aria-hidden="true" />,
    },
    CANCELLED: {
      label: t.scheduling.statusCancelled,
      color: 'red',
      icon: <IconBan size={14} aria-hidden="true" />,
    },
  }[status];

  return (
    <Badge
      color={config.color}
      variant="light"
      size={size}
      leftSection={config.icon}
      aria-label={`${t.scheduling.statusLabel}: ${config.label}`}
    >
      {config.label}
    </Badge>
  );
}
