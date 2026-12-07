import { SKILLS_COLUMNS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-light-surface text-light-on-surface border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-12">
          <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-primary-container block mb-2">
            04 / Capabilities
          </span>
          <h2 className="font-display text-[36px] leading-[36px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-on-surface">
            Skills &amp; Languages
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {SKILLS_COLUMNS.map((col) => (
            <div key={col.title} className="border-t-2 border-light-on-surface pt-5">
              <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-primary-container block mb-4">
                {col.title}
              </span>
              <ul className="flex flex-col gap-2.5 font-title text-base font-medium text-light-on-surface">
                {col.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
