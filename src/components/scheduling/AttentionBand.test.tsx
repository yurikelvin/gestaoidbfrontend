import React from 'react';
import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import AttentionBand from './AttentionBand';

describe('AttentionBand', () => {
  it('mostra no máximo três pendências nomeadas, com texto e ícone', () => {
    renderWithProviders(
      <AttentionBand
        summary={{ activities: 3, attention: 2, ready: 1 }}
        attentionItems={[
          'Mídia Fictícia: Fotografia — vaga aberta.',
          'Louvor Fictício: Vocal — aguardando confirmação.',
          'Som Fictício: Mesa — vaga aberta (ausência avisada).',
          'Recepção Fictícia: Portaria — vaga aberta.',
        ]}
      />,
    );

    expect(
      screen.getByText('2 atividades precisam de atenção'),
    ).toBeTruthy();
    expect(
      screen.getByText('Mídia Fictícia: Fotografia — vaga aberta.'),
    ).toBeTruthy();
    expect(
      screen.getByText('Louvor Fictício: Vocal — aguardando confirmação.'),
    ).toBeTruthy();
    expect(
      screen.getByText('Som Fictício: Mesa — vaga aberta (ausência avisada).'),
    ).toBeTruthy();
    expect(
      screen.queryByText('Recepção Fictícia: Portaria — vaga aberta.'),
    ).toBeNull();
    expect(screen.queryByText(/tudo pronto/i)).toBeNull();
    expect(
      screen.getByRole('status', { name: /atenção/i }),
    ).toBeTruthy();
  });

  it('usa o singular quando há uma atividade pendente', () => {
    renderWithProviders(
      <AttentionBand
        summary={{ activities: 1, attention: 1, ready: 0 }}
        attentionItems={['Mídia Fictícia: Fotografia — vaga aberta.']}
      />,
    );

    expect(
      screen.getByText('1 atividade precisa de atenção'),
    ).toBeTruthy();
  });

  it('mostra uma faixa calma quando não há pendências', () => {
    renderWithProviders(
      <AttentionBand
        summary={{ activities: 2, attention: 0, ready: 2 }}
      />,
    );

    expect(screen.getByText('Nada pendente neste mês.')).toBeTruthy();
    expect(screen.queryByText(/precisam de atenção/i)).toBeNull();
  });

  it('não ocupa espaço quando o mês está vazio', () => {
    const { container } = renderWithProviders(
      <AttentionBand
        summary={{ activities: 0, attention: 0, ready: 0 }}
      />,
    );

    expect(container.querySelector('[role="status"]')).toBeNull();
  });
});
