import React from 'react';
import { render, screen } from '@testing-library/react';
import { ErrorMessage } from '../error-message';

describe('ErrorMessage Component', () => {
  test('renders error message correctly', () => {
    render(<ErrorMessage message="This is an error message" />);
    const errorMessageElement = screen.getByText('This is an error message');
    expect(errorMessageElement).toBeInTheDocument();
  });

  test('applies correct styling', () => {
    render(<ErrorMessage message="Error message" />);
    const errorMessageElement = screen.getByText('Error message');
    expect(errorMessageElement).toHaveClass('text-sm');
    expect(errorMessageElement).toHaveClass('text-red-600');
  });

  test('displays different error messages', () => {
    const { rerender } = render(<ErrorMessage message="First error" />);
    expect(screen.getByText('First error')).toBeInTheDocument();

    rerender(<ErrorMessage message="Second error" />);
    expect(screen.getByText('Second error')).toBeInTheDocument();
    expect(screen.queryByText('First error')).not.toBeInTheDocument();
  });

  test('handles empty message', () => {
    render(<ErrorMessage message="" />);
    const errorMessageElement = screen.getByText('');
    expect(errorMessageElement).toBeInTheDocument();
  });

  test('renders with special characters in message', () => {
    render(<ErrorMessage message="Error with special chars: !@#$%^&*()" />);
    expect(screen.getByText('Error with special chars: !@#$%^&*()')).toBeInTheDocument();
  });
});