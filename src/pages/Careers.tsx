import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Mail } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';

export default function Careers() {
  return (
    <div>
      <PageHero
        badge="Careers"
        title={<>Build the future of <span className="gradient-text">manufacturing</span></>}
        subtitle="We're always looking for talented people who share our passion for practical digital transformation in manufacturing."
      />

      <section className="section-canvas py-16 lg:py-24">
        <div className="container-max section-padding">
          <Reveal>
            <div className="ops-card max-w-2xl mx-auto text-center p-8 lg:p-12">
              <div className="w-16 h-16 rounded-2xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center mx-auto mb-6">
                <Briefcase size={28} className="text-ops-blue dark:text-[#60A5FA]" />
              </div>
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white mb-3">No opportunities available</h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                We don't have any open positions right now, but we're growing fast. If you're passionate about manufacturing, AI, and building software that solves real operational problems, we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="mailto:opsloom.ke@gmail.com" className="btn-primary">
                  <Mail size={16} /> Send Your CV
                </a>
                <Link to="/contact" className="btn-secondary">
                  Contact Us <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values preview */}
      <section className="section-blueprint py-16 lg:py-24">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="badge-pill mb-3">Our Culture</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mb-4">What we value</h2>
              <p className="text-base text-slate-600 dark:text-slate-300">The principles that define how we work and who we're looking for.</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {[
              { title: 'Manufacturing First', desc: 'We understand the shop floor. Everything we build serves manufacturing operations.' },
              { title: 'Practical Over Theoretical', desc: 'We build solutions that work in real factories, not just in demos.' },
              { title: 'Continuous Learning', desc: 'Technology evolves fast. We evolve with it — and help our clients do the same.' },
              { title: 'Ownership', desc: 'We take responsibility for outcomes. If it does not work, we fix it.' },
              { title: 'Simplicity', desc: 'Complexity is easy. Simplicity is hard. We choose simple, every time.' },
              { title: 'Customer Success', desc: 'Our success is measured by our clients\' results, not by our features.' },
            ].map((val, i) => (
              <Reveal key={i} delay={(i % 3) * 60}>
                <div className="ops-card p-6 card-hover h-full">
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{val.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
