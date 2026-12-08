import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, AlertTriangle, Lightbulb, TrendingUp, Wrench, Calendar, Building2, PlayCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { caseStudies } from '../data/caseStudies';
import { DashboardMockup } from '../components/IndustrialVisuals';

const dashboardVariants: Record<string, 'default' | 'maintenance' | 'production' | 'inventory' | 'executive'> = {
  'engineering-maintenance-management-system': 'maintenance',
  'production-reporting-automation': 'production',
  'machine-equipment-status-dashboard': 'default',
  'eabc-manufacturing-management-system': 'executive',
  'executive-kpi-dashboard': 'executive',
  'digitization-pilot-support': 'default',
};

export default function CaseStudies() {
  const { slug } = useParams();
  const study = slug ? caseStudies.find((cs) => cs.slug === slug) : null;

  if (slug && study) {
    const dashVariant = dashboardVariants[study.slug] || 'default';

    return (
      <div>
        <section className="hero-stage pt-32 pb-16">
          <div className="container-max section-padding relative z-10">
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-ops-blue dark:hover:text-[#60A5FA] transition-colors mb-6">
              <ArrowLeft size={16} /> Back to Case Studies
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">{study.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5">
                <Calendar size={12} /> {new Date(study.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance max-w-4xl">
              {study.title}
            </h1>
            <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">{study.summary}</p>
          </div>
        </section>

        {/* Dashboard mockup */}
        <section className="section-canvas py-12">
          <div className="container-max section-padding">
            <Reveal>
              <div className="max-w-4xl mx-auto">
                <DashboardMockup variant={dashVariant} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Results highlight */}
        <section className="section-blueprint py-12">
          <div className="container-max section-padding relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {study.results.map((r, i) => (
                <Reveal key={i} delay={i * 60}>
                  <div className="ops-card text-center p-6">
                    <p className="text-xl lg:text-2xl font-bold font-mono tabular-nums gradient-text">{r.value}</p>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-2">{r.metric}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed sections */}
        <section className="section-white py-16 lg:py-24">
          <div className="container-max section-padding">
            <div className="max-w-4xl mx-auto space-y-16">
              {/* Challenge */}
              <Reveal>
                <div className="grid lg:grid-cols-5 gap-8 items-start">
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
                        <AlertTriangle size={20} className="text-amber-600 dark:text-amber-400" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-950 dark:text-white">The Challenge</h2>
                    </div>
                    <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{study.challenge}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="p-5 rounded-2xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60">
                      <div className="space-y-3">
                        {['Manual processes', 'Data silos', 'Reactive maintenance', 'No real-time visibility'].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Solution */}
              <Reveal>
                <div className="grid lg:grid-cols-5 gap-8 items-start">
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center">
                        <Lightbulb size={20} className="text-ops-blue dark:text-[#60A5FA]" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-950 dark:text-white">The Solution</h2>
                    </div>
                    <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{study.solution}</p>
                    {study.videoUrl && (
                      <a
                        href={study.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 text-ops-blue dark:text-[#60A5FA] font-semibold text-sm hover:bg-ops-blue/20 transition-all"
                      >
                        <PlayCircle size={18} /> Watch Demo
                      </a>
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    <div className="p-5 rounded-2xl bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60">
                      <div className="space-y-3">
                        {['Digital workflows', 'Real-time data', 'Automated reporting', 'Live dashboards'].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                            <div className="w-1.5 h-1.5 rounded-full bg-ops-blue dark:bg-[#60A5FA]" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Technology */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center">
                      <Wrench size={20} className="text-ops-blue dark:text-[#60A5FA]" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Technology Used</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {study.technologies.map((tech, i) => (
                      <span key={i} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-[#131F38] text-sm font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Results */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                      <TrendingUp size={20} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Results</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {study.results.map((r, i) => (
                      <div key={i} className="flex items-center justify-between p-4 ops-card-subtle">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{r.metric}</span>
                        <span className="text-base font-bold font-mono tabular-nums text-ops-blue dark:text-[#60A5FA]">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Lessons */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center">
                      <Building2 size={20} className="text-ops-blue dark:text-[#60A5FA]" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Lessons Learned</h2>
                  </div>
                  <ul className="space-y-3">
                    {study.lessons.map((lesson, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                        <span className="w-6 h-6 rounded-full bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center text-ops-blue dark:text-[#60A5FA] text-xs font-bold shrink-0 mt-0.5">{i + 1}</span>
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1558C0] via-ops-blue to-[#0D3C8A]" />
          <div className="absolute inset-0 dot-grid opacity-25" />
          <div className="container-max section-padding relative z-10">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Want results like these?</h2>
              <p className="text-blue-100 mb-8">Book a demo and let's talk about your specific operational challenges.</p>
              <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-ops-blue font-semibold text-sm hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-lg">
                Book a Demo <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        badge="Case Studies"
        title={<>Real factories. <span className="gradient-text">Real results.</span></>}
        subtitle="See how Opsloom has helped manufacturers eliminate manual processes, reduce downtime, and unlock data-driven operations. Each case study breaks down the challenge, solution, technology, and measurable results."
        cta={[{ label: 'Book a Demo', to: '/book-a-demo', primary: true }]}
      />

      <section className="section-canvas py-16 lg:py-24">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-2 gap-6">
            {caseStudies.map((cs, i) => (
              <Reveal key={cs.id} delay={(i % 2) * 80}>
                <Link to={`/case-studies/${cs.slug}`} className="group ops-card block p-8 card-hover h-full">
                  <div className="flex items-center gap-2 mb-3 text-xs">
                    <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">{cs.industry}</span>
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-slate-400">{new Date(cs.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white mb-3 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors">{cs.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{cs.summary}</p>
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                    {cs.results.slice(0, 4).map((r, j) => (
                      <div key={j}>
                        <p className="text-sm font-bold font-mono tabular-nums text-ops-blue dark:text-[#60A5FA]">{r.value}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{r.metric}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] group-hover:gap-2.5 transition-all">
                    Read Case Study <ArrowRight size={14} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
