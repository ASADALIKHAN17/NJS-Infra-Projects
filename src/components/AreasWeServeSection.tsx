import {Clock, MapPin} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessData';

const SERVICE_AREAS = [
  {
    city: 'Dombivli',
    tag: 'Home base',
    description:
      'Turnkey flat and villa interiors — modular kitchens, wardrobes, false ceilings, tiling and MEP delivered by one accountable team.',
  },
  {
    city: 'Kalyan',
    tag: 'Palava City office',
    description:
      'Civil finishing, custom carpentry and electrical work for apartments, villas and offices across Kalyan and Palava City Phase 2.',
  },
  {
    city: 'Thane',
    tag: 'Residential & commercial',
    description:
      'High-rise apartment interiors and commercial fit-outs, coordinated from structural and civil work to lighting and final handover.',
  },
  {
    city: 'Navi Mumbai',
    tag: 'Workspaces & retail',
    description:
      'Office, clinic and retail fit-outs — modular workstations, partitions, acoustic paneling, false ceilings and concealed MEP.',
  },
  {
    city: 'Mumbai Metropolitan Region',
    tag: 'On request',
    description:
      'Residential and commercial interior contracting across the wider MMR, with site visits scheduled around your location.',
  },
];

export function AreasWeServeSection() {
  return (
    <section id="areas" className="border-b border-[#111827]/10 bg-white scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-[#111827]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C2410C]">Areas We Serve</p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Turnkey contracting across Dombivli, Kalyan, Thane &amp; Navi Mumbai.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Based at Palava City Phase 2, Kalyan–Dombivli, we execute residential and commercial
            projects in Dombivli, Kalyan, Thane and Navi Mumbai — and across the wider Mumbai
            Metropolitan Region.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_AREAS.map((area) => (
            <article
              key={area.city}
              className="rounded-lg border border-[#111827]/10 bg-[#F8FAFC] p-6"
            >
              <div className="flex items-center gap-2 text-[#C2410C]">
                <MapPin className="h-4 w-4" strokeWidth={1.8} />
                <span className="text-xs font-medium uppercase tracking-wide">{area.tag}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#111827]">
                {area.city}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">{area.description}</p>
            </article>
          ))}
        </div>

        <p className="mt-8 flex items-center gap-2 text-sm text-[#4B5563]">
          <Clock className="h-4 w-4 text-[#C2410C]" strokeWidth={1.8} />
          <span>
            Office hours: {BUSINESS_INFO.workingHours.days},{' '}
            {BUSINESS_INFO.workingHours.time} · Site visits by appointment across all service
            areas.
          </span>
        </p>
      </div>
    </section>
  );
}
