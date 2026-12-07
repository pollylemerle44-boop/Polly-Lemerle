import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  // Reset slide when switching project
  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  // Keyboard navigation & ESC close
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % project.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveSlide(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const currentFrame = project.gallery[activeSlide] || project.gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-light-scrim/85 overflow-y-auto p-4 md:p-10 flex items-start justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl my-auto bg-light-surface text-light-on-surface p-6 md:p-10 border border-light-on-surface"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-5 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-label text-xs uppercase tracking-wider text-light-primary-container mb-1">
              <span>{project.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h3
              id="case-study-modal-title"
              className="font-display text-[32px] leading-[34px] md:text-[48px] md:leading-[48px] uppercase text-light-on-surface"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-11 h-11 rounded-full border border-light-on-surface flex items-center justify-center hover:bg-light-primary-container hover:text-light-on-primary transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Stage: Brand Logo Showcase vs Photo Gallery */}
        {project.brandShowcase ? (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.brandShowcase.map((brand) => (
              <div
                key={brand.name}
                className="border border-light-outline-variant bg-white flex flex-col justify-between"
              >
                <div className="aspect-[16/10] flex items-center justify-center p-10 bg-white">
                  <EditorialImage
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fallbackLabel={brand.name}
                    fallbackTone="cream"
                    className="max-h-32 w-auto max-w-[80%] object-contain"
                  />
                </div>
                <div className="p-4 border-t border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-headline text-xl uppercase text-light-on-surface">
                      {brand.name}
                    </h4>
                    <p className="font-label text-xs uppercase tracking-wider text-light-on-surface-variant truncate">
                      {brand.caption}
                    </p>
                  </div>
                  <a
                    href={brand.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-light-primary-container text-light-on-primary px-4 py-2 font-label text-xs uppercase tracking-wider hover:bg-light-inverse-surface transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mb-8">
            <div className="aspect-[16/10] bg-light-inverse-surface overflow-hidden border border-light-outline-variant relative">
              <EditorialImage
                src={currentFrame.src}
                alt={currentFrame.alt}
                fallbackLabel={project.title}
                fallbackTone="obsidian"
                className="w-full h-full object-contain"
              />
              {project.gallery.length > 1 && (
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveSlide(
                        (prev) =>
                          (prev - 1 + project.gallery.length) % project.gallery.length
                      )
                    }
                    className="w-10 h-10 bg-light-inverse-surface/90 text-light-inverse-on-surface flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveSlide((prev) => (prev + 1) % project.gallery.length)
                    }
                    className="w-10 h-10 bg-light-inverse-surface/90 text-light-inverse-on-surface flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <p className="font-label text-xs uppercase tracking-wider text-light-on-surface-variant">
                {currentFrame.caption}
              </p>
              {project.gallery.length > 1 && (
                <div className="flex flex-wrap items-center gap-2">
                  {project.gallery.map((frame, idx) => (
                    <button
                      key={frame.caption}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`w-16 aspect-[4/3] overflow-hidden border-2 transition-colors cursor-pointer ${
                        activeSlide === idx
                          ? 'border-light-primary-container'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <EditorialImage
                        src={frame.src}
                        alt={frame.alt}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Editorial Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-light-outline-variant pt-6">
          <div className="md:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-light-primary-container">
              Project Overview
            </span>
            <p className="font-body text-base leading-[24px] text-light-on-surface">
              {project.summary}
            </p>
            <div>
              <span className="font-label text-xs uppercase tracking-wider text-light-on-surface-variant block mb-2">
                Role &amp; Key Contributions
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-body text-sm text-light-on-surface-variant">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-light-primary-container font-bold">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-5 bg-light-surface-container-low p-5 border border-light-outline-variant flex flex-col gap-3">
            <span className="font-label text-xs font-bold uppercase tracking-wider text-light-primary-container">
              Credits &amp; Scope
            </span>
            <div className="divide-y divide-light-outline-variant">
              <div className="py-2.5 flex justify-between gap-4">
                <span className="font-label text-xs uppercase text-light-on-surface-variant">
                  Role
                </span>
                <span className="font-body text-sm font-medium text-right">
                  {project.role}
                </span>
              </div>
              {project.credits.map((credit) => (
                <div key={credit.label} className="py-2.5 flex justify-between gap-4">
                  <span className="font-label text-xs uppercase text-light-on-surface-variant">
                    {credit.label}
                  </span>
                  <span className="font-body text-sm font-medium text-right">
                    {credit.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Switcher */}
        <div className="mt-8 pt-5 border-t border-light-outline-variant flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-wider text-light-on-surface hover:text-light-primary-container transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Prev: {prevProject.title}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-wider text-light-on-surface hover:text-light-primary-container transition-colors cursor-pointer"
          >
            <span>Next: {nextProject.title}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
