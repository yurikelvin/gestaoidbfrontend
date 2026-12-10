import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/historico',
    query: {},
    push: vi.fn(),
  }),
}));
vi.mock('next/link', async () => {
  const ReactModule = await import('react');
  return {
    default: ({
      href,
      children,
      ...props
    }: {
      href: string;
      children: React.ReactNode;
    }) =>
      ReactModule.createElement('a', { href, ...props }, children),
  };
});
vi.mock('../../components/AuthGuard', () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock('../../components/Layout', () => ({
  default: ({ children }: { children: React.ReactNode }) => children,
}));

import HistoricoEscalasPage from '../../pages/escalas/historico';

describe('página Histórico', () => {
  it('mostra o cabeçalho e o estado vazio', () => {
    renderWithProviders(<HistoricoEscalasPage />);

    expect(
      screen.getByRole('heading', { name: /Histórico/i }),
    ).toBeTruthy();
    expect(screen.getByText('Nada por aqui ainda')).toBeTruthy();
  });
});
