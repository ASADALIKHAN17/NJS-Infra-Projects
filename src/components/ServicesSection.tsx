"use client";

import {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICE_DISCIPLINES, ServiceDiscipline} from '../data/businessData';
import {ResilientImage} from './ResilientImage';

export type ScopeSelection =
  | 'Full Turnkey Solution'
  | 'Civil & Interior Finishing Work'
  | 'Furniture & Carpentry Work'
  | 'Electrical & MEP Work';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (scope: ScopeSelection, spaceType: 'Residential' | 'Commercial') => void;
}

const SCOPE_MAP: Record<ServiceDiscipline['id'], ScopeSelection> = {
  civil: 'Civil & Interior Finishing Work',
  carpentry: 'Furniture & Carpentry Work',
  mep: 'Electrical & MEP Work',
};

export function ServicesSection({onSelectServiceForInquiry}: ServicesSectionProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<'all' | ServiceDiscipline['id']>('all');
  const [spaceType, setSpaceType] = useState<'Residential' | 'Commercial'>('Residential');

  const visibleDisciplines =
    selectedDiscipline === 'all'
      ? SERVICE_DISCIPLINES
      : SERVICE_DISCIPLINES.filter((d) => d.id === selectedDiscipline);

  return (
    <section id="services" className="border-b border-[#111827]/10 bg-white scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-8 border-b border-[#111827]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C2410C]">Detailed Service Breakdown</p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Three integrated disciplines engineered under a single contract.
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filter by space type"
              className="inline-flex items-center rounded-md border border-[#111827]/15 bg-[#F8FAFC] p-1"
            >
              {(['Residential', 'Commercial'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSpaceType(mode)}
                  className={`min-h-[36px] rounded px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    spaceType === mode
                      ? 'bg-[#C2410C] text-white'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter service disciplines"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDiscipline === 'all'}
            onClick={() => setSelectedDiscipline('all')}
            className={`min-h-[40px] rounded-md border px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              selectedDiscipline === 'all'
                ? 'border-[#C2410C] bg-[#C2410C] text-white'
                : 'border-[#111827]/15 bg-[#F8FAFC] text-[#374151] hover:border-[#C2410C]/45 hover:text-[#111827]'
            }`}
          >
            All Disciplines (03)
          </button>

          {SERVICE_DISCIPLINES.map((discipline) => {
            const isSelected = selectedDiscipline === discipline.id;
            return (
              <button
                key={discipline.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedDiscipline(discipline.id)}
                className={`min-h-[40px] rounded-md border px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-[#C2410C] bg-[#C2410C] text-white'
                    : 'border-[#111827]/15 bg-[#F8FAFC] text-[#374151] hover:border-[#C2410C]/45 hover:text-[#111827]'
                }`}
              >
                {discipline.index}. {discipline.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="mt-10 space-y-8">
          {visibleDisciplines.map((discipline, idx) => {
            const reverseMedia = selectedDiscipline === 'all' && idx % 2 === 1;
            const contextNote =
              spaceType === 'Residential'
                ? discipline.residentialFocus
                : discipline.commercialFocus;

            return (
              <article
                key={discipline.id}
                id={discipline.id}
                className="grid scroll-mt-24 grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[#111827]/10 bg-white lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    reverseMedia ? 'lg:order-2' : 'lg:order-1'
                  } bg-[#F3F4F6]`}
                >
                  <div className="relative aspect-[4/3] h-full w-full overflow-hidden lg:aspect-auto">
                    <ResilientImage
                      src={discipline.imagePath}
                      alt={discipline.imageAlt}
                      fallbackTitle={discipline.title}
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                    reverseMedia ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#111827]/10 pb-4">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-[#111827]">
                        <span className="mr-2 font-mono text-lg tabular-nums text-[#C2410C]">
                          {discipline.index}.
                        </span>
                        {discipline.title}
                      </h3>
                      <span className="hidden text-xs font-medium text-[#6B7280] sm:inline whitespace-nowrap shrink-0">
                        {spaceType} Scope
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:text-base">
                      {discipline.summary}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs font-medium text-[#6B7280]">
                        Executed Works & Specifications
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                        {discipline.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 border-b border-[#111827]/8 pb-2 text-sm text-[#111827]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                              strokeWidth={2}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-md border border-[#111827]/10 bg-[#F8FAFC] p-4">
                      <p className="text-xs font-medium text-[#C2410C]">
                        {spaceType} Application
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#374151]">
                        {contextNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#111827]/10 pt-5">
                    <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                      {discipline.deliverables.length} Core Deliverables Included
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectServiceForInquiry(SCOPE_MAP[discipline.id], spaceType)
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#C2410C] bg-white px-4 py-2 text-xs font-medium text-[#C2410C] transition-colors duration-150 hover:bg-[#C2410C] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Inquire About {discipline.shortTitle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
