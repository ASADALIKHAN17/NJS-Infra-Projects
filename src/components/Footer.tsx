import Image from 'next/image';
import {BUSINESS_INFO} from '../data/businessData';

export function Footer() {
  return (
    <footer className="border-t border-[#111827]/10 bg-white">
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
        <div className="grid grid-cols-1 gap-8 border-b border-[#111827]/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src="/brand/njs-logo-full.png"
              alt={BUSINESS_INFO.name}
              width={786}
              height={300}
              className="h-12 w-auto"
            />
            <p className="mt-3 text-sm font-medium text-[#C2410C]">{BUSINESS_INFO.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4B5563]">
              {BUSINESS_INFO.address}
            </p>
            <p className="mt-2 text-xs text-[#6B7280]">
              GSTIN:{' '}
              <span className="font-mono tracking-tight text-[#374151]">
                {BUSINESS_INFO.gstin}
              </span>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#6B7280]">Navigation</p>
            <ul className="mt-3 space-y-2 text-sm text-[#374151]">
              <li>
                <a href="/#about" className="hover:text-[#C2410C] hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#services" className="hover:text-[#C2410C] hover:underline">
                  Service Breakdown
                </a>
              </li>
              <li>
                <a href="/#areas" className="hover:text-[#C2410C] hover:underline">
                  Areas We Serve
                </a>
              </li>
              <li>
                <a href="/#process" className="hover:text-[#C2410C] hover:underline">
                  Turnkey Workflow
                </a>
              </li>
              <li>
                <a href="/#projects" className="hover:text-[#C2410C] hover:underline">
                  Completed Projects
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-[#C2410C] hover:underline">
                  FAQs
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-[#C2410C] hover:underline">
                  Request Site Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#6B7280]">Direct Channels</p>
            <ul className="mt-3 space-y-2 text-sm text-[#374151]">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="font-mono tabular-nums hover:text-[#C2410C] hover:underline"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#C2410C] hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C2410C] hover:underline"
                >
                  Instagram: {BUSINESS_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>Dombivli · Thane · Kalyan · Navi Mumbai · MMR</p>
            <a href="/privacy" className="hover:text-[#C2410C] hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
