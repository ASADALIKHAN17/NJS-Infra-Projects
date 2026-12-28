"use client";

import {FormEvent, useEffect, useRef, useState} from 'react';
import {
  Check,
  Copy,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessData';
import {ScopeSelection} from './ServicesSection';

interface ContactSectionProps {
  preselectedScope: ScopeSelection;
  preselectedSpaceType: 'Residential' | 'Commercial';
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  region: string;
  spaceType: 'Residential' | 'Commercial';
  scope: ScopeSelection;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function ContactSection({
  preselectedScope,
  preselectedSpaceType,
}: ContactSectionProps) {
  const [formState, setFormState] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    region: BUSINESS_INFO.serviceRegions[0],
    spaceType: preselectedSpaceType,
    scope: preselectedScope,
    notes: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] = useState<FormState | null>(null);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'sent' | 'failed'>(
    'idle'
  );
  const [honeypot, setHoneypot] = useState('');
  const startedAtRef = useRef(Date.now());
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      scope: preselectedScope,
      spaceType: preselectedSpaceType,
    }));
  }, [preselectedScope, preselectedSpaceType]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = data.phone.replace(/\D/g, '');
    let localPhone = digitsOnly;
    if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) localPhone = digitsOnly.slice(2);
    else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) localPhone = digitsOnly.slice(1);
    if (!/^[6-9]\d{9}$/.test(localPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitStatus('submitting');

    const params = new URLSearchParams(window.location.search);
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          source: 'contact_form',
          name: formState.name.trim(),
          phone: formState.phone.trim(),
          email: formState.email.trim(),
          region: formState.region,
          spaceType: formState.spaceType,
          scope: formState.scope,
          notes: formState.notes.trim(),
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
      setSubmittedInquiry(formState);
      setSubmitStatus(response.ok && data?.ok ? 'sent' : 'failed');
      startedAtRef.current = Date.now();
    } catch {
      setSubmittedInquiry(formState);
      setSubmitStatus('failed');
    }
  };

  const resetInquiry = () => {
    setSubmittedInquiry(null);
    setSubmitStatus('idle');
    setHoneypot('');
    startedAtRef.current = Date.now();
  };

  const deliveryFailed = submitStatus === 'failed';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly if blocked
    }
  };

  const buildWhatsAppUrl = (inquiry: FormState) => {
    const lines = [
      `Hello NJS Infra Projects,`,
      `I would like to request a turnkey site visit / estimate.`,
      `Name: ${inquiry.name}`,
      `Phone: ${inquiry.phone}`,
      inquiry.email ? `Email: ${inquiry.email}` : '',
      `Location: ${inquiry.region}`,
      `Space Type: ${inquiry.spaceType}`,
      `Scope: ${inquiry.scope}`,
      inquiry.notes ? `Project Details: ${inquiry.notes}` : '',
    ].filter(Boolean);

    return `https://wa.me/${BUSINESS_INFO.phones[0].waNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const buildMailtoUrl = (inquiry: FormState) => {
    const subject = `Site Visit Request: ${inquiry.spaceType} (${inquiry.scope}) - ${inquiry.region}`;
    const body = [
      `Name: ${inquiry.name}`,
      `Phone / WhatsApp: ${inquiry.phone}`,
      `Email: ${inquiry.email || 'Not provided'}`,
      `Service Region: ${inquiry.region}`,
      `Space Type: ${inquiry.spaceType}`,
      `Scope of Work: ${inquiry.scope}`,
      ``,
      `Project Notes:`,
      inquiry.notes || 'Requesting initial site inspection and turnkey quotation.',
    ].join('\n');

    return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="bg-[#F8FAFC] scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#111827]/10 lg:grid-cols-12">
          <div className="flex flex-col justify-between bg-[#111827] p-8 text-white sm:p-10 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#FB923C]">
                Direct Contact & Service Regions
              </p>
              <h2
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-white"
                style={{textWrap: 'balance'}}
              >
                Speak directly with our contracting team.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
                Serving residential and commercial projects across Dombivli, Thane, Kalyan, Navi
                Mumbai, and the Mumbai Metropolitan Region (MMR).
              </p>

              <div className="mt-8 space-y-6 border-t border-white/15 pt-8">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                  <div>
                    <p className="text-xs font-medium text-[#9CA3AF]">Office Address</p>
                    <p className="mt-1 text-sm leading-relaxed text-white">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                  <div>
                    <p className="text-xs font-medium text-[#9CA3AF]">Phone & WhatsApp</p>
                    <div className="mt-1.5 flex flex-col gap-1.5">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <div key={phone.display} className="flex flex-wrap items-center gap-3">
                          <a
                            href={phone.href}
                            className="font-mono text-sm tabular-nums text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FB923C]"
                          >
                            {phone.display}
                          </a>
                          <a
                            href={`https://wa.me/${phone.waNumber}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-medium text-[#FB923C] hover:underline"
                          >
                            WhatsApp
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                  <div>
                    <p className="text-xs font-medium text-[#9CA3AF]">Email</p>
                    <div className="mt-1 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="text-sm text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FB923C]"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 rounded border border-white/20 px-2 py-1 text-xs text-[#D1D5DB] transition-colors hover:border-[#FB923C]/60 hover:text-white cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-[#FB923C]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]" />
                  <div>
                    <p className="text-xs font-medium text-[#9CA3AF]">Instagram</p>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-sm text-white underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#FB923C]"
                    >
                      {BUSINESS_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-6">
              <p className="text-xs font-medium text-[#9CA3AF]">Active MMR Coverage</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E5E7EB]">
                {BUSINESS_INFO.serviceRegions.join(' · ')}
              </p>
            </div>
          </div>

          <div className="bg-white p-8 sm:p-10 lg:col-span-7">
            {submittedInquiry ? (
              <div className="flex h-full flex-col justify-between rounded-lg border border-[#111827]/10 bg-[#F8FAFC] p-6 sm:p-8">
                <div>
                  {deliveryFailed ? (
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[#B91C1C]">
                      <span>Couldn&apos;t send automatically</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[#15803D]">
                      <Check className="h-4 w-4" />
                      <span>Request received</span>
                    </div>
                  )}
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#111827]">
                    {deliveryFailed
                      ? `Almost done, ${submittedInquiry.name}.`
                      : `Thank you, ${submittedInquiry.name}.`}
                  </h3>
                  {deliveryFailed ? (
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      We couldn&apos;t deliver your request automatically. Tap below to send it
                      directly via WhatsApp or email — we&apos;ll call you back within the working
                      hours (Mon–Sat, 9:30 AM–7:00 PM).
                    </p>
                  ) : (
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      We&apos;ve received your site visit request. Our team will call you back
                      within the working hours (Mon–Sat, 9:30 AM–7:00 PM).
                    </p>
                  )}

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#111827]/10 py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#6B7280]">Phone / WhatsApp</dt>
                      <dd className="mt-0.5 font-mono tabular-nums text-[#111827]">
                        {submittedInquiry.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#6B7280]">Region</dt>
                      <dd className="mt-0.5 text-[#111827]">{submittedInquiry.region}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#6B7280]">Space Type</dt>
                      <dd className="mt-0.5 text-[#111827]">{submittedInquiry.spaceType}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#6B7280]">Primary Scope</dt>
                      <dd className="mt-0.5 text-[#111827]">{submittedInquiry.scope}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8">
                  {!deliveryFailed && (
                    <p className="text-xs font-medium text-[#6B7280]">
                      Want to talk sooner? You can also reach us directly:
                    </p>
                  )}
                  <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={buildWhatsAppUrl(submittedInquiry)}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        deliveryFailed
                          ? 'inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A3412]'
                          : 'inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#111827] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F3F4F6]'
                      }
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>
                        {deliveryFailed ? 'Send on WhatsApp instead' : 'Send via WhatsApp'}
                      </span>
                    </a>

                    <a
                      href={buildMailtoUrl(submittedInquiry)}
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#111827] bg-white px-5 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F3F4F6]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={resetInquiry}
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center px-3 py-2 text-sm font-medium text-[#4B5563] underline underline-offset-4 hover:text-[#111827]"
                    >
                      {deliveryFailed ? 'Edit Inquiry' : 'Send another request'}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
                    Request a Site Visit & Turnkey Estimate
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B5563]">
                    Share your site location and work scope. We respond directly via phone or
                    WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Full Name <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({...formState, name: e.target.value});
                        if (errors.name) setErrors({...errors, name: undefined});
                      }}
                      placeholder="Your name or company"
                      className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Phone / WhatsApp Number <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) => {
                        setFormState({...formState, phone: e.target.value});
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      placeholder="+91 98XXXXXXXX"
                      className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm tabular-nums text-[#111827] placeholder:font-sans placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={formState.email}
                      onChange={(e) => {
                        setFormState({...formState, email: e.target.value});
                        if (errors.email) setErrors({...errors, email: undefined});
                      }}
                      placeholder="name@example.com"
                      className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-region"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Site Location
                    </label>
                    <select
                      id="inquiry-region"
                      value={formState.region}
                      onChange={(e) => setFormState({...formState, region: e.target.value})}
                      className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    >
                      {BUSINESS_INFO.serviceRegions.map((region) => (
                        <option key={region} value={region}>
                          {region}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs font-medium text-[#374151]">Space Type</span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2">
                      {(['Residential', 'Commercial'] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormState({...formState, spaceType: type})}
                          className={`min-h-[42px] rounded-md border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                            formState.spaceType === type
                              ? 'border-[#C2410C] bg-[#C2410C] text-white'
                              : 'border-[#111827]/15 bg-[#F8FAFC] text-[#374151] hover:border-[#C2410C]/45'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-scope"
                      className="block text-xs font-medium text-[#374151]"
                    >
                      Scope of Work
                    </label>
                    <select
                      id="inquiry-scope"
                      value={formState.scope}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          scope: e.target.value as ScopeSelection,
                        })
                      }
                      className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                    >
                      <option value="Full Turnkey Solution">Full Turnkey Solution</option>
                      <option value="Civil & Interior Finishing Work">
                        Civil & Interior Finishing Work
                      </option>
                      <option value="Furniture & Carpentry Work">
                        Furniture & Carpentry Work
                      </option>
                      <option value="Electrical & MEP Work">Electrical & MEP Work</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-medium text-[#374151]"
                  >
                    Project Brief & Carpet Area (Optional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({...formState, notes: e.target.value})}
                    placeholder="E.g., 3 BHK full turnkey interior in Lodha Palava, or 2,400 sq.ft. office fit-out in Thane..."
                    className="mt-1.5 block w-full rounded-md border border-[#111827]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#C2410C] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#C2410C] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#9A3412] cursor-pointer disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitStatus === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending request…</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Request Site Visit</span>
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-xs leading-relaxed text-[#6B7280]">
                    We&apos;ll call you back within the working hours (Mon–Sat, 9:30 AM–7:00 PM).
                    By requesting a site visit you agree to be contacted about your enquiry.{' '}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-[#C2410C]"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="inquiry-company">Company</label>
                  <input
                    id="inquiry-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
