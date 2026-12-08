import { useState } from 'react';
import { AlertTriangle, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { solutions, solutionCategories } from '../data/solutions';
import { ServiceIllustration, WorkflowDiagram } from '../components/IndustrialVisuals';

const illustrationMap: Record<string, string> = {
  'Core Systems': 'automation',
  'Maintenance': 'maintenance',
  'Production': 'analytics',
  'Quality': 'quality',
  'Operations': 'inventory',
  'Analytics': 'dashboards',
  'AI': 'ai',
  'Automation': 'automation',
  'Digitization': 'dashboards',
  'Consulting': 'default',
};

export default function Solutions() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All'
    ? solutions
    : solutions.filter((s) => s.category === filter);

  return (
    <div>
      <PageHero
        badge="Solutions"
        title={<>Practical solutions for <span className="gradient-text">real manufacturing problems</span></>}
        subtitle="From maintenance management to AI integration — every solution is built around your exact processes and designed to deliver measurable operational improvement."
        cta={[{ label: 'Book a Demo', to: '/book-a-demo', primary: true }]}
      />

      {/* Category filter */}
      <section className="section-white py-3.5 sm:py-5 sticky top-[68px] sm:top-[76px] z-30 backdrop-blur-xl bg-white/95 dark:bg-[#0B1221]/95">
        <div className="container-max section-padding">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap gap-2 justify-start md:justify-center py-0.5">
            {solutionCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-ops-blue text-white shadow-md shadow-ops-blue/25'
                    : 'bg-slate-100 dark:bg-[#121D33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-ops-blue hover:text-ops-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions grid */}
      <section className="section-canvas py-16 lg:py-24">
        <div className="container-max section-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((sol, i) => (
              <Reveal key={sol.id} delay={(i % 3) * 60}>
                <div className="group ops-card p-6 card-hover h-full flex flex-col overflow-hidden">
                  {/* Illustration header */}
                  <div className="relative -mx-6 -mt-6 mb-5 h-32 overflow-hidden border-b border-slate-200 dark:border-slate-700/80">
                    <ServiceIllustration type={illustrationMap[sol.category] || 'default'} className="h-full" />
                  </div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center group-hover:bg-ops-blue transition-all duration-200">
                      <sol.icon size={18} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA]">
                      {sol.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white mb-4">{sol.title}</h3>

                  <div className="space-y-4 flex-1">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <AlertTriangle size={13} className="text-amber-500" />
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Problem</p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sol.problem}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Lightbulb size={13} className="text-ops-blue dark:text-[#60A5FA]" />
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Solution</p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sol.solution}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <TrendingUp size={13} className="text-emerald-500" />
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Business Value</p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{sol.value}</p>
                    </div>
                  </div>

                  <Link to="/book-a-demo" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] hover:gap-2.5 transition-all">
                    Learn more <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow section */}
      <section className="section-obsidian py-16 lg:py-24">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA] mb-3">Our Process</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">How we work</h2>
              <p className="text-base text-slate-300">A proven workflow from data collection to operational optimization.</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <WorkflowDiagram />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1558C0] via-ops-blue to-[#0D3C8A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="container-max section-padding relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Don't see your specific need?</h2>
            <p className="text-blue-100 mb-8">We build custom solutions for unique manufacturing challenges. Tell us what you need.</p>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-ops-blue font-semibold text-sm hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-lg">
              Talk to Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
