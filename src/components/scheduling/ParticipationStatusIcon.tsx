import React from 'react';
import { IconCheck, IconClock, IconUser } from '@tabler/icons-react';

export const PARTICIPATION_STATUS_COLOR: Record<string, string> = {
  CONFIRMED: 'var(--mantine-color-green-6)',
  PENDING: 'var(--mantine-color-yellow-6)',
  ASSIGNED: 'var(--mantine-color-blue-6)',
};

export default function ParticipationStatusIcon({
  state,
  size = 14,
  color,
}: {
  state: string;
  size?: number;
  color?: string;
}) {
  const icon = state === 'CONFIRMED'
    ? <IconCheck size={size} aria-hidden="true" />
    : state === 'PENDING'
      ? <IconClock size={size} aria-hidden="true" />
      : state === 'ASSIGNED'
        ? <IconUser size={size} aria-hidden="true" />
        : null;

  if (!icon) return null;
  return (
    <span
      style={{
        color: color ?? PARTICIPATION_STATUS_COLOR[state],
        display: 'inline-flex',
        flexShrink: 0,
      }}
    >
      {icon}
    </span>
  );
}
