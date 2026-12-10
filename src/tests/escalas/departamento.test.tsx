import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/departamento/[id]',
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

import EscalaDepartamentoPage from '../../pages/escalas/departamento/[id]';

describe('página do departamento', () => {
  it('inclui o departamento atual na navegação do módulo', () => {
    renderWithProviders(<EscalaDepartamentoPage />);

    expect(
      screen.getByRole('heading', { name: /^Departamento$/i }),
    ).toBeTruthy();
    const departmentLinks = screen.getAllByRole('link', {
      name: 'Departamento',
    });
    expect(departmentLinks.length).toBeGreaterThanOrEqual(1);
    departmentLinks.forEach((link) => {
      expect(link.getAttribute('href')).toBe('/escalas/departamento/42');
    });
    expect(screen.getByText('Nada por aqui ainda')).toBeTruthy();
  });
});
