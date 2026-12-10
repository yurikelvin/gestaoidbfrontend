import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/atividade/[id]',
    query: { id: '42' },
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

import EscalaAtividadePage from '../../pages/escalas/atividade/[id]';

describe('página de detalhe da atividade', () => {
  it('mostra o cabeçalho, a navegação e o estado vazio', () => {
    renderWithProviders(<EscalaAtividadePage />);

    expect(
      screen.getByRole('heading', { name: /^Atividade$/i }),
    ).toBeTruthy();
    expect(
      screen.getAllByRole('navigation', { name: /Navegação de escalas/i })
        .length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Nada por aqui ainda')).toBeTruthy();
  });
});
