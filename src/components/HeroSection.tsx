import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_IMAGES } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] bg-light-primary-container text-light-on-primary overflow-hidden flex flex-col justify-between pt-8 pb-0"
    >
      {/* Top Micro Editorial Metadata */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 md:px-8 flex flex-wrap items-center justify-between gap-4">
        <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary/90">
          PARIS / FRANCE
        </span>
        <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary/90">
          FASHION &amp; COMMUNICATION
        </span>
        <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary/90">
          SELECTED WORKS / 2025—2026
        </span>
      </div>

      {/* Layered Campaign Composition: Floating Photos + Massive Cropped Typography */}
      <div className="relative max-w-7xl w-full mx-auto px-4 md:px-8 py-8 md:py-12 flex-1 flex flex-col justify-center">
        {/* Floating Asymmetrical Photos Layer */}
        <div className="relative z-20 grid grid-cols-12 items-center gap-4">
          {/* Left Floating Image (smaller asymmetrical) */}
          <div className="col-span-4 md:col-span-3 self-start pt-4 anim-photo-2 hidden sm:block">
            <div className="aspect-[4/3] overflow-hidden border border-light-on-primary/25 bg-light-primary group">
              <EditorialImage
                src={PORTFOLIO_IMAGES.annaShot1}
                alt="Parisian editorial fashion movement"
                fallbackLabel="01 / Image & Direction"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <span className="mt-2 block font-label text-xs tracking-wider uppercase text-light-on-primary/75">
              01 / IMAGE &amp; DIRECTION
            </span>
          </div>

          {/* Center Hero Campaign Image (compact proportion above masthead) */}
          <div className="col-span-12 sm:col-span-4 md:col-span-4 md:col-start-5 anim-photo-1 flex justify-center">
            <div className="w-full max-w-[180px] sm:max-w-[200px] md:max-w-[220px] aspect-[3/4] overflow-hidden border border-light-on-primary/30 bg-light-primary group relative">
              <EditorialImage
                src={PORTFOLIO_IMAGES.yohjiCenterHero}
                alt="Yohji Yamamoto Paris runway look"
                fallbackLabel="Polly Lemerle"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right Floating Image + Editorial Tag */}
          <div className="col-span-12 sm:col-span-4 md:col-span-3 md:col-start-10 self-start flex flex-col gap-4 anim-photo-3">
            <div className="aspect-[4/3] overflow-hidden border border-light-on-primary/25 bg-light-primary group hidden md:block">
              <EditorialImage
                src={PORTFOLIO_IMAGES.runwayBackstage}
                alt="Backstage fashion week atmosphere"
                fallbackLabel="Runway Backstage"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="border-t border-light-on-primary/30 pt-3">
              <p className="font-body text-sm leading-[21px] text-light-on-primary/90">
                Exploring the intersection of fashion, luxury, image and communication in Paris.
              </p>
              <a
                href="#projects"
                data-cursor="VIEW"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-light-surface text-light-on-surface px-5 py-2.5 font-label text-xs tracking-wider uppercase hover:bg-light-inverse-surface hover:text-light-inverse-on-surface transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Portfolio</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Massive Display Typography Positioned Cleanly Below Photographs */}
        <div className="relative z-20 mt-6 md:mt-8 pointer-events-none select-none overflow-hidden">
          <h1 className="anim-hero-type hero-masthead-text font-display uppercase text-light-on-primary text-center whitespace-nowrap">
            POLLY LEMERLE
          </h1>
        </div>
      </div>

      {/* Kinetic Marquee Band */}
      <div className="relative z-20 bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-on-primary/20 py-3 overflow-hidden">
        <div className="marquee-track font-display text-[28px] leading-[30px] uppercase tracking-wider">
          <span className="px-6">
            FASHION · IMAGE · CREATIVE · PORTFOLIO · POLLY LEMERLE · PARIS · LUXURY · COMMUNICATION ·
          </span>
          <span className="px-6" aria-hidden="true">
            FASHION · IMAGE · CREATIVE · PORTFOLIO · POLLY LEMERLE · PARIS · LUXURY · COMMUNICATION ·
          </span>
        </div>
      </div>
    </section>
  );
}
