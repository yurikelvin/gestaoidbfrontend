import React from 'react';
import {
  IconAlertTriangle,
  IconBan,
  IconCalendarOff,
  IconCheck,
  IconClock,
} from '@tabler/icons-react';
import type { SchedulingActivityStatus } from '../../types/scheduling';

export const statusMantineColor: Record<SchedulingActivityStatus, string> = {
  READY: 'green',
  OPEN_SLOTS: 'orange',
  PENDING_CONFIRMATION: 'yellow',
  NO_SCALE: 'gray',
  CANCELLED: 'red',
};

export const statusCssColor: Record<SchedulingActivityStatus, string> = {
  READY: 'var(--mantine-color-green-6)',
  OPEN_SLOTS: 'var(--mantine-color-orange-6)',
  PENDING_CONFIRMATION: 'var(--mantine-color-yellow-6)',
  NO_SCALE: 'var(--mantine-color-gray-6)',
  CANCELLED: 'var(--mantine-color-red-6)',
};

export function StatusIcon({
  status,
  size = 14,
}: {
  status: SchedulingActivityStatus;
  size?: number;
}) {
  const icon = {
    READY: <IconCheck size={size} aria-hidden="true" />,
    OPEN_SLOTS: <IconAlertTriangle size={size} aria-hidden="true" />,
    PENDING_CONFIRMATION: <IconClock size={size} aria-hidden="true" />,
    NO_SCALE: <IconCalendarOff size={size} aria-hidden="true" />,
    CANCELLED: <IconBan size={size} aria-hidden="true" />,
  }[status];
  return icon ?? <IconAlertTriangle size={size} aria-hidden="true" />;
}
