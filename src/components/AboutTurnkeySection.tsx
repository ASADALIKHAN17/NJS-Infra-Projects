import {useState} from 'react';
import {BUSINESS_INFO, EXECUTION_STAGES} from '../data/businessData';

export function AboutTurnkeySection() {
  const [activeStageId, setActiveStageId] = useState<string>(EXECUTION_STAGES[0].id);

  const activeStage =
    EXECUTION_STAGES.find((stage) => stage.id === activeStageId) ?? EXECUTION_STAGES[0];

  return (
    <section id="about" className="border-b border-[#111827]/10 bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#C2410C]">About NJS Infra Projects</p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              One accountable partner from structural work to handover.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#374151]">
              {BUSINESS_INFO.aboutOverview}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#111827]/10 pt-6">
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Base Operations</p>
                <p className="mt-1 font-display text-base font-semibold text-[#111827]">
                  Dombivli & Mumbai
                </p>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Serving Dombivli, Thane, Kalyan, Navi Mumbai & MMR
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280]">Contracting Scope</p>
                <p className="mt-1 font-display text-base font-semibold text-[#111827]">
                  Turnkey Contracting
                </p>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Residential apartments, villas, offices & commercial spaces
                </p>
              </div>
            </div>
          </div>

          <div id="process" className="lg:col-span-7 scroll-mt-24">
            <div className="rounded-lg border border-[#111827]/10 bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#111827]/10 pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    Single-Point Turnkey Workflow
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#111827]">
                    How We Sequence Every Site
                  </h3>
                </div>
                <p className="text-xs text-[#4B5563]">Select a stage to inspect trade coordination</p>
              </div>

              <div
                role="tablist"
                aria-label="Turnkey execution stages"
                className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {EXECUTION_STAGES.map((stage) => {
                  const isActive = stage.id === activeStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStageId(stage.id)}
                      className={`flex flex-col items-start rounded-md border px-3.5 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#C2410C] bg-[#C2410C] text-white'
                          : 'border-[#111827]/10 bg-[#F8FAFC] text-[#374151] hover:border-[#C2410C]/45 hover:text-[#111827]'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? 'text-[#FFEDD5]' : 'text-[#C2410C]'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <span className="mt-1 text-sm font-medium leading-snug">
                        {stage.title.split(' ')[0]} {stage.title.split(' ')[1]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* All stages stay in the DOM (inactive ones are hidden) so crawlers can read every stage. */}
              {EXECUTION_STAGES.map((stage) => {
                const isActive = stage.id === activeStage.id;
                return (
                  <div
                    key={stage.id}
                    role="tabpanel"
                    hidden={!isActive}
                    className={`mt-6 rounded-md border border-[#111827]/10 bg-[#F8FAFC] p-6 ${
                      isActive ? '' : 'hidden'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-[#111827]">
                        {stage.step}: {stage.title}
                      </h4>
                      <span className="text-xs font-medium text-[#C2410C]">
                        {stage.tradesCoordinated}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#374151] sm:text-base">
                      {stage.description}
                    </p>

                    <div className="mt-5 border-t border-[#111827]/10 pt-4">
                      <p className="text-xs font-medium text-[#6B7280]">Why This Matters</p>
                      <p className="mt-1 text-sm font-medium text-[#111827]">
                        {stage.clientBenefit}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
