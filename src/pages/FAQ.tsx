import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { faqs, faqCategories } from '../data/faqs';

export default function FAQ() {
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = filter === 'All' ? faqs : faqs.filter((f) => f.category === filter);

  return (
    <div>
      <PageHero
        badge="FAQ"
        title={<>Questions? <span className="gradient-text">We have answers.</span></>}
        subtitle="Everything you need to know about Opsloom, our solutions, and how we work with manufacturers."
      />

      {/* Category filter + FAQ list */}
      <section className="section-canvas py-14 lg:py-24">
        <div className="container-max section-padding">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setFilter(cat); setOpenId(null); }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  filter === cat
                    ? 'bg-ops-blue text-white shadow-md shadow-ops-blue/25'
                    : 'bg-white dark:bg-[#101A2F] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-ops-blue hover:text-ops-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {filtered.map((faq, i) => (
              <Reveal key={faq.id} delay={(i % 5) * 40}>
                <div className={`ops-card overflow-hidden ${
                  openId === faq.id
                    ? '!border-ops-blue/60 shadow-card'
                    : 'hover:border-ops-blue/40'
                }`}>
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <div>
                      <p className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA] mb-1">{faq.category}</p>
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white">{faq.question}</h3>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${openId === faq.id ? 'rotate-180 text-ops-blue' : ''}`}
                    />
                  </button>
                  <div className={`grid transition-all duration-200 ${openId === faq.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
