import { EDUCATION_LIST } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-light-surface text-light-on-surface overflow-hidden border-b border-light-outline-variant"
    >
      {/* Giant Editorial Typography Band */}
      <div className="pointer-events-none select-none overflow-hidden mb-10">
        <p className="editorial-band-text font-display uppercase text-light-primary-container whitespace-nowrap">
          FASHION · IMAGE · PARIS
        </p>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Profile Summary & Interests Column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-primary-container block mb-2">
              02 / Profile
            </span>
            <h2 className="font-display text-[36px] leading-[36px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-on-surface">
              About Me
            </h2>
          </div>

          <p className="font-title text-xl leading-[28px] font-medium text-light-on-surface text-pretty">
            Based in Paris, I am passionate about fashion, luxury, creative direction and brand
            communication. Through my professional experiences, I have developed an interest in
            fashion imagery, editorial storytelling, events and the world of luxury brands.
          </p>

          <div className="bg-light-primary-container text-light-on-primary p-5">
            <span className="font-label text-xs tracking-wider uppercase text-light-on-primary-container block mb-1">
              Interests
            </span>
            <p className="font-title text-base font-medium uppercase tracking-widest">
              LUXURY — FASHION — MUSIC — TRAVEL
            </p>
          </div>
        </div>

        {/* Education Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between border-b border-light-on-surface pb-3 mb-2">
            <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-surface">
              Education &amp; Academic Background
            </span>
            <span className="font-label text-xs tracking-wider uppercase text-light-primary-container">
              Paris · Florence · London
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-outline-variant">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.institution}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
              >
                <span
                  className={`sm:col-span-4 font-label text-xs tracking-wider uppercase tabular-nums ${
                    edu.highlight
                      ? 'text-light-primary-container font-bold'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {edu.period}
                </span>
                <div className="sm:col-span-8">
                  <h3 className="font-title text-base font-medium text-light-on-surface">
                    {edu.institution}
                  </h3>
                  <p className="font-body text-sm leading-[21px] text-light-on-surface-variant">
                    {edu.program}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
