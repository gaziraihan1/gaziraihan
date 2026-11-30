'use client';

import { useState, useCallback } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { submitContactForm } from '@/actions/contactAction';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: '', email: '', subject: '', message: '' };

function validate(data: FormState): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) errors.name = 'Name is required';
  else if (data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';

  if (!data.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Enter a valid email address';

  if (!data.subject.trim()) errors.subject = 'Subject is required';
  else if (data.subject.trim().length < 5) errors.subject = 'Subject must be at least 5 characters';

  if (!data.message.trim()) errors.message = 'Message is required';
  else if (data.message.trim().length < 20) errors.message = 'Message must be at least 20 characters';

  return errors;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; message?: string }>({ type: 'idle' });

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      const validationErrors = validate(formData);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        const firstError = Object.keys(validationErrors)[0];
        document.getElementById(firstError)?.focus();
        return;
      }

      setIsSubmitting(true);
      setStatus({ type: 'idle' });

      try {
        const result = await submitContactForm(formData);
        if (result?.success) {
          setStatus({
            type: 'success',
            message: 'Message sent — thanks! I\'ll get back to you within a day or two.',
          });
          setFormData(EMPTY_FORM);
          setErrors({});
        } else {
          setStatus({
            type: 'error',
            message: result?.error || 'Something went wrong. Please try again.',
          });
        }
      } catch (error) {
        console.error('Contact form error:', error);
        setStatus({ type: 'error', message: 'Failed to send your message. Please try again later.' });
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData]
  );

  const inputClass =
    'min-h-11 border-line bg-ink text-paper placeholder:text-fog focus-visible:ring-lime';

  const fields: Array<{
    id: keyof FormState;
    label: string;
    placeholder: string;
    type?: string;
  }> = [
    { id: 'name', label: 'Name', placeholder: 'Your name' },
    { id: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
    { id: 'subject', label: 'Subject', placeholder: 'What is this about?' },
  ];

  return (
    <div className="border border-line bg-panel p-6 md:p-8">
      <h2 className="mb-8 flex items-center gap-2.5 text-xl font-bold text-paper">
        <Send className="h-5 w-5 text-lime" />
        Send a Message
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label htmlFor={field.id} className="text-sm font-medium text-paper">
              {field.label} <span className="text-lime">*</span>
            </label>
            <Input
              id={field.id}
              name={field.id}
              type={field.type}
              value={formData[field.id]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className={inputClass}
              disabled={isSubmitting}
              aria-invalid={!!errors[field.id]}
              aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
            />
            {errors[field.id] && (
              <p id={`${field.id}-error`} className="flex items-center gap-1 text-sm text-red-400" role="alert">
                <AlertCircle className="h-3 w-3" />
                {errors[field.id]}
              </p>
            )}
          </div>
        ))}

        <div className="space-y-2">
          <label htmlFor="message" className="text-sm font-medium text-paper">
            Message <span className="text-lime">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me a little about your project..."
            className="w-full resize-none border border-line bg-ink px-3 py-2 text-paper placeholder:text-fog focus-visible:ring-2 focus-visible:ring-lime focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
          />
          {errors.message && (
            <p id="message-error" className="flex items-center gap-1 text-sm text-red-400" role="alert">
              <AlertCircle className="h-3 w-3" />
              {errors.message}
            </p>
          )}
        </div>

        {/* The shared Button's default variant is the old indigo —
            override it with the site's primary CTA treatment:
            solid lime, charcoal text, darker lime on hover. */}
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="min-h-12 w-full gap-2 rounded-none bg-lime font-semibold text-ink transition-colors hover:bg-[#b4dc35] hover:text-ink"
          aria-busy={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>

        {status.type === 'success' && (
          <div
            className="flex items-start gap-3 border border-emerald-500/30 bg-emerald-500/10 p-4"
            role="status"
            aria-live="polite"
          >
            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <p className="text-sm text-emerald-300">{status.message}</p>
          </div>
        )}

        {status.type === 'error' && (
          <div
            className="flex items-start gap-3 border border-red-500/30 bg-red-500/10 p-4"
            role="alert"
            aria-live="assertive"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <p className="text-sm text-red-300">{status.message}</p>
          </div>
        )}

        <p className="pt-2 text-center text-xs text-fog">
          Your details stay between us — no spam, no sharing.
        </p>
      </form>
    </div>
  );
}
