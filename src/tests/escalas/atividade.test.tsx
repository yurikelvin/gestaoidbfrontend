import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, within } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import { schedulingActivityDetailFixture } from '../../test/schedulingFixtures';

const apiMocks = vi.hoisted(() => ({
  getActivity: vi.fn(),
}));

vi.mock('next/router', () => ({
  useRouter: () => ({
    pathname: '/escalas/atividade/[id]',
    query: { id: '101' },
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
vi.mock('../../api/scheduling', () => ({
  schedulingApi: { getActivity: apiMocks.getActivity },
  toSchedulingApiError: () => ({
    code: 'scheduling.request_failed',
    detail: 'Não foi possível concluir a operação.',
    status: null,
  }),
}));

import EscalaAtividadePage from '../../pages/escalas/atividade/[id]';

describe('página de detalhe da atividade', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiMocks.getActivity.mockResolvedValue(schedulingActivityDetailFixture);
  });

  it('mostra a atividade, as pessoas e a versão em modo somente leitura', async () => {
    renderWithProviders(<EscalaAtividadePage />);

    expect(
      await screen.findByRole('heading', {
        name: /Culto da Noite Fictício/i,
      }),
    ).toBeTruthy();
    expect(
      (await screen.findAllByText('Aguardando confirmação')).length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/13\/12\/2026/)).toBeTruthy();
    expect(screen.getByText('Templo Fictício')).toBeTruthy();
    expect(screen.getAllByText('Mídia Fictícia').length)
      .toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Fotografia')).toBeTruthy();
    expect(screen.getByText('1 vaga')).toBeTruthy();
    expect(screen.getAllByText('Pessoa Fictícia').length)
      .toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('PF').length)
      .toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/Cobertura/)).toBeNull();
    expect(screen.queryByText('1/1')).toBeNull();
    const roleRows = screen.getAllByTestId('service-role-row');
    expect(roleRows).toHaveLength(3);
    expect(within(roleRows[0]).getByText('Dirigente do culto')).toBeTruthy();
    expect(within(roleRows[0]).getByText('Departamento')).toBeTruthy();
    expect(within(roleRows[0]).getByText('Missões')).toBeTruthy();
    expect(
      within(roleRows[0]).getByText('Pessoa Fictícia'),
    ).toBeTruthy();
    expect(within(roleRows[1]).getByText('Preletor')).toBeTruthy();
    expect(within(roleRows[1]).getByText('Pessoa')).toBeTruthy();
    expect(
      within(roleRows[1]).getByText('Pessoa Visitante Fictícia'),
    ).toBeTruthy();
    expect(within(roleRows[2]).getByText('Ofertório')).toBeTruthy();
    expect(within(roleRows[2]).getByText('Equipe')).toBeTruthy();
    expect(within(roleRows[2]).getByText('Transmissão')).toBeTruthy();
    expect(screen.getByText(/Versão 2/)).toBeTruthy();
    expect(
      screen.getByRole('link', { name: /voltar para a escala do mês/i })
        .getAttribute('href'),
    ).toBe('/escalas');
    expect(
      screen.queryByRole('button', { name: /editar|publicar|cancelar/i }),
    ).toBeNull();
    expect(apiMocks.getActivity).toHaveBeenCalledWith(101);
  });

  it('mostra vaga aberta sem contagem quando a posição não está preenchida', async () => {
    apiMocks.getActivity.mockResolvedValue({
      ...schedulingActivityDetailFixture,
      departments: [
        {
          ...schedulingActivityDetailFixture.departments[0],
          positions: [
            {
              ...schedulingActivityDetailFixture.departments[0].positions[0],
              required: 1,
              filled: 0,
              state: 'OPEN',
              state_label: 'vaga aberta',
              people: [],
            },
          ],
        },
      ],
    });

    renderWithProviders(<EscalaAtividadePage />);

    expect(await screen.findByText('Vaga aberta')).toBeTruthy();
    expect(screen.queryByText('1/1')).toBeNull();
    expect(screen.queryByText(/confirmadas/)).toBeNull();
  });

  it('mostra a pessoa e um placeholder de vaga na posição parcial', async () => {
    apiMocks.getActivity.mockResolvedValue({
      ...schedulingActivityDetailFixture,
      departments: [
        {
          ...schedulingActivityDetailFixture.departments[0],
          positions: [
            {
              ...schedulingActivityDetailFixture.departments[0].positions[0],
              required: 2,
              state: 'OPEN',
              state_label: 'vaga aberta',
            },
          ],
        },
      ],
    });

    renderWithProviders(<EscalaAtividadePage />);

    expect(await screen.findByText('Vaga aberta')).toBeTruthy();
    expect(screen.getByText('2 vagas')).toBeTruthy();
    expect(screen.getAllByText('Pessoa Fictícia').length)
      .toBeGreaterThanOrEqual(2);
    expect(
      screen.getAllByText('Aguardando confirmação').length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText('equipe incompleta')).toBeNull();
  });

  it('mostra a foto do membro quando houver', async () => {
    apiMocks.getActivity.mockResolvedValue({
      ...schedulingActivityDetailFixture,
      departments: [
        {
          ...schedulingActivityDetailFixture.departments[0],
          positions: [
            {
              ...schedulingActivityDetailFixture.departments[0].positions[0],
              people: [
                {
                  ...schedulingActivityDetailFixture.departments[0]
                    .positions[0].people[0],
                  photo_url: 'data:image/png;base64,foto-ficticia',
                },
              ],
            },
          ],
        },
      ],
    });

    renderWithProviders(<EscalaAtividadePage />);

    const avatar = await screen.findByTestId('avatar-55');
    expect(
      avatar.querySelector('img')?.getAttribute('src'),
    ).toBe('data:image/png;base64,foto-ficticia');
  });

  it('mostra erro calmo e permite tentar novamente', async () => {
    apiMocks.getActivity
      .mockRejectedValueOnce(new Error('falhou'))
      .mockResolvedValueOnce(schedulingActivityDetailFixture);

    renderWithProviders(<EscalaAtividadePage />);

    expect(
      await screen.findByText('Não foi possível carregar a atividade.'),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole('button', { name: /tentar novamente/i }),
    );

    expect(
      await screen.findByRole('heading', { name: /Culto da Noite Fictício/i }),
    ).toBeTruthy();
  });

  it('mostra atividade sem escala e sem funções sem quebrar', async () => {
    apiMocks.getActivity.mockResolvedValue({
      ...schedulingActivityDetailFixture,
      requires_scale: false,
      status: 'NO_SCALE',
      status_label: 'Não precisa de escala',
      scale: null,
      attention: [],
      departments: [],
      service_roles: [],
      description: '',
      location: '',
    });

    renderWithProviders(<EscalaAtividadePage />);

    expect(
      await screen.findByRole('heading', { name: /Culto da Noite Fictício/i }),
    ).toBeTruthy();
    expect(screen.getByText('Não precisa de escala')).toBeTruthy();
    expect(screen.queryByText(/Versão 2/)).toBeNull();
    expect(screen.getByText('Sem observações.')).toBeTruthy();
    expect(screen.queryByText('Funções de culto')).toBeNull();
  });
});
