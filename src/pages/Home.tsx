import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Factory, Brain, Users, Lightbulb, Building2,
  Code2, Layers, Gauge, BarChart3, Zap, LifeBuoy, CheckCircle2,
  ShieldCheck, Database, Workflow, LineChart, TrendingUp,
  Cpu, Play, Clock, FileText, BookOpen,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import VideoTheater from '../components/VideoTheater';
import { trustStatements, whyChooseOpsloom } from '../data/home';
import { testimonials } from '../data/testimonials';
import { caseStudies } from '../data/caseStudies';
import { industries } from '../data/industries';
import { blogPosts } from '../data/blog';
import { resources } from '../data/resources';
import {
  Counter,
  HeroVisual,
  DashboardMockup,
  FactoryScene,
  NeuralNetworkViz,
  ConnectedMachines,
  PredictiveMaintenanceViz,
  BlogFeaturedImage,
  ResourceCover,
} from '../components/IndustrialVisuals';
import MeetTheFounder from '../components/MeetTheFounder';
import controlRoomImg from '../assets/images/plant_control_room_1796733150963.jpg';
import heroFactoryImg from '../assets/images/hero_factory_floor_1796733148472.jpg';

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
  const [hubTab, setHubTab] = useState<'insights' | 'resources'>('insights');

  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="hero-stage min-h-[88vh] flex items-center pt-28 sm:pt-32 pb-14 sm:pb-20">
        <div className="absolute top-0 right-0 w-[640px] h-[640px] bg-ops-blue/5 dark:bg-ops-blue/20 rounded-full blur-[140px] pointer-events-none animate-orb-float" />
        <div className="absolute bottom-0 left-0 w-[460px] h-[460px] bg-ops-accent/5 dark:bg-ops-accent/15 rounded-full blur-[120px] pointer-events-none animate-orb-float" style={{ animationDelay: '3s' }} />

        <div className="container-max section-padding relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Text */}
            <div className="lg:col-span-6 max-w-2xl">
              <p className="badge-glow mb-4 sm:mb-5 animate-fade-down">
                Manufacturing Digital Transformation
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-950 dark:text-white leading-[1.06] text-balance animate-fade-up">
                Digitizing Manufacturing.
                <br />
                <span className="gradient-text-shimmer">Powered by AI.</span>
                <br />
                Built for Results.
              </h1>

              <p className="mt-5 sm:mt-7 text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl animate-fade-up animation-delay-100">
                Opsloom helps manufacturers eliminate manual reporting, automate operations, improve maintenance visibility, and unlock data-driven decision making through practical AI and modern software.
              </p>

              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-up animation-delay-200">
                <Link to="/book-a-demo" className="btn-glow text-base px-7 py-3.5 w-full sm:w-auto">
                  Book a Demo <ArrowRight size={18} />
                </Link>
                <a href="#system-demos" className="btn-secondary text-base px-7 py-3.5 w-full sm:w-auto">
                  <Play size={16} className="text-ops-blue dark:text-[#60A5FA]" fill="currentColor" />
                  Watch System Demos
                </a>
              </div>

              {/* Stats row */}
              <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up animation-delay-300">
                {stats.map((stat, i) => (
                  <div key={i} className="ops-card p-3.5 sm:p-4">
                    <p className="text-2xl sm:text-3xl font-bold font-display tabular-nums text-slate-950 dark:text-white">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-1 leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live Hero Command Visual */}
            <div className="lg:col-span-6 animate-fade-up animation-delay-200">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="section-white py-10 sm:py-14">
        <div className="container-max section-padding">
          <Reveal>
            <p className="text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.14em] mb-6 sm:mb-8">
              Why manufacturers trust Opsloom
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
            {trustStatements.map((item, i) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              const isLast = i === trustStatements.length - 1;
              return (
                <Reveal key={i} delay={i * 50} className={isLast ? 'sm:col-span-2 lg:col-span-1' : ''}>
                  <div className="flex sm:flex-col items-center sm:text-center gap-4 sm:gap-0 p-4 sm:p-5 ops-card card-hover group h-full">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center sm:mb-3 shrink-0 group-hover:bg-ops-blue group-hover:scale-105 transition-all duration-200">
                      <Icon size={21} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE SYSTEM DEMOS & INLINE VIDEO THEATER */}
      <section id="system-demos" className="section-obsidian py-14 sm:py-20 lg:py-28">
        <img
          src={heroFactoryImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050914]/95 via-[#081022]/90 to-[#050914]/95 pointer-events-none" />
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA] mb-3">
                  See It In Action · Real System Demos
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
                  Watch our platforms working <span className="text-[#60A5FA]">in real operations</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                  Select any walkthrough or EABC module from the playlist to stream it directly on stage.
                </p>
              </div>
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all whitespace-nowrap w-fit"
              >
                Explore All Videos <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <VideoTheater />
          </Reveal>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-canvas py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <div>
                <p className="badge-pill mb-3">About Opsloom</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
                  Built from real <span className="gradient-text">manufacturing experience</span>
                </h2>
                <p className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  Opsloom was founded after seeing the inefficiencies of paper processes, disconnected systems, and manual reporting on factory floors. We believe technology should simplify manufacturing, not complicate it.
                </p>
                <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Our mission is to help manufacturers become more productive through practical digital transformation — using AI, automation, and modern software to solve real operational problems.
                </p>
                <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="stat-card">
                    <p className="text-xs font-bold text-ops-blue dark:text-[#60A5FA] uppercase tracking-wider mb-2">Mission</p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      Helping manufacturers become more productive through practical digital transformation.
                    </p>
                  </div>
                  <div className="stat-card">
                    <p className="text-xs font-bold text-[#00A88A] dark:text-[#00D4AA] uppercase tracking-wider mb-2">Vision</p>
                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      To become one of the world's leading industrial technology companies enabling intelligent manufacturing.
                    </p>
                  </div>
                </div>
                <Link to="/about" className="btn-secondary mt-7 sm:mt-8">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FactoryScene />
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OPSLOOM */}
      <section className="section-blueprint py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <SectionHeading
              badge="Why Opsloom"
              title={<>Built different. <span className="gradient-text">Built for manufacturing.</span></>}
              description="We are not a general IT company. We are manufacturing specialists who build practical, AI-powered solutions that solve real operational problems."
            />
          </Reveal>
          <div className="mt-10 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {whyChooseOpsloom.map((item, i) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              return (
                <Reveal key={i} delay={(i % 4) * 60}>
                  <div className="group feature-card h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center group-hover:bg-ops-blue group-hover:scale-105 transition-all duration-200">
                        <Icon size={21} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal>
            <div className="mt-10 text-center">
              <Link to="/solutions" className="btn-primary">
                Explore All 14 Solutions <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AI CAPABILITIES */}
      <section className="section-white py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <NeuralNetworkViz />
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="badge-pill mb-3">AI for Manufacturing</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
                  Practical AI that serves the <span className="gradient-text">factory floor</span>
                </h2>
                <p className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  We integrate AI into real manufacturing operations — predictive maintenance, anomaly detection, process optimization, and intelligent automation. Not theory. Practice.
                </p>
                <div className="mt-7 sm:mt-8 space-y-3">
                  {aiCapabilities.map((item, i) => (
                    <div key={i} className="group flex items-start gap-4 p-4 ops-card-subtle hover:border-ops-blue/50 hover:shadow-card transition-all duration-200">
                      <div className="w-10 h-10 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center shrink-0 group-hover:bg-ops-blue transition-all duration-200">
                        <item.icon size={20} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">{item.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DASHBOARD SHOWCASE — Executive Obsidian Band */}
      <section className="section-obsidian py-14 sm:py-20 lg:py-28">
        <img
          src={controlRoomImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070C17]/95 via-[#070C17]/85 to-[#070C17]/90 pointer-events-none" />
        <div className="container-max section-padding relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA] mb-3">
                  Operational Intelligence
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight text-balance">
                  Real-time visibility into <span className="text-[#60A5FA]">every operation</span>
                </h2>
                <p className="mt-5 sm:mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
                  Custom dashboards that turn raw operational data into confident decisions. Track OEE, MTBF, MTTR, PM compliance, downtime, and production metrics — all in real-time.
                </p>
                <div className="mt-7 sm:mt-8 grid grid-cols-2 gap-3">
                  {dashboardMetrics.map((item, i) => (
                    <div key={i} className="ops-card-dark flex items-center gap-3 p-3.5 sm:p-4 hover:border-[#60A5FA]/50 transition-all duration-200">
                      <item.icon size={18} className="text-[#60A5FA] shrink-0" />
                      <span className="text-sm font-semibold text-white">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <DashboardMockup variant="executive" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONNECTED MACHINES + PREDICTIVE MAINTENANCE */}
      <section className="section-canvas py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Connected Operations"
              title={<>Connect every machine. <span className="gradient-text">Predict every failure.</span></>}
              description="We break down data silos by connecting your machines, sensors, and systems into a unified operational platform — then use AI to predict failures before they happen."
            />
          </Reveal>
          <div className="mt-10 sm:mt-16 grid lg:grid-cols-2 gap-6 sm:gap-8">
            <Reveal>
              <div className="feature-card p-5 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-4 sm:mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center shrink-0">
                    <Database size={22} className="text-ops-blue dark:text-[#60A5FA]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">Unified Data Platform</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 sm:mb-6">
                  Real-time data flows from the shop floor to the executive dashboard. Every machine, every sensor, every process — connected.
                </p>
                <ConnectedMachines />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="feature-card p-5 sm:p-8 h-full">
                <div className="flex items-center gap-3 mb-4 sm:mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <TrendingUp size={22} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white">Predictive Insights</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 sm:mb-6">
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
      <section className="section-white py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="badge-pill mb-3">Case Studies</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight">
                  Real results. <span className="gradient-text">Real factories.</span>
                </h2>
              </div>
              <Link to="/case-studies" className="btn-secondary whitespace-nowrap w-fit">
                View All {caseStudies.length} Case Studies <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {caseStudies.slice(0, 3).map((cs, i) => (
              <Reveal key={cs.id} delay={i * 70}>
                <Link to={`/case-studies/${cs.slug}`} className="group p-6 ops-card card-lift h-full flex flex-col">
                  <p className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA] mb-2">{cs.industry}</p>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white mb-3 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors">{cs.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 flex-1">{cs.summary}</p>
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-700/80">
                    {cs.results.slice(0, 2).map((r, j) => (
                      <div key={j}>
                        <p className="text-base font-bold font-mono tabular-nums gradient-text">{r.value}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{r.metric}</p>
                      </div>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* KNOWLEDGE & RESOURCES PREVIEW (Insights + Templates right on Home!) */}
      <section className="section-canvas py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <p className="badge-pill mb-3">Knowledge & Resources</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
                  Insights, guides, and <span className="gradient-text">practical playbooks</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#0E1525] border border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => setHubTab('insights')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      hubTab === 'insights'
                        ? 'bg-ops-blue text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <BookOpen size={14} /> Latest Insights ({blogPosts.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setHubTab('resources')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                      hubTab === 'resources'
                        ? 'bg-ops-blue text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <FileText size={14} /> Guides & Checklists ({resources.length})
                  </button>
                </div>
                <Link
                  to={hubTab === 'insights' ? '/insights' : '/resources'}
                  className="btn-secondary whitespace-nowrap"
                >
                  View All <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>

          {hubTab === 'insights' ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {blogPosts.slice(0, 3).map((post, i) => (
                <Reveal key={post.id} delay={i * 70}>
                  <Link to={`/insights/${post.slug}`} className="group ops-card overflow-hidden card-hover h-full flex flex-col">
                    <BlogFeaturedImage category={post.category} />
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs mb-2.5">
                        <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">{post.category}</span>
                        <span className="text-slate-400" aria-hidden="true">·</span>
                        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <Clock size={12} /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-4 flex-1">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] group-hover:gap-2.5 transition-all">
                        Read Article <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {resources.slice(0, 3).map((res, i) => (
                <Reveal key={res.id} delay={i * 70}>
                  <Link to="/resources" className="group ops-card overflow-hidden card-hover h-full flex flex-col">
                    <ResourceCover type={res.type} title={res.title} />
                    <div className="p-5 sm:p-6 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA]">{res.category}</span>
                        {res.comingSoon && (
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Preview</span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors">
                        {res.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">
                        {res.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] group-hover:gap-2.5 transition-all">
                        Explore Resources <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* INDUSTRIES PREVIEW */}
      <section className="section-white py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding">
          <Reveal>
            <SectionHeading
              badge="Industries"
              title={<>Serving the full <span className="gradient-text">manufacturing spectrum</span></>}
              description="From animal health to industrial manufacturing — we understand the unique challenges of each industry we serve."
            />
          </Reveal>
          <div className="mt-10 sm:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {industries.slice(0, 10).map((ind, i) => (
              <Reveal key={ind.id} delay={(i % 5) * 50}>
                <Link to="/industries" className="group ops-card flex flex-col items-center text-center p-4 sm:p-5 card-hover h-full">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center mb-3 group-hover:bg-ops-blue group-hover:scale-105 transition-all duration-200">
                    <ind.icon size={21} className="text-ops-blue dark:text-[#60A5FA] group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">{ind.name}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-blueprint py-14 sm:py-20 lg:py-28">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <SectionHeading
              badge="Testimonials"
              title="Client testimonials"
              description="Client testimonials will appear here as Opsloom partners share their manufacturing transformation experiences."
            />
          </Reveal>
          <div className="mt-10 sm:mt-16 max-w-2xl mx-auto">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 80}>
                <div className="ops-card p-6 sm:p-8 flex flex-col">
                  <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed flex-1 italic">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700/80 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center text-ops-blue dark:text-[#60A5FA] font-semibold text-sm shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">{t.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{t.title} · {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1558C0] via-ops-blue to-[#0D3C8A]" />
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-ops-accent/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight text-balance">
                Ready to digitize your manufacturing?
              </h2>
              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-blue-100 leading-relaxed">
                Book a demo and discover how Opsloom can help you eliminate manual processes, reduce downtime, and unlock data-driven operations.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-ops-blue font-bold text-base hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-xl whitespace-nowrap">
                  Book a Demo <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/15 text-white font-bold text-base border border-white/25 hover:bg-white/25 transition-all duration-200 hover:-translate-y-0.5 backdrop-blur-sm whitespace-nowrap">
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
