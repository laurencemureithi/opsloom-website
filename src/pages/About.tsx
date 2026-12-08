import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Lightbulb, Shield, Wrench, TrendingUp, Award } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { FactoryScene } from '../components/IndustrialVisuals';
import MeetTheFounder from '../components/MeetTheFounder';

const coreValues = [
  { icon: Lightbulb, title: 'Innovation', description: 'We embrace new technologies and approaches to solve old manufacturing problems in better ways.' },
  { icon: Shield, title: 'Integrity', description: 'We do what we say. Our solutions work, our timelines are honest, and our commitments are real.' },
  { icon: Wrench, title: 'Practicality', description: 'We build solutions that work in real factories, not just in demos. Practical over theoretical.' },
  { icon: TrendingUp, title: 'Continuous Improvement', description: 'We never ship and forget. Everything we build is designed to evolve and improve over time.' },
  { icon: Award, title: 'Customer Success', description: 'Our success is measured by your results. If your operations do not improve, we have not done our job.' },
];

export default function About() {
  return (
    <div>
      <PageHero
        badge="About Opsloom"
        title={<>Technology should <span className="gradient-text">simplify manufacturing</span>, not complicate it.</>}
        subtitle="Opsloom is a manufacturing digital transformation company helping factories modernize operations using practical software, automation, AI, and operational intelligence."
      />

      {/* Story */}
      <section className="section-canvas py-16 lg:py-24">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <p className="badge-pill mb-3">Our Story</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight mb-6">
                  Founded from real manufacturing experience
                </h2>
                <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  <p>
                    Opsloom was founded after years of working inside manufacturing facilities and witnessing the same problems repeat themselves: paper processes that no one could search, disconnected systems that did not talk to each other, and manual reporting that consumed hours of productive time every single shift.
                  </p>
                  <p>
                    We watched operators fill out the same data on three different forms. We watched supervisors spend entire afternoons aggregating numbers that were already outdated by the time they were presented. We watched equipment fail because preventive maintenance was tracked in a spreadsheet that nobody checked.
                  </p>
                  <p>
                    We knew there was a better way. Not through generic IT solutions or off-the-shelf software that never quite fit — but through practical, custom-built digital tools designed by people who actually understand the shop floor.
                  </p>
                  <p>
                    That is why Opsloom exists. To bring practical digital transformation to manufacturing — one factory at a time.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="space-y-6">
                <FactoryScene />
                <div className="ops-card p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Founded', value: '2024' },
                      { label: 'Focus', value: '100% Manufacturing' },
                      { label: 'Approach', value: 'Practical AI' },
                      { label: 'Philosophy', value: 'Simplify, not complicate' },
                    ].map((item, i) => (
                      <div key={i} className="p-4 ops-card-subtle">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">{item.label}</p>
                        <p className="text-base font-semibold text-slate-950 dark:text-white">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision — Executive Obsidian Band */}
      <section className="section-obsidian py-16 lg:py-24">
        <div className="container-max section-padding relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="ops-card-dark p-8 lg:p-10 h-full">
                <div className="w-14 h-14 rounded-2xl bg-ops-blue/20 border border-[#60A5FA]/30 flex items-center justify-center mb-6">
                  <Target size={26} className="text-[#60A5FA]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Our Mission</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  Helping manufacturers become more productive through practical digital transformation.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="ops-card-dark p-8 lg:p-10 h-full">
                <div className="w-14 h-14 rounded-2xl bg-ops-accent/15 border border-ops-accent/30 flex items-center justify-center mb-6">
                  <Eye size={26} className="text-[#00D4AA]" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Our Vision</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  To become one of the world's leading industrial technology companies enabling intelligent manufacturing through AI, automation, and digital innovation.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-white py-16 lg:py-24">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Core Values"
              title="What we stand for"
              description="These are not words on a wall. They are the principles that guide every decision we make and every solution we build."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {coreValues.map((val, i) => (
              <Reveal key={i} delay={(i % 5) * 60}>
                <div className="group p-6 ops-card card-hover h-full text-center">
                  <div className="w-12 h-12 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center mb-4 mx-auto group-hover:bg-ops-blue transition-all duration-200">
                    <val.icon size={22} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Founder */}
      <MeetTheFounder />

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1558C0] via-ops-blue to-[#0D3C8A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="container-max section-padding relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Let's build something that lasts.</h2>
            <p className="text-blue-100 mb-8">Partner with a team that understands manufacturing from the inside out.</p>
            <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-ops-blue font-semibold text-sm hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-lg">
              Book a Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
