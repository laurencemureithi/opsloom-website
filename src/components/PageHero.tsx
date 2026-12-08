import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface PageHeroProps {
  badge?: string;
  title: ReactNode;
  subtitle?: string;
  cta?: { label: string; to: string; primary?: boolean }[];
}

export default function PageHero({ badge, title, subtitle, cta }: PageHeroProps) {
  return (
    <section className="hero-stage pt-28 sm:pt-36 pb-14 sm:pb-20">
      <div className="absolute top-0 right-0 w-[520px] h-[360px] bg-ops-blue/5 dark:bg-ops-blue/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[360px] h-[240px] bg-ops-accent/5 dark:bg-ops-accent/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max section-padding relative z-10">
        <div className="max-w-3xl">
          {badge && (
            <p className="badge-pill mb-3 sm:mb-4 animate-fade-down">
              {badge}
            </p>
          )}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.08] text-balance animate-fade-up">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl animate-fade-up animation-delay-100">
              {subtitle}
            </p>
          )}
          {cta && cta.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3 animate-fade-up animation-delay-200">
              {cta.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={item.primary ? 'btn-primary' : 'btn-secondary'}
                >
                  {item.label}
                  {item.primary && <ArrowRight size={16} />}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
