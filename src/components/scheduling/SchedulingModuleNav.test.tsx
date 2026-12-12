import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import {
  hasAccessibleName,
  hasMinimumTouchTarget,
} from '../../test/schedulingA11y';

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

import SchedulingModuleNav from './SchedulingModuleNav';

describe('SchedulingModuleNav', () => {
  it('oferece navegação textual com os destinos do módulo', () => {
    renderWithProviders(<SchedulingModuleNav departmentId={3} />);

    const navigations = screen.getAllByRole('navigation', {
      name: /Navegação de escalas/i,
    });
    expect(navigations.length).toBeGreaterThanOrEqual(1);

    const desktopLinks = within(navigations[0]).getAllByRole('link');
    const labels = desktopLinks.map((link) => link.textContent);
    expect(labels).toEqual([
      'Igreja',
      'Departamento',
      'Minhas escalas',
      'Avisos',
      'Histórico',
    ]);
    expect(desktopLinks[1].getAttribute('href')).toBe(
      '/escalas/departamento/3',
    );
  });

  it('omite a aba da igreja para quem entra pelas próprias escalas', () => {
    renderWithProviders(
      <SchedulingModuleNav showChurchTab={false} />,
    );

    const navigation = screen.getAllByRole('navigation', {
      name: /Navegação de escalas/i,
    })[0];
    const labels = within(navigation)
      .getAllByRole('link')
      .map((link) => link.textContent);
    expect(labels).not.toContain('Igreja');
    expect(labels).toContain('Minhas escalas');
  });

  it('marca a página atual e mantém alvos de 48 px', () => {
    renderWithProviders(<SchedulingModuleNav />);

    const navigation = screen.getAllByRole('navigation', {
      name: /Navegação de escalas/i,
    })[0];
    const active = within(navigation).getByRole('link', {
      name: /Minhas escalas/i,
    });

    expect(active.getAttribute('aria-current')).toBe('page');
    within(navigation)
      .getAllByRole('link')
      .forEach((link) => {
        expect(hasAccessibleName(link)).toBe(true);
        expect(hasMinimumTouchTarget(link)).toBe(true);
      });
  });

  it('fixa a barra inferior no mobile para ela não sumir ao rolar', () => {
    renderWithProviders(<SchedulingModuleNav />);

    const mobileNav = screen.getByTestId('scheduling-module-nav-mobile');
    expect(mobileNav.style.position).toBe('fixed');
    expect(mobileNav.style.bottom).toBe('0px');
    expect(mobileNav.style.left).toBe('0px');
    expect(mobileNav.style.right).toBe('0px');
  });
});
