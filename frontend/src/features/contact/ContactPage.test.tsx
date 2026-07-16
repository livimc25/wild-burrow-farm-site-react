import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import ContactPage from './ContactPage';

describe('ContactPage', () => {
  it('shows a success message after a successful submission', async () => {
    const user = userEvent.setup();
    render(<ContactPage />);

    await user.type(screen.getByLabelText(/email address/i), 'hello@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Hello from the test suite');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(/thanks for reaching out/i);
  });

  it('shows a retry message for a failed submission', async () => {
    const user = userEvent.setup();
    render(<ContactPage />);

    await user.type(screen.getByLabelText(/email address/i), 'fail@example.com');
    await user.type(screen.getByLabelText(/message/i), 'This should fail');
    await user.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(/try again later/i);
  });
});
