import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../src/components/Footer";
import { BUSINESS_INFO } from "../../src/data/businessData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NJS Infra Projects collects, uses, stores and protects the contact details you share through our website site-visit and callback forms.",
  alternates: {
    canonical: "/privacy",
  },
};

const SECTION_HEADING =
  "font-display text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <header className="sticky top-0 z-40 border-b border-[#111827]/10 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-6 lg:px-10">
          <a href="/" aria-label={`${BUSINESS_INFO.name} — home`} className="shrink-0">
            <Image
              src="/brand/njs-logo-full.png"
              alt={BUSINESS_INFO.name}
              width={786}
              height={300}
              priority
              className="h-10 w-auto sm:h-11"
            />
          </a>
          <a
            href="/"
            className="text-sm font-medium text-[#C2410C] underline-offset-4 hover:underline"
          >
            ← Back to website
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-14 lg:py-20">
        <p className="text-sm font-medium text-[#C2410C]">Legal</p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#6B7280]">Effective date: 28 December 2026</p>

        <div className="mt-10 space-y-10 text-sm leading-relaxed text-[#374151] sm:text-base">
          <section aria-labelledby="privacy-who">
            <h2 id="privacy-who" className={SECTION_HEADING}>
              Who we are
            </h2>
            <p className="mt-3">
              NJS Infra Projects (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a
              turnkey civil and interior contracting firm based in Palava City Phase 2,
              Kalyan–Dombivli, Maharashtra, India. This policy explains what information we
              collect when you use <strong>www.njsinfo.com</strong>, why we collect it, and how it
              is handled.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <strong>Business:</strong> {BUSINESS_INFO.name}
              </li>
              <li>
                <strong>Office:</strong> {BUSINESS_INFO.address}
              </li>
              <li>
                <strong>GSTIN:</strong> {BUSINESS_INFO.gstin}
              </li>
              <li>
                <strong>Email:</strong>{' '}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="underline decoration-[#111827]/25 underline-offset-4 hover:text-[#C2410C]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <strong>Phone / WhatsApp:</strong>{' '}
                {BUSINESS_INFO.phones.map((phone) => phone.display).join(' · ')}
              </li>
            </ul>
          </section>

          <section aria-labelledby="privacy-collect">
            <h2 id="privacy-collect" className={SECTION_HEADING}>
              Information we collect
            </h2>
            <p className="mt-3">
              We only collect the information you choose to give us through the forms on this
              website:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <strong>Site-visit request form:</strong> your name, phone / WhatsApp number,
                optional email address, site location (service region), space type, scope of work,
                and any project brief you add.
              </li>
              <li>
                <strong>&ldquo;Get a callback&rdquo; form on project photos:</strong> your phone /
                WhatsApp number, optional name, and the project you were viewing.
              </li>
              <li>
                <strong>Enquiry context:</strong> the page you submitted from, referral and
                campaign parameters in the page address (UTM values), the time of submission, and a
                record that you agreed to be contacted.
              </li>
              <li>
                <strong>Technical data:</strong> our hosting provider may process standard server
                logs (such as IP address, browser type and timestamps) to deliver the site, keep it
                secure and prevent abuse.
              </li>
            </ul>
            <p className="mt-3">
              We do not ask you to create an account, and we do not collect payment details through
              this website.
            </p>
          </section>

          <section aria-labelledby="privacy-use">
            <h2 id="privacy-use" className={SECTION_HEADING}>
              How we use your information
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                To contact you about your enquiry — by phone call, WhatsApp or email — and to
                arrange a site visit or estimate.
              </li>
              <li>
                To understand what you are looking for, so the right person can follow up with
                relevant information about our services.
              </li>
              <li>
                To keep a record of your enquiry so we can respond accurately and avoid duplicate
                or spam submissions.
              </li>
            </ul>
            <p className="mt-3">
              We do not sell, rent or trade your personal information, and we do not use it for
              unrelated marketing. We only add you to our WhatsApp or call list for the enquiry you
              sent us.
            </p>
          </section>

          <section aria-labelledby="privacy-consent">
            <h2 id="privacy-consent" className={SECTION_HEADING}>
              Consent and legal basis
            </h2>
            <p className="mt-3">
              When you submit a form, you consent to NJS Infra Projects contacting you about your
              enquiry as described in this policy. We handle your personal data in line with
              applicable Indian law, including the Digital Personal Data Protection Act, 2023. You
              can withdraw your consent at any time by contacting us using the details above; we
              will then stop contacting you and delete your enquiry details unless we are required
              to keep them by law.
            </p>
          </section>

          <section aria-labelledby="privacy-storage">
            <h2 id="privacy-storage" className={SECTION_HEADING}>
              Where your information is stored and who can see it
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                Form submissions are sent through our website server and saved to a private{' '}
                <strong>Google Sheets</strong> spreadsheet in the business&apos;s Google account,
                with an alert email sent to the business&apos;s Gmail inbox.
              </li>
              <li>
                Our website and form-processing endpoint are hosted on <strong>Vercel</strong>.
                Google and Vercel act as service providers processing this data on our behalf.
              </li>
              <li>
                Access is restricted to authorised NJS Infra Projects team members. We use
                reasonable technical and organisational safeguards to protect your information.
              </li>
            </ul>
          </section>

          <section aria-labelledby="privacy-retention">
            <h2 id="privacy-retention" className={SECTION_HEADING}>
              How long we keep it
            </h2>
            <p className="mt-3">
              We keep enquiry details for up to <strong>12 months</strong> after our last
              communication with you, or longer if you become a client so we can service your
              project and meet accounting or legal obligations. After that we delete or anonymise
              the information. You can ask us to delete your enquiry details earlier.
            </p>
          </section>

          <section aria-labelledby="privacy-cookies">
            <h2 id="privacy-cookies" className={SECTION_HEADING}>
              Cookies and analytics
            </h2>
            <p className="mt-3">
              This website does not use advertising cookies or third-party ad trackers. We may use
              privacy-friendly, aggregated analytics (with no phone numbers or email addresses sent
              to analytics tools) to understand which pages are useful; if we start using cookies
              for analytics, we will update this policy and add a notice where required. A small
              browser preference is stored on your device if you dismiss the callback offer so it
              stays hidden for seven days.
            </p>
          </section>

          <section aria-labelledby="privacy-rights">
            <h2 id="privacy-rights" className={SECTION_HEADING}>
              Your rights
            </h2>
            <p className="mt-3">
              Subject to applicable law, you can ask us to:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>confirm what personal information we hold about you and give you a copy;</li>
              <li>correct information that is inaccurate or out of date;</li>
              <li>delete your information or withdraw your consent to be contacted;</li>
              <li>stop using your information for any purpose other than your enquiry.</li>
            </ul>
            <p className="mt-3">
              To make a request, email{' '}
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="underline decoration-[#111827]/25 underline-offset-4 hover:text-[#C2410C]"
              >
                {BUSINESS_INFO.email}
              </a>{' '}
              or call{' '}
              <a
                href={BUSINESS_INFO.phones[0].href}
                className="underline decoration-[#111827]/25 underline-offset-4 hover:text-[#C2410C]"
              >
                {BUSINESS_INFO.phones[0].display}
              </a>
              . We may ask you to verify your phone number or email so we do not disclose your
              details to someone else.
            </p>
          </section>

          <section aria-labelledby="privacy-links">
            <h2 id="privacy-links" className={SECTION_HEADING}>
              Other websites
            </h2>
            <p className="mt-3">
              Our website links to our Instagram profile and may allow you to open WhatsApp. Those
              services are operated by third parties under their own privacy policies, and this
              policy does not cover them.
            </p>
          </section>

          <section aria-labelledby="privacy-changes">
            <h2 id="privacy-changes" className={SECTION_HEADING}>
              Changes to this policy
            </h2>
            <p className="mt-3">
              We may update this policy when our website or practices change. The effective date at
              the top of this page will show when it was last revised.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
