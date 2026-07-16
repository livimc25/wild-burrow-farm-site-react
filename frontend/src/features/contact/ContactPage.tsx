import { useState } from 'react';
import type { FormEvent } from 'react';
import { submitContactForm } from './contactService';

export default function ContactPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const result = await submitContactForm({ email, message });

      if (result.success) {
        setStatus('success');
        setFeedback(result.message);
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(result.message);
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to submit your message right now. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-white px-6 py-16 text-primary">
      <section className="mx-auto max-w-4xl rounded-3xl border border-primary/10 bg-primary/5 p-8 shadow-sm sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-secondary">Contact</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Share a note with our farm</h1>
          <p className="mt-4 text-lg leading-8 text-primary/80">
            We&apos;d love to hear from you. Leave your email and a short message, and we&apos;ll be in touch soon.
          </p>
        </div>

        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-primary">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none ring-0 transition focus:border-secondary"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-primary">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="w-full rounded-2xl border border-primary/20 bg-white px-4 py-3 text-primary outline-none ring-0 transition focus:border-secondary"
              placeholder="Tell us how we can help."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center rounded-full bg-primary px-5 py-3 font-semibold text-white transition hover:bg-secondary disabled:cursor-not-allowed disabled:bg-primary/50"
          >
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>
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
      </section>
    </main>
  );
}
