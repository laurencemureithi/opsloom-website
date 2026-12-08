import { Link } from 'react-router-dom';
import {
  ArrowRight, Quote, Cpu, Brain, Gauge, Wrench, BarChart3,
  Workflow, Database, LineChart, Settings, Boxes, Factory,
  GraduationCap, Building2, TrendingUp, Cog, Sparkles, Rocket,
} from 'lucide-react';
import Reveal from './Reveal';
import founderImg from '../assets/founder.jpg';

const expertise = [
  { icon: Factory, label: 'Manufacturing Systems' },
  { icon: Brain, label: 'Artificial Intelligence' },
  { icon: Gauge, label: 'Operational Excellence' },
  { icon: Wrench, label: 'Maintenance Management' },
  { icon: BarChart3, label: 'Production Analytics' },
  { icon: Workflow, label: 'Workflow Automation' },
  { icon: Sparkles, label: 'Digital Transformation' },
  { icon: LineChart, label: 'Business Intelligence' },
  { icon: TrendingUp, label: 'Continuous Improvement' },
  { icon: Settings, label: 'Process Improvement' },
  { icon: Cpu, label: 'Data Analytics' },
  { icon: Boxes, label: 'Enterprise Software' },
];

const timeline = [
  { icon: GraduationCap, label: 'Diploma in Information Technology' },
  { icon: Factory, label: 'Manufacturing Operations' },
  { icon: Gauge, label: 'Operational Excellence' },
  { icon: Cog, label: 'Engineering Support' },
  { icon: Database, label: 'Business Systems Development' },
  { icon: Brain, label: 'AI & Automation' },
  { icon: Rocket, label: 'Founded Opsloom' },
];

const snapshot = [
  { label: 'Experience', value: '6+ years in manufacturing operations and digital transformation' },
  { label: 'Industry Focus', value: 'Manufacturing, Pharmaceuticals, Animal Health, Production Operations' },
  { label: 'Core Specialties', value: 'AI for Manufacturing, Maintenance Systems, Production Reporting, Operational Intelligence' },
  { label: 'Flagship Solution', value: 'EABC Manufacturing Management System' },
  { label: 'Mission', value: 'Helping manufacturers replace manual processes with intelligent, practical digital solutions' },
];

export default function MeetTheFounder() {
  return (
    <section className="section-blueprint py-14 sm:py-20 lg:py-28">
      <div className="container-max section-padding relative z-10">
        {/* Section heading */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <p className="badge-pill mb-3">
              Meet the Founder
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
              The vision behind <span className="gradient-text">Opsloom</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Real manufacturing experience, practical technology, and a mission to make every factory smarter.
            </p>
          </div>
        </Reveal>

        {/* Founder card: photo + bio */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start mb-14 sm:mb-20">
          {/* Photo */}
          <Reveal>
            <div className="relative mx-auto lg:mx-0 max-w-sm lg:max-w-md">
              <div className="absolute -inset-4 bg-gradient-to-br from-ops-blue/15 to-ops-accent/10 rounded-3xl blur-2xl pointer-events-none" />
              <div className="relative rounded-3xl overflow-hidden ops-instrument">
                <div className="h-1.5 bg-gradient-to-r from-ops-blue via-ops-blue-light to-ops-accent" />
                <img
                  src={founderImg}
                  alt="Laurence Magondu Mureithi"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-[#050810]/95 via-[#050810]/65 to-transparent">
                  <h3 className="text-xl font-bold text-white">Laurence Magondu Mureithi</h3>
                  <p className="text-sm text-[#7EB6FF] font-semibold mt-0.5">Founder & Manufacturing Systems Consultant</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bio + snapshot */}
          <Reveal delay={150}>
            <div className="ops-card p-8 lg:p-10">
              <p className="badge-pill mb-4">
                About Laurence
              </p>
              <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>
                  Laurence founded Opsloom after working within manufacturing operations and experiencing firsthand the challenges created by manual reporting, disconnected information, paper-based processes, reactive maintenance, and limited operational visibility.
                </p>
                <p>
                  Rather than accepting these inefficiencies as normal, he began designing practical software solutions that simplify operations, improve decision-making, and help manufacturers embrace digital transformation through automation, data, and artificial intelligence.
                </p>
                <p>
                  His work combines knowledge across manufacturing operations, operational excellence, engineering support, business systems, data analytics, AI-assisted software development, workflow automation, and continuous improvement.
                </p>
                <p>
                  Opsloom represents his vision of making advanced manufacturing technology practical, accessible, and valuable for businesses of every size.
                </p>
              </div>

              {/* Professional Snapshot */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700/80">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Building2 size={14} className="text-ops-blue dark:text-[#60A5FA]" /> Professional Snapshot
                </p>
                <div className="space-y-3">
                  {snapshot.map((item, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-4">
                      <span className="text-xs font-bold text-ops-blue dark:text-[#60A5FA] uppercase tracking-wider sm:w-36 shrink-0 pt-0.5">
                        {item.label}
                      </span>
                      <span className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Expertise cards */}
        <Reveal>
          <div className="text-center mb-8 sm:mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mb-2 sm:mb-3">Areas of Expertise</h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">A multidisciplinary skill set spanning the factory floor to the executive dashboard.</p>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-14 sm:mb-20">
          {expertise.map((item, i) => (
            <Reveal key={i} delay={(i % 4) * 50}>
              <div className="group ops-card flex items-center gap-3 p-3.5 sm:p-4 card-hover h-full">
                <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center shrink-0 group-hover:bg-ops-blue transition-all duration-200">
                  <item.icon size={18} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                </div>
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item.label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Timeline */}
        <Reveal>
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white mb-3">The Journey</h3>
            <p className="text-base text-slate-600 dark:text-slate-300">From IT foundations to founding a manufacturing technology company.</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          {/* Desktop horizontal timeline */}
          <div className="hidden lg:block mb-20 ops-card p-8">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute top-8 left-8 right-8 h-0.5 bg-gradient-to-r from-ops-blue/20 via-ops-blue/50 to-ops-accent/40" />
              <div className="relative flex justify-between gap-2">
                {timeline.map((item, i) => (
                  <div key={i} className="group flex flex-col items-center text-center flex-1 max-w-[160px]">
                    <div className="w-16 h-16 rounded-2xl ops-card-subtle flex items-center justify-center shadow-sm group-hover:!bg-none group-hover:!bg-ops-blue group-hover:border-ops-blue transition-all duration-200 relative z-10">
                      <item.icon size={24} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                    </div>
                    <div className="mt-4 flex flex-col items-center gap-2">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden mb-20 ops-card p-6">
          <div className="relative pl-10">
            <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-ops-blue/20 via-ops-blue/50 to-ops-accent/40" />
            <div className="space-y-6">
              {timeline.map((item, i) => (
                <Reveal key={i} delay={i * 40}>
                  <div className="relative flex items-start gap-4">
                    <div className="absolute -left-10 w-10 h-10 ops-card-subtle flex items-center justify-center shadow-sm z-10">
                      <item.icon size={18} className="text-ops-blue dark:text-[#60A5FA]" />
                    </div>
                    <div className="pt-1.5">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">{item.label}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Founder Quote */}
        <Reveal>
          <div className="relative max-w-4xl mx-auto mb-20">
            <div className="relative p-8 lg:p-12 rounded-3xl ops-card">
              <Quote size={36} className="text-ops-blue/30 mb-4" />
              <blockquote className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-950 dark:text-white leading-relaxed text-balance">
                "Technology should simplify manufacturing—not complicate it. My mission is to help manufacturers make better decisions through practical AI, intelligent software, and operational excellence."
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center text-ops-blue dark:text-[#60A5FA] font-semibold text-sm">
                  LM
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">Laurence Magondu Mureithi</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Founder & Manufacturing Systems Consultant, Opsloom</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="section-obsidian rounded-3xl p-8 lg:p-16 text-center">
            <div className="max-w-3xl mx-auto relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
                Let's Build the Future of Manufacturing Together
              </h2>
              <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                Whether you're looking to digitize manual processes, improve maintenance visibility, automate reporting, or explore how AI can create measurable operational value, I'd be delighted to discuss your goals and explore practical solutions tailored to your business.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link to="/book-a-demo" className="btn-primary text-sm px-7 py-3.5">
                  Book a Demo <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap">
                  Contact Opsloom
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
