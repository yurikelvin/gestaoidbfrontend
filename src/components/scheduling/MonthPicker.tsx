import React from 'react';
import { TextInput } from '@mantine/core';
import { useLanguage } from '../../i18n';

interface MonthPickerProps {
  value: string;
  onChange: (month: string) => void;
  label?: string;
  disabled?: boolean;
}

/** Seletor de mês acessível, com alvo de toque de 48 px. */
export default function MonthPicker({
  value,
  onChange,
  label,
  disabled = false,
}: MonthPickerProps) {
  const { t } = useLanguage();
  const accessibleLabel = label ?? t.scheduling.monthLabel;

  return (
    <TextInput
      type="month"
      label={accessibleLabel}
      aria-label={accessibleLabel}
      value={value}
      onChange={(event) => onChange(event.currentTarget.value)}
      disabled={disabled}
      size="md"
      styles={{ input: { minHeight: 48 } }}
    />
  );
}
