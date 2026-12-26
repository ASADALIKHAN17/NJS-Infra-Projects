"use client";

import {ArrowRight} from 'lucide-react';
import {BUSINESS_INFO, HERO_IMAGE, KEY_CAPABILITIES} from '../data/businessData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onRequestSiteVisit: () => void;
}

export function HeroSection({onRequestSiteVisit}: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#111827]/10 bg-white">
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div>
              <p className="text-sm font-medium text-[#C2410C]">
                Dombivli <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> Thane{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> Kalyan{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> Navi Mumbai{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#9CA3AF]">·</span> MMR
              </p>

              <h1
                className="mt-5 font-display font-semibold tracking-tight text-[#111827] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {BUSINESS_INFO.tagline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#374151] sm:text-lg">
                Integrated turnkey civil and interior contracting for residential and commercial spaces.
                We manage structural work, custom carpentry, electrical, and MEP under one accountable roof.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onRequestSiteVisit}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#C2410C] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#9A3412] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Schedule a Site Visit</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#111827] underline decoration-[#C2410C]/45 underline-offset-4 transition-colors duration-150 hover:text-[#C2410C] hover:decoration-[#C2410C] whitespace-nowrap shrink-0"
              >
                Explore Scope of Work
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-lg border border-[#111827]/10 bg-[#F3F4F6] sm:min-h-[380px] lg:min-h-[440px]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="NJS Infra Projects — Turnkey Interior Craftsmanship"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-cover lg:h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-white/95">
                  Single-Point Turnkey Delivery <span aria-hidden="true" className="mx-1.5 text-[#FB923C]">·</span>{' '}
                  Civil, Carpentry & MEP Execution
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-[#111827]/10 rounded-lg border border-[#111827]/10 bg-[#F8FAFC] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {KEY_CAPABILITIES.map((item) => (
            <div key={item.index} className="p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[#6B7280]">{item.label}</span>
                <span className="font-mono text-xs tabular-nums text-[#C2410C]">{item.index}</span>
              </div>
              <p className="mt-2 font-display text-base font-semibold tracking-tight text-[#111827]">
                {item.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-[#4B5563]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
