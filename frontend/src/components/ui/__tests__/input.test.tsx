import React from 'react';
import { render, screen } from '@testing-library/react';
import { Input } from '../input';

describe('Input Component', () => {
  test('renders input with correct type', () => {
    render(<Input type="email" />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveAttribute('type', 'email');
  });

  test('applies error styling when error prop is true', () => {
    render(<Input error={true} />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveClass('border-red-500');
  });

  test('does not apply error styling when error prop is false', () => {
    render(<Input error={false} />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).not.toHaveClass('border-red-500');
  });

  test('has default type of text', () => {
    render(<Input />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveAttribute('type', 'text');
  });

  test('can accept placeholder attribute', () => {
    render(<Input placeholder="Enter text" />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveAttribute('placeholder', 'Enter text');
  });

  test('can accept value attribute', () => {
    render(<Input value="test value" />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveValue('test value');
  });

  test('can accept name attribute', () => {
    render(<Input name="test-input" />);
    const inputElement = screen.getByRole('textbox');
    expect(inputElement).toHaveAttribute('name', 'test-input');
  });
});