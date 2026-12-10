import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders } from '../../test/renderWithProviders';
import MonthPicker from './MonthPicker';

describe('MonthPicker', () => {
  it('expõe rótulo acessível e campo de mês', () => {
    renderWithProviders(
      <MonthPicker value="2026-12" onChange={() => undefined} />,
    );

    const input = screen.getByLabelText(/Mês/i) as HTMLInputElement;
    expect(input.type).toBe('month');
    expect(input.value).toBe('2026-12');
    expect(input.style.minHeight).toBe('48px');
  });

  it('devolve o mês escolhido', () => {
    const onChange = vi.fn();
    renderWithProviders(
      <MonthPicker value="2026-12" onChange={onChange} />,
    );

    fireEvent.change(screen.getByLabelText(/Mês/i), {
      target: { value: '2027-01' },
    });

    expect(onChange).toHaveBeenCalledWith('2027-01');
  });

  it('aceita rótulo customizado', () => {
    renderWithProviders(
      <MonthPicker
        value="2026-12"
        onChange={() => undefined}
        label="Mês da escala"
      />,
    );

    expect(screen.getByLabelText('Mês da escala')).toBeTruthy();
  });
});
