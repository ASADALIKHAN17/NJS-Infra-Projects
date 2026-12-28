"use client";

import {useState} from 'react';
import Image from 'next/image';
import {Menu, X} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessData';

interface HeaderProps {
  onRequestSiteVisit: () => void;
}

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Areas', href: '#areas'},
  {label: 'Process', href: '#process'},
  {label: 'Projects', href: '#projects'},
  {label: 'FAQ', href: '#faq'},
  {label: 'Contact', href: '#contact'},
];

export function Header({onRequestSiteVisit}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onRequestSiteVisit();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#111827]/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
        <a
          href="#top"
          aria-label={`${BUSINESS_INFO.name} — back to top`}
          className="shrink-0"
        >
          <Image
            src="/brand/njs-logo-full.png"
            alt={`${BUSINESS_INFO.name} — turnkey civil and interior contractor`}
            width={786}
            height={300}
            priority
            className="h-10 w-auto sm:h-11 lg:h-12"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-5 lg:gap-6 xl:gap-8 text-sm font-medium text-[#4B5563]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors duration-150 hover:text-[#111827] hover:underline hover:decoration-[#C2410C] hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#C2410C] px-5 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#9A3412] cursor-pointer whitespace-nowrap shrink-0"
          >
            Request Site Visit
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#111827]/15 text-[#111827] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#111827]/10 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNavClick}
                className="py-2 text-base font-medium text-[#111827] border-b border-[#111827]/8"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9A3412] cursor-pointer"
            >
              Request Site Visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
