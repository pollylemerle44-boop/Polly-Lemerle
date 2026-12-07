import { EXPERIENCE_LIST } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function ExperienceSection() {
  const featured = EXPERIENCE_LIST.find((item) => item.featured);
  const regular = EXPERIENCE_LIST.filter((item) => !item.featured);

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-light-inverse-surface text-light-inverse-on-surface"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-14 border-b border-light-on-primary/20">
          <div>
            <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary-container block mb-2">
              03 / Houses &amp; Roles
            </span>
            <h2 className="font-display text-[36px] leading-[36px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-inverse-on-surface">
              Experience
            </h2>
          </div>
          <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-inverse-on-surface/75 tabular-nums">
            2022 — 2026
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Featured Burgundy Block */}
          {featured && (
            <article className="lg:col-span-12 bg-light-primary-container text-light-on-primary p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <span className="font-label text-xs font-bold tracking-[1.2px] uppercase text-light-on-primary-container">
                  {featured.period}
                </span>
                <h3 className="font-display text-[36px] leading-[36px] md:text-[72px] md:leading-[68px] tracking-[-0.02em] uppercase text-light-on-primary">
                  {featured.company}
                </h3>
                <p className="font-title text-xl font-medium text-light-on-primary/90">
                  {featured.role}
                </p>
                <ul className="flex flex-col gap-2 font-body text-sm leading-[21px] text-light-on-primary/90 list-disc list-inside">
                  {featured.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
              {featured.image && (
                <div className="lg:col-span-5 aspect-[4/3] overflow-hidden bg-light-primary group">
                  <EditorialImage
                    src={featured.image}
                    alt={featured.imageAlt || featured.company}
                    fallbackLabel={featured.company}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              )}
            </article>
          )}

          {/* Other Houses */}
          {regular.map((item, index) => {
            const isOddLast =
              index === regular.length - 1 && regular.length % 2 === 1;
            const spanClass = isOddLast ? 'lg:col-span-12' : 'lg:col-span-6';

            return item.image ? (
              <article
                key={item.id}
                className={`${spanClass} border border-light-on-primary/20 p-6 md:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center`}
              >
                <div className="sm:col-span-5 aspect-[3/4] overflow-hidden bg-light-primary">
                  <EditorialImage
                    src={item.image}
                    alt={item.imageAlt || item.company}
                    fallbackLabel={item.company}
                    fallbackTone="obsidian"
                    className={`w-full h-full object-cover ${
                      item.imagePosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="sm:col-span-7 flex flex-col gap-3">
                  <span className="font-label text-xs tracking-wider uppercase text-light-on-primary-container">
                    {item.period}
                  </span>
                  <h3 className="font-headline text-[28px] leading-[30px] uppercase text-light-inverse-on-surface">
                    {item.company}
                  </h3>
                  <p className="font-body text-sm font-medium text-light-inverse-on-surface/80">
                    {item.role}
                  </p>
                  <ul className="flex flex-col gap-1.5 font-body text-sm leading-[21px] text-light-inverse-on-surface/85 list-disc list-inside">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ) : (
              <article
                key={item.id}
                className={`${spanClass} border border-light-on-primary/20 p-6 md:p-8 flex flex-col justify-center gap-4`}
              >
                <span className="font-label text-xs tracking-wider uppercase text-light-on-primary-container">
                  {item.period}
                </span>
                <h3 className="font-headline text-[30px] leading-[32px] md:text-[48px] md:leading-[48px] tracking-[-0.5px] uppercase text-light-inverse-on-surface">
                  {item.company}
                </h3>
                <p className="font-title text-base font-medium text-light-inverse-on-surface/80">
                  {item.role}
                </p>
                <ul className="flex flex-col gap-2 font-body text-sm leading-[21px] text-light-inverse-on-surface/85 list-disc list-inside">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
