"use client";

import {FormEvent, useEffect, useRef, useState} from 'react';
import {Check, Loader2, MessageSquare, PhoneCall, X} from 'lucide-react';
import {BUSINESS_INFO, GalleryProject} from '../data/businessData';

const STORAGE_KEY = 'njs_callback_bar_dismissed_until';
const DISMISS_DAYS = 7;

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'failed';

function normalizeLocalPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function ProjectCallbackBar({project}: {project: GalleryProject}) {
  const [dismissed, setDismissed] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const startedAtRef = useRef(Date.now());
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    try {
      const until = Number(window.localStorage.getItem(STORAGE_KEY) ?? 0);
      if (until > Date.now()) setDismissed(true);
    } catch {
      // localStorage unavailable (private mode) — keep the bar visible.
    }
  }, []);

  useEffect(() => {
    if (!formOpen) return;
    // Start the anti-bot dwell timer when the form opens, not when the lightbox opens.
    startedAtRef.current = Date.now();
    formRef.current?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  }, [formOpen]);

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phones[0].waNumber}?text=${encodeURIComponent(
    `Hi NJS Infra Projects, I liked the "${project.title}" project on your website — I'd like something similar for my space.`
  )}`;

  const dismissForAWeek = () => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000)
      );
    } catch {
      // ignore storage failures
    }
    setDismissed(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const localPhone = normalizeLocalPhone(phone);
    if (!/^[6-9]\d{9}$/.test(localPhone)) {
      setPhoneError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setPhoneError(null);
    setSubmitError(null);
    setStatus('submitting');

    const params = new URLSearchParams(window.location.search);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          source: 'project_lightbox',
          phone: localPhone,
          name: name.trim(),
          project: project.title,
          category: project.category,
          page: window.location.pathname,
          referrer: document.referrer.slice(0, 300),
          utmSource: params.get('utm_source') ?? '',
          utmMedium: params.get('utm_medium') ?? '',
          utmCampaign: params.get('utm_campaign') ?? '',
          company: honeypot,
          elapsedMs: Date.now() - startedAtRef.current,
          consent: 'privacy-v1',
        }),
      });
      const data = (await response.json().catch(() => null)) as {ok?: boolean} | null;
      if (response.ok && data?.ok) {
        setStatus('sent');
      } else {
        setStatus('failed');
        setSubmitError(
          "We couldn't send your callback request right now. Please message us on WhatsApp instead."
        );
      }
    } catch {
      setStatus('failed');
      setSubmitError(
        "We couldn't send your callback request right now. Please message us on WhatsApp instead."
      );
    }
  };

  if (dismissed) return null;

  return (
    <div className="sticky bottom-0 z-10 border-t border-[#111827]/10 bg-white shadow-[0_-6px_16px_rgba(17,24,39,0.08)]">
      {status !== 'sent' && (
        <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-[#111827]">
            Like this finish?{' '}
            <span className="font-normal text-[#4B5563]">
              Get something similar for your space.
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFormOpen((open) => !open)}
              aria-expanded={formOpen}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#C2410C] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9A3412] cursor-pointer whitespace-nowrap"
            >
              <PhoneCall className="h-4 w-4" />
              <span>{formOpen ? 'Hide callback form' : 'Get a callback'}</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#111827]/15 bg-white px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:border-[#C2410C]/50 hover:text-[#C2410C] whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp about this project</span>
            </a>
            <button
              type="button"
              onClick={dismissForAWeek}
              aria-label="Hide callback offer for 7 days"
              title="Hide for 7 days"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {formOpen && status !== 'sent' && (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="border-t border-[#111827]/10 bg-[#F8FAFC] px-5 py-4"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="sm:w-56">
              <label
                htmlFor={`callback-phone-${project.id}`}
                className="block text-xs font-medium text-[#374151]"
              >
                Phone / WhatsApp number <span className="text-[#C2410C]">*</span>
              </label>
              <div className="mt-1.5 flex items-stretch">
                <span className="inline-flex items-center rounded-l-md border border-r-0 border-[#111827]/15 bg-white px-3 text-sm font-medium text-[#4B5563]">
                  +91
                </span>
                <input
                  id={`callback-phone-${project.id}`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError(null);
                  }}
                  placeholder="98XXXXXXXX"
                  className="block w-full min-w-0 rounded-r-md border border-[#111827]/15 bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#111827] placeholder:font-sans placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:outline-none"
                />
              </div>
              {phoneError && (
                <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                  {phoneError}
                </p>
              )}
            </div>

            <div className="sm:flex-1">
              <label
                htmlFor={`callback-name-${project.id}`}
                className="block text-xs font-medium text-[#374151]"
              >
                Name (optional)
              </label>
              <input
                id={`callback-name-${project.id}`}
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="So we know who to ask for"
                className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A3412] cursor-pointer whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <PhoneCall className="h-4 w-4" />
                  <span>Request callback</span>
                </>
              )}
            </button>
          </div>

          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label htmlFor={`callback-company-${project.id}`}>Company</label>
            <input
              id={`callback-company-${project.id}`}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
            We&apos;ll only call you about this project. No spam.{' '}
            <a
              href="/privacy"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:text-[#C2410C]"
            >
              Privacy Policy
            </a>
          </p>

          {submitError && (
            <div className="mt-3 flex flex-wrap items-center gap-3" role="alert">
              <p className="text-xs font-medium text-[#B91C1C]">{submitError}</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[36px] items-center justify-center gap-2 rounded-md bg-[#C2410C] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#9A3412]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          )}
        </form>
      )}

      {status === 'sent' && (
        <div className="bg-[#F0FDF4] px-5 py-4" role="status">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm font-medium text-[#15803D]">
              <Check className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Thanks! We&apos;ll call you back within the working hours (Mon–Sat, 9:30 AM–7:00
                PM).
              </span>
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-md border border-[#111827]/15 bg-white px-4 py-2 text-sm font-medium text-[#111827] transition-colors hover:border-[#C2410C]/50 hover:text-[#C2410C] whitespace-nowrap"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Message on WhatsApp instead</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
