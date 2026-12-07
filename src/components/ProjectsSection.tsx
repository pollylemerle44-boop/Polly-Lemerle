import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'ALL', label: 'All Works' },
  { id: 'SHOOTING', label: 'Shooting' },
  { id: 'RUNWAY', label: 'Runway' },
  { id: 'BRAND', label: 'Brand' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('ALL');

  const visibleProjects =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-light-surface text-light-on-surface border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Oversized Editorial Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-light-on-surface/20">
          <div>
            <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-primary-container block mb-1">
              /SELECTED WORKS — 2025—2026/
            </span>
            <h2 className="font-display text-[36px] leading-[36px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-on-surface">
              CREATIVE PORTFOLIO
            </h2>
          </div>

          <div className="max-w-sm flex flex-col gap-4">
            <p className="font-body text-sm leading-[21px] text-light-on-surface-variant">
              DECODE THE STATEMENT. FASHION SHOOTING, RUNWAY BACKSTAGE &amp; BRAND IDENTITY.
            </p>
            {/* Interactive Discipline Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter creative portfolio projects"
              className="flex flex-wrap items-center gap-1.5"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 font-label text-xs uppercase tracking-wider border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-light-primary-container text-light-on-primary border-light-primary-container'
                        : 'bg-transparent text-light-on-surface-variant border-light-outline-variant hover:border-light-on-surface hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Campaign Strip */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            visibleProjects.length === 1
              ? 'lg:grid-cols-2'
              : visibleProjects.length <= 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-4'
          } gap-4`}
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              data-cursor={project.cursorLabel}
              className="group border border-light-outline-variant bg-light-surface-container-low flex flex-col transition-colors hover:border-light-on-surface"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="text-left w-full flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container"
              >
                {project.brandShowcase ? (
                  <div className="w-full aspect-[3/4] overflow-hidden relative bg-white flex flex-col divide-y divide-light-outline-variant">
                    <div
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 font-label text-xs tracking-wider uppercase ${
                        project.badgeStyle === 'burgundy'
                          ? 'bg-light-primary-container text-light-on-primary'
                          : 'bg-light-inverse-surface text-light-inverse-on-surface'
                      }`}
                    >
                      {project.indexLabel}
                    </div>
                    {project.brandShowcase.map((brand) => (
                      <div
                        key={brand.name}
                        className="flex-1 flex items-center justify-center p-8 bg-white"
                      >
                        <EditorialImage
                          src={brand.logo}
                          alt={`${brand.name} logo`}
                          fallbackLabel={brand.name}
                          fallbackTone="cream"
                          className="max-h-24 w-auto max-w-[78%] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    className={`w-full aspect-[3/4] overflow-hidden relative ${
                      project.badgeStyle === 'burgundy'
                        ? 'bg-light-primary-container'
                        : 'bg-light-inverse-surface'
                    }`}
                  >
                    <EditorialImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      fallbackLabel={project.title}
                      fallbackTone={project.badgeStyle === 'burgundy' ? 'burgundy' : 'obsidian'}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className={`absolute top-3 left-3 px-2.5 py-1 font-label text-xs tracking-wider uppercase ${
                        project.badgeStyle === 'burgundy'
                          ? 'bg-light-primary-container text-light-on-primary'
                          : 'bg-light-inverse-surface text-light-inverse-on-surface'
                      }`}
                    >
                      {project.indexLabel}
                    </div>
                  </div>
                )}

                <div className="p-4 flex items-center justify-between gap-2 w-full">
                  <div className="min-w-0">
                    <h3 className="font-headline text-[28px] leading-[30px] uppercase text-light-on-surface truncate">
                      {project.title}
                    </h3>
                    <span className="font-label text-xs tracking-wider uppercase text-light-on-surface-variant block mt-0.5">
                      {project.subtitle}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-light-on-surface shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>

              {project.brandShowcase && (
                <div className="px-4 pb-4 pt-2 border-t border-light-outline-variant flex flex-wrap items-center gap-3">
                  {project.brandShowcase.map((brand) => (
                    <a
                      key={brand.name}
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-light-primary-container hover:text-light-on-surface underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{brand.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
