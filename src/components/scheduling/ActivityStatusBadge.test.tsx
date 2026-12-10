import React from 'react';
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import ActivityStatusBadge from './ActivityStatusBadge';
import type { SchedulingActivityStatus } from '../../types/scheduling';

const CASES: Array<[SchedulingActivityStatus, string]> = [
  ['READY', 'Tudo pronto'],
  ['OPEN_SLOTS', 'Faltam pessoas'],
  ['PENDING_CONFIRMATION', 'Aguardando confirmação'],
  ['NO_SCALE', 'Não precisa de escala'],
  ['CANCELLED', 'Cancelada'],
];

describe('ActivityStatusBadge', () => {
  it.each(CASES)('mostra texto e rótulo acessível para %s', (status, label) => {
    renderWithProviders(<ActivityStatusBadge status={status} />);

    expect(screen.getByText(label)).toBeTruthy();
    expect(screen.getByLabelText(`Situação: ${label}`)).toBeTruthy();
  });

  it('não depende apenas de cor', () => {
    renderWithProviders(<ActivityStatusBadge status="OPEN_SLOTS" />);

    const badge = screen.getByLabelText('Situação: Faltam pessoas');
    expect(badge.textContent).toContain('Faltam pessoas');
    expect(badge.querySelector('svg')).toBeTruthy();
  });
});
