import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/minhas',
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

import MinhasEscalasPage from '../../pages/escalas/minhas';

describe('página Minhas escalas', () => {
  it('mostra o cabeçalho e o estado vazio', () => {
    renderWithProviders(<MinhasEscalasPage />);

    expect(
      screen.getByRole('heading', { name: /Minhas escalas/i }),
    ).toBeTruthy();
    expect(screen.getByText('Você ainda não tem escalas')).toBeTruthy();
    expect(
      screen.getByText(/Quando a liderança publicar uma escala com você/),
    ).toBeTruthy();
  });
});
