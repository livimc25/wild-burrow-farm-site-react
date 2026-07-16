import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';
import type { ProductItem } from '../products/products';
import { submitOrder } from './orderService';

interface PlaceOrderPageProps {
  selectedProducts: ProductItem[];
}

export default function PlaceOrderPage({ selectedProducts }: PlaceOrderPageProps) {
  const [formValues, setFormValues] = useState({
    firstName: '',
    lastName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zip: '',
    phoneNumber: '',
    preferredDeliveryDate: '',
  });
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = useMemo(() => {
    return selectedProducts.reduce((total, product) => {
      const numeric = Number.parseFloat(product.price.replace(/[^\d.]/g, ''));
      return total + (Number.isNaN(numeric) ? 0 : numeric);
    }, 0);
  }, [selectedProducts]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const result = await submitOrder({
        ...formValues,
      });

      if (result.success) {
        setStatus('success');
        setFeedback(result.message);
        setFormValues({
          firstName: '',
          lastName: '',
          addressLine1: '',
          addressLine2: '',
          city: '',
          state: '',
          zip: '',
          phoneNumber: '',
          preferredDeliveryDate: '',
        });
      } else {
        setStatus('error');
        setFeedback(result.message);
      }
    } catch {
      setStatus('error');
      setFeedback('We could not place your order right now. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-primary">
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-sm sm:p-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Place order</p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Review your order</h1>
            <p className="mt-4 text-lg leading-8 text-primary/80">
              All delivery addresses must be within the Knoxville area.
            </p>
          </div>

          <div className="mt-8 space-y-4">
            {selectedProducts.length > 0 ? (
              selectedProducts.map((product) => {
                const priceValue = Number.parseFloat(product.price.replace(/[^\d.]/g, ''));
                const lineTotal = Number.isNaN(priceValue) ? 0 : priceValue;

                return (
                  <div key={product.id} className="flex items-center justify-between rounded-2xl border border-primary/10 bg-white px-4 py-4">
                    <div>
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-primary/70">{product.price} each</p>
                    </div>
                    <p className="font-semibold">${lineTotal.toFixed(2)}</p>
                  </div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-primary/20 bg-white px-4 py-6 text-sm text-primary/70">
                Your cart is empty. Choose a product from the shop to get started.
              </div>
            )}
          </div>

          <div className="mt-8 rounded-2xl border border-primary/10 bg-white px-4 py-5">
            <div className="flex items-center justify-between text-sm text-primary/70">
              <span>Subtotal</span>
              <span className="font-semibold text-primary">${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-sm sm:p-10">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="mb-2 block text-sm font-semibold text-primary">
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  required
                  value={formValues.firstName}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>

              <div>
                <label htmlFor="lastName" className="mb-2 block text-sm font-semibold text-primary">
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  required
                  value={formValues.lastName}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>
            </div>

            <div>
              <label htmlFor="addressLine1" className="mb-2 block text-sm font-semibold text-primary">
                Address Line 1
              </label>
              <input
                id="addressLine1"
                name="addressLine1"
                required
                value={formValues.addressLine1}
                onChange={handleChange}
                className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
              />
            </div>

            <div>
              <label htmlFor="addressLine2" className="mb-2 block text-sm font-semibold text-primary">
                Address Line 2
              </label>
              <input
                id="addressLine2"
                name="addressLine2"
                value={formValues.addressLine2}
                onChange={handleChange}
                className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="city" className="mb-2 block text-sm font-semibold text-primary">
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  required
                  value={formValues.city}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>

              <div>
                <label htmlFor="state" className="mb-2 block text-sm font-semibold text-primary">
                  State
                </label>
                <input
                  id="state"
                  name="state"
                  required
                  value={formValues.state}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="zip" className="mb-2 block text-sm font-semibold text-primary">
                  Zip
                </label>
                <input
                  id="zip"
                  name="zip"
                  required
                  value={formValues.zip}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>

              <div>
                <label htmlFor="phoneNumber" className="mb-2 block text-sm font-semibold text-primary">
                  Phone Number
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  required
                  value={formValues.phoneNumber}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
                />
              </div>
            </div>

            <div>
              <label htmlFor="preferredDeliveryDate" className="mb-2 block text-sm font-semibold text-primary">
                Preferred Delivery Date
              </label>
              <input
                id="preferredDeliveryDate"
                name="preferredDeliveryDate"
                type="date"
                required
                value={formValues.preferredDeliveryDate}
                onChange={handleChange}
                className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none transition focus:border-secondary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting || selectedProducts.length === 0}
                className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-semibold text-white transition hover:bg-secondary disabled:cursor-not-allowed disabled:bg-primary/50"
              >
                {isSubmitting ? 'Placing order...' : 'Place Order'}
              </button>

              <Link to="/products" className="text-sm font-semibold text-secondary hover:text-primary">
                Continue shopping
              </Link>
            </div>
          </form>

          {feedback ? (
            <div
              className={`mt-8 rounded-2xl border px-4 py-3 text-sm ${
                status === 'success'
                  ? 'border-green-200 bg-green-50 text-green-800'
                  : 'border-red-200 bg-red-50 text-red-800'
              }`}
              role="status"
            >
              {feedback}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
