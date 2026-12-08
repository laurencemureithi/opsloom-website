import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  description?: string;
  cta?: { label: string; to: string };
  center?: boolean;
  inverted?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  description,
  cta,
  center = true,
  inverted = false,
}: SectionHeadingProps) {
  return (
    <div className={`${center ? 'text-center mx-auto' : 'text-left'} max-w-3xl`}>
      {badge && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.14em] mb-3 ${
            inverted ? 'text-[#60A5FA]' : 'text-ops-blue dark:text-[#60A5FA]'
          }`}
        >
          {badge}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-balance ${
          inverted ? 'text-white' : 'text-slate-950 dark:text-white'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            center ? 'mx-auto' : ''
          } ${inverted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}
        >
          {description}
        </p>
      )}
      {cta && (
        <div className={`${center ? 'flex justify-center' : ''} mt-6`}>
          <Link to={cta.to} className="btn-secondary">
            {cta.label} <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
