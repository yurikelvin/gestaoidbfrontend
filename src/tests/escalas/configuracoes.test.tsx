import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/configuracoes',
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

import ConfiguracoesEscalasPage from '../../pages/escalas/configuracoes';

describe('página Configurações de escalas', () => {
  it('mostra o cabeçalho e o estado vazio', () => {
    renderWithProviders(<ConfiguracoesEscalasPage />);

    expect(
      screen.getByRole('heading', { name: /Configurações/i }),
    ).toBeTruthy();
    expect(screen.getByText('Nada por aqui ainda')).toBeTruthy();
  });
});
