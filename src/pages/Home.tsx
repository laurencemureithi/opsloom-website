import { Link } from 'react-router-dom';
import {
  ArrowRight, Factory, Brain, Users, Lightbulb, Building2,
  Code2, Layers, Gauge, BarChart3, Zap, LifeBuoy, CheckCircle2,
  ShieldCheck, Database, Workflow, LineChart, Sparkles, TrendingUp,
  Cpu, Wrench,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { trustStatements, whyChooseOpsloom } from '../data/home';
import { testimonials } from '../data/testimonials';
import { caseStudies } from '../data/caseStudies';
import { industries } from '../data/industries';
import { Counter, HeroVisual, DashboardMockup, FactoryScene, NeuralNetworkViz, ConnectedMachines, PredictiveMaintenanceViz } from '../components/IndustrialVisuals';
import MeetTheFounder from '../components/MeetTheFounder';

const iconMap: Record<string, typeof Factory> = {
  Factory, Brain, Users, Lightbulb, Building2, Code2, Layers, Gauge, BarChart3, Zap, LifeBuoy,
};

const stats = [
  { value: 6, suffix: '+', label: 'Case Studies Delivered' },
  { value: 8, suffix: '', label: 'EABC System Modules' },
  { value: 100, suffix: '%', label: 'Manufacturing Focused' },
  { value: 24, suffix: 'h', label: 'Response Time' },
];

const aiCapabilities = [
  { icon: Brain, title: 'Predictive Maintenance', desc: 'Anticipate equipment failures before they happen using sensor data and historical patterns.' },
  { icon: BarChart3, title: 'Anomaly Detection', desc: 'Identify quality issues and process deviations in real-time, before they compound.' },
  { icon: Workflow, title: 'Process Optimization', desc: 'Optimize production schedules and resource allocation with AI-driven recommendations.' },
  { icon: Cpu, title: 'Intelligent Automation', desc: 'Automate repetitive decisions so your team focuses on high-value operational work.' },
];

const dashboardMetrics = [
  { icon: Gauge, label: 'Live KPIs' },
  { icon: LineChart, label: 'Trend Analysis' },
  { icon: Database, label: 'Unified Data' },
  { icon: ShieldCheck, label: 'PM Compliance' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden aurora-bg">
        {/* Background layers */}
        <div className="absolute inset-0 hero-grid dark:hero-grid-dark opacity-40" />
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-ops-blue/8 dark:bg-ops-blue/15 rounded-full blur-[140px] pointer-events-none animate-orb-float" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ops-accent/5 dark:bg-ops-accent/8 rounded-full blur-[120px] pointer-events-none animate-orb-float" style={{ animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-ops-black pointer-events-none" />

        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div className="max-w-2xl">
              <div className="badge-glow mb-6 animate-fade-down">
                <span className="w-1.5 h-1.5 rounded-full bg-ops-blue animate-pulse" />
                Manufacturing Digital Transformation
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ops-black dark:text-white leading-[1.02] text-balance animate-fade-up">
                Digitizing Manufacturing.
                <br />
                <span className="gradient-text-shimmer">Powered by AI.</span>
                <br />
                Built for Results.
              </h1>

              <p className="mt-8 text-lg sm:text-xl text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed max-w-xl animate-fade-up animation-delay-100">
                Opsloom helps manufacturers eliminate manual reporting, automate operations, improve maintenance visibility, and unlock data-driven decision making through practical AI and modern software.
              </p>

              <div className="mt-10 flex flex-wrap gap-4 animate-fade-up animation-delay-200">
                <Link to="/book-a-demo" className="btn-glow text-base px-7 py-3.5">
                  Book a Demo <ArrowRight size={18} />
                </Link>
                <Link to="/solutions" className="btn-secondary text-base px-7 py-3.5">
                  View Solutions
                </Link>
              </div>

              {/* Stats row */}
              <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-up animation-delay-300">
                {stats.map((stat, i) => (
                  <div key={i} className="border-l-2 border-ops-blue/20 pl-4">
                    <p className="text-3xl font-bold font-display text-ops-black dark:text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs text-ops-gray-500 dark:text-ops-gray-400 mt-1 leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Hero Visual */}
            <div className="hidden lg:block animate-fade-up animation-delay-200">
              <HeroVisual />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-ops-gray-300 dark:border-ops-gray-700 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-ops-gray-400 dark:bg-ops-gray-600" />
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="py-12 bg-ops-gray-50 dark:bg-ops-gray-950 border-y border-ops-gray-200 dark:border-ops-gray-800">
        <div className="container-max section-padding">
          <Reveal>
            <p className="text-center text-sm font-semibold text-ops-gray-400 dark:text-ops-gray-500 uppercase tracking-wider mb-8">
              Why manufacturers trust Opsloom
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {trustStatements.map((item, i) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              return (
                <Reveal key={i} delay={i * 60}>
                  <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-white dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 card-hover group">
                    <div className="w-12 h-12 rounded-xl bg-ops-blue/10 flex items-center justify-center mb-3 group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-300">
                      <Icon size={22} className="text-ops-blue group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-ops-accent" />
                      <p className="text-sm font-semibold text-ops-black dark:text-white">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 lg:py-32 relative">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <div className="badge-pill mb-4">
                  <Sparkles size={14} /> About Opsloom
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ops-black dark:text-white leading-tight text-balance">
                  Built from real <span className="gradient-text">manufacturing experience</span>
                </h2>
                <p className="mt-6 text-lg text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed">
                  Opsloom was founded after seeing the inefficiencies of paper processes, disconnected systems, and manual reporting on factory floors. We believe technology should simplify manufacturing, not complicate it.
                </p>
                <p className="mt-4 text-base text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed">
                  Our mission is to help manufacturers become more productive through practical digital transformation — using AI, automation, and modern software to solve real operational problems.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="stat-card">
                    <p className="text-xs font-semibold text-ops-blue uppercase tracking-wider mb-2">Mission</p>
                    <p className="text-sm text-ops-gray-600 dark:text-ops-gray-300 leading-relaxed">
                      Helping manufacturers become more productive through practical digital transformation.
                    </p>
                  </div>
                  <div className="stat-card">
                    <p className="text-xs font-semibold text-ops-accent uppercase tracking-wider mb-2">Vision</p>
                    <p className="text-sm text-ops-gray-600 dark:text-ops-gray-300 leading-relaxed">
                      To become one of the world's leading industrial technology companies enabling intelligent manufacturing.
                    </p>
                  </div>
                </div>
                <Link to="/about" className="btn-secondary mt-8">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <FactoryScene />
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OPSLOOM */}
      <section className="py-24 lg:py-32 bg-ops-gray-50 dark:bg-ops-gray-950 border-y border-ops-gray-200 dark:border-ops-gray-800">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Why Opsloom"
              title={<>Built different. <span className="gradient-text">Built for manufacturing.</span></>}
              description="We are not a general IT company. We are manufacturing specialists who build practical, AI-powered solutions that solve real operational problems."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChooseOpsloom.map((item, i) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              return (
                <Reveal key={i} delay={(i % 4) * 80}>
                  <div className="feature-card">
                    <div className="w-12 h-12 rounded-xl bg-ops-blue/10 flex items-center justify-center mb-4 group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-300">
                      <Icon size={22} className="text-ops-blue group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-base font-semibold text-ops-black dark:text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI CAPABILITIES */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-ops-blue/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-max section-padding relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <NeuralNetworkViz />
            </Reveal>
            <Reveal delay={150}>
              <div>
                <div className="badge-pill mb-4">
                  <Brain size={14} /> AI for Manufacturing
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ops-black dark:text-white leading-tight text-balance">
                  Practical AI that serves the <span className="gradient-text">factory floor</span>
                </h2>
                <p className="mt-6 text-lg text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed">
                  We integrate AI into real manufacturing operations — predictive maintenance, anomaly detection, process optimization, and intelligent automation. Not theory. Practice.
                </p>
                <div className="mt-8 space-y-3">
                  {aiCapabilities.map((item, i) => (
                    <div key={i} className="group flex items-start gap-4 p-4 rounded-xl bg-ops-gray-50 dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 hover:border-ops-blue/30 hover:shadow-card transition-all duration-300">
                      <div className="w-10 h-10 rounded-xl bg-ops-blue/10 flex items-center justify-center shrink-0 group-hover:bg-ops-blue transition-all duration-300">
                        <item.icon size={20} className="text-ops-blue group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ops-black dark:text-white">{item.title}</p>
                        <p className="text-sm text-ops-gray-500 dark:text-ops-gray-400 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DASHBOARD SHOWCASE */}
      <section className="py-24 lg:py-32 bg-ops-gray-50 dark:bg-ops-gray-950 border-y border-ops-gray-200 dark:border-ops-gray-800">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <div className="badge-pill mb-4">
                  <Gauge size={14} /> Operational Intelligence
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ops-black dark:text-white leading-tight text-balance">
                  Real-time visibility into <span className="gradient-text">every operation</span>
                </h2>
                <p className="mt-6 text-lg text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed">
                  Custom dashboards that turn raw operational data into confident decisions. Track OEE, MTBF, MTTR, PM compliance, downtime, and production metrics — all in real-time.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {dashboardMetrics.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 hover:border-ops-blue/30 transition-all duration-300">
                      <item.icon size={18} className="text-ops-blue" />
                      <span className="text-sm font-semibold text-ops-black dark:text-white">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <DashboardMockup variant="executive" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONNECTED MACHINES + PREDICTIVE MAINTENANCE — dual visual section */}
      <section className="py-24 lg:py-32">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Connected Operations"
              title={<>Connect every machine. <span className="gradient-text">Predict every failure.</span></>}
              description="We break down data silos by connecting your machines, sensors, and systems into a unified operational platform — then use AI to predict failures before they happen."
            />
          </Reveal>
          <div className="mt-16 grid lg:grid-cols-2 gap-8">
            <Reveal>
              <div className="feature-card p-8 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-ops-blue/10 flex items-center justify-center">
                    <Database size={24} className="text-ops-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-ops-black dark:text-white">Unified Data Platform</h3>
                </div>
                <p className="text-sm text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed mb-6">
                  Real-time data flows from the shop floor to the executive dashboard. Every machine, every sensor, every process — connected.
                </p>
                <ConnectedMachines />
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="feature-card p-8 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-ops-accent/10 flex items-center justify-center">
                    <TrendingUp size={24} className="text-ops-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-ops-black dark:text-white">Predictive Insights</h3>
                </div>
                <p className="text-sm text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed mb-6">
                  Move from reactive to predictive maintenance. AI models analyze equipment data to predict failures before they happen.
                </p>
                <PredictiveMaintenanceViz />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MEET THE FOUNDER */}
      <MeetTheFounder />

      {/* FEATURED CASE STUDIES */}
      <section className="py-24 lg:py-32 bg-ops-gray-50 dark:bg-ops-gray-950 border-y border-ops-gray-200 dark:border-ops-gray-800">
        <div className="container-max section-padding">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="badge-pill mb-4">
                  <CheckCircle2 size={14} /> Case Studies
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ops-black dark:text-white leading-tight">
                  Real results. <span className="gradient-text">Real factories.</span>
                </h2>
              </div>
              <Link to="/case-studies" className="btn-secondary whitespace-nowrap">
                View All <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.slice(0, 3).map((cs, i) => (
              <Reveal key={cs.id} delay={i * 100}>
                <Link to={`/case-studies/${cs.slug}`} className="group block p-6 rounded-2xl bg-white dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 card-lift h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-ops-blue/10 text-ops-blue text-2xs font-semibold">{cs.industry}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-ops-black dark:text-white mb-3 group-hover:text-ops-blue transition-colors">{cs.title}</h3>
                  <p className="text-sm text-ops-gray-500 dark:text-ops-gray-400 leading-relaxed mb-5">{cs.summary}</p>
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-ops-gray-200 dark:border-ops-gray-800">
                    {cs.results.slice(0, 2).map((r, j) => (
                      <div key={j}>
                        <p className="text-base font-bold gradient-text">{r.value}</p>
                        <p className="text-2xs text-ops-gray-400">{r.metric}</p>
                      </div>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES PREVIEW */}
      <section className="py-24 lg:py-32">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Industries"
              title={<>Serving the full <span className="gradient-text">manufacturing spectrum</span></>}
              description="From animal health to industrial manufacturing — we understand the unique challenges of each industry we serve."
            />
          </Reveal>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.slice(0, 10).map((ind, i) => (
              <Reveal key={ind.id} delay={(i % 5) * 60}>
                <Link to="/industries" className="group flex flex-col items-center text-center p-5 rounded-2xl bg-white dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 card-hover">
                  <div className="w-12 h-12 rounded-xl bg-ops-blue/10 flex items-center justify-center mb-3 group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-300">
                    <ind.icon size={22} className="text-ops-blue group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-sm font-semibold text-ops-black dark:text-white">{ind.name}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 lg:py-32 bg-ops-gray-50 dark:bg-ops-gray-950 border-y border-ops-gray-200 dark:border-ops-gray-800">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Testimonials"
              title="Client testimonials"
              description="Client testimonials will appear here as Opsloom partners share their manufacturing transformation experiences."
            />
          </Reveal>
          <div className="mt-16 max-w-2xl mx-auto">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 100}>
                <div className="p-8 rounded-2xl bg-white dark:bg-ops-gray-900 border border-ops-gray-200 dark:border-ops-gray-800 card-hover flex flex-col">
                  <p className="text-base text-ops-gray-600 dark:text-ops-gray-300 leading-relaxed flex-1 italic">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 pt-6 border-t border-ops-gray-200 dark:border-ops-gray-800 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-ops-blue/10 flex items-center justify-center text-ops-blue font-semibold text-sm">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ops-black dark:text-white">{t.name}</p>
                      <p className="text-xs text-ops-gray-400">{t.title} · {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ops-blue to-ops-blue-dark" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ops-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-max section-padding relative">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight text-balance">
                Ready to digitize your manufacturing?
              </h2>
              <p className="mt-6 text-lg text-white/80 leading-relaxed">
                Book a demo and discover how Opsloom can help you eliminate manual processes, reduce downtime, and unlock data-driven operations.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-ops-blue font-bold text-base hover:bg-ops-gray-100 transition-all duration-300 hover:-translate-y-0.5 shadow-xl">
                  Book a Demo <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-base border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-0.5 backdrop-blur-sm">
                  Contact Us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
