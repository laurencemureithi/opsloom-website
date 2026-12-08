import { useState } from 'react';
import { Download, FileText, FileSpreadsheet, ClipboardCheck, Brain, Map, TrendingUp, Calendar, ArrowRight, Mail, Clock } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { resources, resourceTypes } from '../data/resources';
import { ResourceCover } from '../components/IndustrialVisuals';

const iconMap: Record<string, typeof FileText> = {
  FileText, FileSpreadsheet, ClipboardCheck, Brain, Map, TrendingUp, Calendar,
};

export default function Resources() {
  const [filter, setFilter] = useState('All');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filtered = filter === 'All' ? resources : resources.filter((r) => r.type === filter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setEmail(''); }, 3000);
  };

  return (
    <div>
      <PageHero
        badge="Resources"
        title={<>Guides, templates, and <span className="gradient-text">tools for manufacturers</span></>}
        subtitle="Download practical resources to help you assess, plan, and execute your manufacturing digital transformation."
      />

      {/* Filter & Resource cards */}
      <section className="section-canvas py-14 lg:py-20">
        <div className="container-max section-padding">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap gap-2 justify-start md:justify-center mb-10 sm:mb-12 py-0.5">
            {resourceTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  filter === type
                    ? 'bg-ops-blue text-white shadow-md shadow-ops-blue/25'
                    : 'bg-white dark:bg-[#101A2F] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-ops-blue hover:text-ops-blue'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((res, i) => {
              const Icon = iconMap[res.icon] || FileText;
              return (
                <Reveal key={res.id} delay={(i % 3) * 60}>
                  <div className="group ops-card overflow-hidden card-hover h-full flex flex-col">
                    <ResourceCover type={res.type} title={res.title} />
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center group-hover:bg-ops-blue transition-all duration-200">
                          <Icon size={18} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                        </div>
                        {res.comingSoon && (
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                            Coming Soon
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">{res.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 flex-1">{res.description}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700/80">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{res.category}</span>
                        {res.comingSoon ? (
                          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
                            <Clock size={15} /> Coming Soon
                          </span>
                        ) : (
                          <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] hover:gap-2.5 transition-all">
                            <Download size={15} /> Download
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter / Lead gen — Obsidian Band */}
      <section className="section-obsidian py-16 lg:py-24">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-14 h-14 rounded-2xl bg-ops-blue/20 border border-[#60A5FA]/30 flex items-center justify-center mx-auto mb-6">
                <Mail size={26} className="text-[#60A5FA]" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Get notified when new resources drop</h2>
              <p className="text-base text-slate-300 mb-8">We publish new guides, templates, and whitepapers regularly. Be the first to know.</p>
              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-sm font-semibold">
                  Thanks! We'll be in touch.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-xl bg-[#13203A] border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-ops-blue flex-1"
                  />
                  <button type="submit" className="btn-primary whitespace-nowrap">
                    Notify Me <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
