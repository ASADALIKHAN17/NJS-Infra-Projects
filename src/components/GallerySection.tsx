"use client";

import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GalleryCategory, GalleryProject, PROJECT_GALLERY} from '../data/businessData';
import {ResilientImage} from './ResilientImage';
import {ProjectCallbackBar} from './ProjectCallbackBar';

interface GallerySectionProps {
  onRequestSiteVisit: () => void;
}

const FILTER_OPTIONS: Array<'All' | GalleryCategory> = [
  'All',
  'Residential Interiors',
  'Healthcare & Clinical',
  'Retail & Hospitality',
  'Office Interiors',
];

export function GallerySection({onRequestSiteVisit}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxProject, setLightboxProject] = useState<GalleryProject | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECT_GALLERY
      : PROJECT_GALLERY.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!lightboxProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxProject(null);
      } else if (event.key === 'ArrowRight') {
        const currentIndex = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
        if (currentIndex !== -1) {
          const nextIndex = (currentIndex + 1) % filteredProjects.length;
          setLightboxProject(filteredProjects[nextIndex]);
        }
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
        if (currentIndex !== -1) {
          const prevIndex =
            (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
          setLightboxProject(filteredProjects[prevIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxProject, filteredProjects]);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxProject || filteredProjects.length === 0) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === lightboxProject.id);
    if (currentIndex === -1) return;
    const targetIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredProjects.length
        : (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
    setLightboxProject(filteredProjects[targetIndex]);
  };

  return (
    <section id="projects" className="border-b border-[#111827]/10 bg-[#F8FAFC] scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-8 border-b border-[#111827]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#C2410C]">Completed Works & Site Proof</p>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
              style={{textWrap: 'balance'}}
            >
              Executed civil, carpentry, and turnkey interiors across real client sites.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter completed projects"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECT_GALLERY.length
                  : PROJECT_GALLERY.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-md border px-4 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#C2410C] bg-[#C2410C] text-white'
                      : 'border-[#111827]/15 bg-white text-[#374151] hover:border-[#C2410C]/45 hover:text-[#111827]'
                  }`}
                >
                  {category} ({String(count).padStart(2, '0')})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#111827]/10 bg-white transition-colors duration-150 hover:border-[#C2410C]/45"
            >
              <button
                type="button"
                onClick={() => setLightboxProject(project)}
                aria-label={`Inspect ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5E7EB] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
              >
                <ResilientImage
                  src={project.imagePath}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#111827]/75 via-[#111827]/25 to-transparent px-3.5 py-2.5 opacity-95">
                  <span className="font-mono text-xs tabular-nums text-white/90">
                    {project.index}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white">
                    <Expand className="h-3.5 w-3.5" />
                    <span>Inspect</span>
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#C2410C]">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-[#111827] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                    {project.highlights}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#111827]/8 pt-3 text-xs font-medium text-[#6B7280]">
                  {project.scopeSummary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-[#111827]/10 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#111827]">
              Planning a residential renovation or commercial fit-out?
            </h3>
            <p className="mt-1 text-sm text-[#4B5563]">
              Book an on-site engineering inspection anywhere across Dombivli, Thane, Kalyan, Navi
              Mumbai, and MMR.
            </p>
          </div>
          <button
            type="button"
            onClick={onRequestSiteVisit}
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#C2410C] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#9A3412] cursor-pointer whitespace-nowrap shrink-0"
          >
            Schedule Site Inspection
          </button>
        </div>
      </div>

      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/90 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto rounded-lg border border-white/15 bg-white"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#111827]/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#C2410C]">
                  {lightboxProject.index} · {lightboxProject.category}
                </p>
                <h3 className="truncate font-display text-lg font-semibold text-[#111827]">
                  {lightboxProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#111827]/15 text-[#111827] transition-colors hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-[#111827]">
              <div className="relative aspect-[4/3] max-h-[38vh] w-full overflow-hidden sm:max-h-[42vh]">
                <ResilientImage
                  src={lightboxProject.imagePath}
                  alt={lightboxProject.imageAlt}
                  fallbackTitle={lightboxProject.title}
                  sizes="(min-width: 1024px) 896px, 100vw"
                  className="h-full w-full object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => navigateLightbox('prev')}
                aria-label="Previous project image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/90 text-[#111827] transition-colors hover:bg-[#C2410C] hover:text-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => navigateLightbox('next')}
                aria-label="Next project image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-md bg-white/90 text-[#111827] transition-colors hover:bg-[#C2410C] hover:text-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-[#111827]/10 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-sm text-[#374151]">{lightboxProject.highlights}</p>
                <p className="mt-1 text-xs font-medium text-[#6B7280]">
                  {lightboxProject.scopeSummary}
                </p>
              </div>
            </div>

            <ProjectCallbackBar key={lightboxProject.id} project={lightboxProject} />
          </div>
        </div>
      )}
    </section>
  );
}
