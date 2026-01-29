import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../button';

describe('Button Component', () => {
  test('renders button with children', () => {
    render(<Button>Click me</Button>);
    const buttonElement = screen.getByText('Click me');
    expect(buttonElement).toBeInTheDocument();
  });

  test('applies correct variant classes', () => {
    render(<Button variant="primary">Primary Button</Button>);
    const buttonElement = screen.getByText('Primary Button');
    expect(buttonElement).toHaveClass('bg-indigo-600');
  });

  test('applies secondary variant classes', () => {
    render(<Button variant="secondary">Secondary Button</Button>);
    const buttonElement = screen.getByText('Secondary Button');
    expect(buttonElement).toHaveClass('bg-gray-200');
  });

  test('applies destructive variant classes', () => {
    render(<Button variant="destructive">Destructive Button</Button>);
    const buttonElement = screen.getByText('Destructive Button');
    expect(buttonElement).toHaveClass('bg-red-500');
  });

  test('applies link variant classes', () => {
    render(<Button variant="link">Link Button</Button>);
    const buttonElement = screen.getByText('Link Button');
    expect(buttonElement).toHaveClass('text-indigo-600');
  });

  test('is disabled when isLoading is true', () => {
    render(<Button isLoading={true}>Loading Button</Button>);
    const buttonElement = screen.getByText('Loading Button');
    expect(buttonElement).toBeDisabled();
  });

  test('shows loading spinner when isLoading is true', () => {
    render(<Button isLoading={true}>Loading Button</Button>);
    const spinnerElement = screen.getByRole('status');
    expect(spinnerElement).toBeInTheDocument();
  });

  test('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Clickable Button</Button>);
    const buttonElement = screen.getByText('Clickable Button');
    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});