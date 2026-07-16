import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import PlaceOrderPage from './PlaceOrderPage';
import type { ProductItem } from '../products/products';

const selectedProducts: ProductItem[] = [
  {
    id: 1,
    name: 'Chicken eggs',
    description: 'Fresh farm eggs gathered daily.',
    image: 'eggs.png',
    price: '$5.50/dozen',
    available: true,
    featured: true,
  },
];

describe('PlaceOrderPage', () => {
  it('shows the selected product and confirms a successful order submission', async () => {
    const user = userEvent.setup();
    render(<PlaceOrderPage selectedProducts={selectedProducts} />);

    expect(screen.getByText('Chicken eggs')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/first name/i), 'Ada');
    await user.type(screen.getByLabelText(/last name/i), 'Lovelace');
    await user.type(screen.getByLabelText(/address line 1/i), '123 Main Street');
    await user.type(screen.getByLabelText(/city/i), 'Knoxville');
    await user.type(screen.getByLabelText(/state/i), 'TN');
    await user.type(screen.getByLabelText(/zip/i), '37916');
    await user.type(screen.getByLabelText(/phone number/i), '8655551234');
    await user.type(screen.getByLabelText(/preferred delivery date/i), '2026-07-20');

    await user.click(screen.getByRole('button', { name: /place order/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(/order has been received/i);
  });
});
