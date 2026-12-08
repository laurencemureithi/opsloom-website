import { useEffect, useRef, useState } from 'react';
import heroFactoryImg from '../assets/images/hero_factory_floor_1796733148472.jpg';
import smartFactoryImg from '../assets/images/smart_factory_operations_1796733148805.jpg';
import predictiveMachineryImg from '../assets/images/predictive_iot_machinery_1796733149684.jpg';
import controlRoomImg from '../assets/images/plant_control_room_1796733150963.jpg';

function SafePhoto({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#0F1B33] via-[#132240] to-[#080E1B] ${className}`}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

// ============= ANIMATED COUNTER =============
export function Counter({ value, suffix = '', duration = 1600 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
          else setCount(value);
        };
        tick();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>;
}

// ============= HERO VISUAL — Live-Ticking Command Showcase =============
const heroLines = [
  {
    id: 'all',
    shortLabel: 'Overview',
    label: 'Plant Overview',
    health: 98,
    oee: 94,
    downtime: '-18%',
    scheduled: '3 Units',
    baseUnits: 1428,
    bars: [68, 76, 72, 86, 82, 94],
    sensor: 'Temp 61.4°C · Vib 1.2 mm/s',
  },
  {
    id: 'lineA',
    shortLabel: 'Line A',
    label: 'Assembly Line A',
    health: 99,
    oee: 96,
    downtime: '-24%',
    scheduled: '1 Unit',
    baseUnits: 684,
    bars: [74, 82, 85, 90, 92, 96],
    sensor: 'Temp 58.9°C · Vib 0.9 mm/s',
  },
  {
    id: 'lineB',
    shortLabel: 'Line B',
    label: 'Packaging Line B',
    health: 95,
    oee: 91,
    downtime: '-14%',
    scheduled: '2 Units',
    baseUnits: 744,
    bars: [62, 70, 68, 84, 79, 91],
    sensor: 'Temp 64.2°C · Vib 1.5 mm/s',
  },
];

export function HeroVisual() {
  const [activeLine, setActiveLine] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, []);

  const current = heroLines[activeLine];
  const liveUnits = current.baseUnits + (tick % 24) * 3;
  const liveBars = current.bars.map((b, i) =>
    Math.min(100, Math.max(40, b + ((tick + i) % 3 === 0 ? 3 : (tick + i) % 3 === 1 ? -2 : 0)))
  );

  return (
    <div className="relative w-full">
      <div className="absolute -inset-3 bg-gradient-to-tr from-ops-blue/25 via-ops-blue-light/10 to-ops-accent/15 rounded-3xl blur-2xl pointer-events-none" />

      <div className="relative ops-instrument overflow-hidden">
        {/* Top anodized window bar — wraps cleanly on small mobile screens */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 border-b border-slate-800/90 bg-[#0B1222]">
          <div className="flex items-center justify-between sm:justify-start gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-2xs font-mono uppercase tracking-widest text-slate-400">
              Opsloom Command Core
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {heroLines.map((line, idx) => (
              <button
                key={line.id}
                type="button"
                onClick={() => setActiveLine(idx)}
                className={`px-2.5 py-1 rounded-md text-2xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  activeLine === idx
                    ? 'bg-ops-blue text-white shadow-sm'
                    : 'text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800/80'
                }`}
              >
                <span className="sm:hidden">{line.shortLabel}</span>
                <span className="hidden sm:inline">{line.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* High-res Automated Factory Floor Hero Photo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060A13]">
          <SafePhoto
            src={heroFactoryImg}
            alt="Automated manufacturing facility floor monitored by Opsloom"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E1B] via-[#080E1B]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080E1B]/75 via-transparent to-transparent" />

          {/* Top-right live unit output badge */}
          <div className="absolute top-3 right-3 px-2.5 py-1.5 rounded-lg bg-[#080E1B]/85 backdrop-blur-md border border-slate-700/80 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-2xs font-mono text-white font-semibold tabular-nums">
              {liveUnits.toLocaleString()} units
            </span>
          </div>

          {/* Bottom live telemetry caption + animated waveform */}
          <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p className="text-2xs font-mono uppercase tracking-widest text-[#60A5FA] mb-0.5 truncate">
                {current.label} · {current.sensor}
              </p>
              <p className="text-sm sm:text-lg font-bold text-white leading-snug">
                Connected Shop-Floor Intelligence
              </p>
            </div>
            <svg viewBox="0 0 88 26" className="w-20 h-6 shrink-0 hidden sm:block opacity-90">
              <polyline
                points={
                  tick % 2 === 0
                    ? '0,16 12,14 22,6 32,20 44,12 56,8 68,17 78,10 88,13'
                    : '0,14 12,10 22,18 32,7 44,15 56,12 68,6 78,16 88,11'
                }
                fill="none"
                stroke="#00D4AA"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-700"
              />
            </svg>
          </div>
        </div>

        {/* Bottom 4-Tile Telemetry Deck */}
        <div className="p-3.5 sm:p-5 bg-[#080E1B] border-t border-slate-800/90">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">Health</span>
                <span className="text-2xs font-semibold text-emerald-400">Optimal</span>
              </div>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-white">{current.health}%</p>
              <div className="mt-2 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-ops-blue rounded-full transition-all duration-500" style={{ width: `${current.health}%` }} />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">Output</span>
              </div>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-white">{current.oee}%</p>
              <div className="mt-2 flex items-end gap-1 h-4">
                {liveBars.map((h, i) => (
                  <div key={i} className="flex-1 bg-slate-800 rounded-sm h-full flex items-end">
                    <div
                      className="w-full bg-gradient-to-t from-ops-blue to-[#60A5FA] rounded-sm transition-all duration-700"
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">PM Queue</span>
                <span className="text-2xs font-semibold text-amber-400">Due</span>
              </div>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-white">{current.scheduled}</p>
              <div className="mt-2 flex gap-1">
                <div className="flex-1 h-1.5 rounded-full bg-amber-400" />
                <div className="flex-1 h-1.5 rounded-full bg-amber-400" />
                <div className="flex-1 h-1.5 rounded-full bg-slate-700" />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <div className="flex items-center justify-between mb-1">
                <span className="text-2xs font-semibold text-slate-400 uppercase tracking-wider">Downtime</span>
              </div>
              <p className="text-lg sm:text-xl font-bold font-mono tabular-nums text-emerald-400">{current.downtime}</p>
              <p className="text-2xs text-slate-400 mt-1.5">vs. prior 30d</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============= INTERACTIVE DASHBOARD MOCKUP =============
type DashboardScope = 'all' | 'lineA' | 'lineB' | 'lineC';

const scopeData: Record<
  DashboardScope,
  {
    label: string;
    oee: string;
    oeeTrend: string;
    mttr: string;
    mttrTrend: string;
    mtbf: string;
    mtbfTrend: string;
    bars: number[];
    alertLabel: string;
    alertColor: string;
  }
> = {
  all: {
    label: 'All Lines',
    oee: '85%',
    oeeTrend: '+3%',
    mttr: '2.4h',
    mttrTrend: '-12%',
    mtbf: '168h',
    mtbfTrend: '+8%',
    bars: [65, 80, 45, 90, 70, 55, 85, 60, 75, 50, 95, 68],
    alertLabel: 'Temp threshold watch',
    alertColor: 'bg-rose-400',
  },
  lineA: {
    label: 'Line A',
    oee: '91%',
    oeeTrend: '+6%',
    mttr: '1.8h',
    mttrTrend: '-19%',
    mtbf: '214h',
    mtbfTrend: '+12%',
    bars: [72, 84, 78, 92, 85, 80, 90, 88, 91, 86, 96, 91],
    alertLabel: 'All parameters nominal',
    alertColor: 'bg-emerald-400',
  },
  lineB: {
    label: 'Line B',
    oee: '84%',
    oeeTrend: '+2%',
    mttr: '2.6h',
    mttrTrend: '-9%',
    mtbf: '154h',
    mtbfTrend: '+5%',
    bars: [58, 72, 64, 82, 76, 69, 84, 75, 80, 72, 88, 84],
    alertLabel: 'PM scheduled in 48h',
    alertColor: 'bg-amber-400',
  },
  lineC: {
    label: 'Line C',
    oee: '79%',
    oeeTrend: '+1%',
    mttr: '3.1h',
    mttrTrend: '-5%',
    mtbf: '132h',
    mtbfTrend: '+4%',
    bars: [52, 68, 40, 78, 62, 48, 74, 56, 70, 62, 82, 79],
    alertLabel: 'Bearing inspection active',
    alertColor: 'bg-amber-400',
  },
};

export function DashboardMockup({ variant = 'default' }: { variant?: 'default' | 'maintenance' | 'production' | 'inventory' | 'executive' }) {
  const [scope, setScope] = useState<DashboardScope>('all');
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulseTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, []);

  const active = scopeData[scope];

  return (
    <div className="relative w-full ops-instrument p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ops-blue-light/70 to-transparent scan-line" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ops-accent/40 to-transparent" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-2xs font-semibold text-slate-300 uppercase tracking-wider">
            {variant === 'maintenance'
              ? 'Maintenance Dashboard'
              : variant === 'production'
              ? 'Production Dashboard'
              : variant === 'inventory'
              ? 'Inventory Dashboard'
              : variant === 'executive'
              ? 'Executive Dashboard'
              : 'Operations Dashboard'}
          </span>
        </div>

        {/* Interactive Line Switcher */}
        <div className="flex items-center gap-1 bg-[#111C33] p-1 rounded-lg border border-slate-700/80 overflow-x-auto no-scrollbar">
          {(['all', 'lineA', 'lineB', 'lineC'] as DashboardScope[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScope(key)}
              className={`px-2.5 py-1 rounded-md text-2xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                scope === key
                  ? 'bg-ops-blue text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {scopeData[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5">
        {[
          { label: 'OEE', value: active.oee, trend: active.oeeTrend, color: 'text-emerald-400' },
          { label: 'MTTR', value: active.mttr, trend: active.mttrTrend, color: 'text-emerald-400' },
          { label: 'MTBF', value: active.mtbf, trend: active.mtbfTrend, color: 'text-emerald-400' },
        ].map((kpi, i) => (
          <div key={i} className="p-3 sm:p-3.5 rounded-xl bg-[#111C33] border border-slate-700/80">
            <p className="text-2xs font-medium text-slate-400 uppercase tracking-wider">{kpi.label}</p>
            <p className="text-base sm:text-lg font-bold font-mono tabular-nums text-white mt-1">{kpi.value}</p>
            <p className={`text-2xs font-semibold font-mono tabular-nums ${kpi.color} mt-0.5`}>{kpi.trend}</p>
          </div>
        ))}
      </div>

      {/* Chart area */}
      <div className="rounded-xl bg-[#111C33] border border-slate-700/80 p-3.5 sm:p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xs font-semibold text-slate-300 uppercase tracking-wider">
            Production Trend · {active.label}
          </span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#60A5FA] animate-pulse" />
            <span className="text-2xs text-slate-400">12 months</span>
          </div>
        </div>
        <div className="flex items-end gap-1 sm:gap-1.5 h-24">
          {active.bars.map((h, i) => {
            const modulated = i === active.bars.length - 1 && pulseTick % 2 === 1 ? Math.min(100, h + 4) : h;
            return (
              <div key={i} className="flex-1 flex flex-col justify-end h-full">
                <div
                  className="w-full rounded-t-sm bg-gradient-to-t from-ops-blue/50 via-ops-blue to-[#60A5FA] transition-all duration-700"
                  style={{ height: `${modulated}%` }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Status row — stacks cleanly on narrow mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3.5 rounded-xl bg-[#111C33] border border-slate-700/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xs font-semibold text-slate-300 uppercase tracking-wider">Machine Status</span>
          </div>
          <div className="space-y-1.5">
            {[
              { name: 'Line A', status: 'Running', color: 'bg-emerald-400' },
              { name: 'Line B', status: 'Running', color: 'bg-emerald-400' },
              { name: 'Line C', status: 'Maintenance', color: 'bg-amber-400' },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${m.color} animate-pulse shrink-0`} />
                <span className="text-2xs text-slate-200">{m.name}</span>
                <span className="text-2xs text-slate-400 ml-auto">{m.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#111C33] border border-slate-700/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xs font-semibold text-slate-300 uppercase tracking-wider">Alerts</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${active.alertColor} shrink-0`} />
              <span className="text-2xs text-slate-200 truncate">{active.alertLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
              <span className="text-2xs text-slate-200">PM due soon</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#60A5FA] shrink-0" />
              <span className="text-2xs text-slate-200">Sync complete</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============= INDUSTRIAL SCENE ILLUSTRATIONS =============
export function FactoryScene({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative ops-instrument overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060A13]">
          <SafePhoto
            src={smartFactoryImg}
            alt="Precision cleanroom manufacturing line with digital tablet telemetry"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E1B] via-[#080E1B]/25 to-transparent" />
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 rounded-lg bg-[#080E1B]/85 backdrop-blur-md border border-slate-700/80 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-2xs font-mono uppercase tracking-widest text-[#60A5FA] font-semibold">
              Shop-Floor Execution
            </span>
          </div>
        </div>
        <div className="p-4 sm:p-5 bg-[#080E1B] border-t border-slate-800 grid grid-cols-3 gap-2 sm:gap-3">
          {[
            { label: 'Shift Logs', value: 'Digital' },
            { label: 'Data Sync', value: 'Real-Time' },
            { label: 'Traceability', value: '100%' },
          ].map((stat, i) => (
            <div key={i} className="p-2.5 sm:p-3 rounded-xl bg-[#0F172A] border border-slate-800">
              <p className="text-2xs text-slate-400 uppercase tracking-wider truncate">{stat.label}</p>
              <p className="text-xs sm:text-sm font-bold font-mono text-white mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============= NEURAL NETWORK / PREDICTIVE AI HARDWARE VISUAL =============
export function NeuralNetworkViz({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative ops-instrument overflow-hidden">
        {/* Top Real Industrial Hardware Photo */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060A13]">
          <SafePhoto
            src={predictiveMachineryImg}
            alt="Precision CNC machinery equipped with predictive IIoT vibration and thermal sensors"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080E1B] via-[#080E1B]/35 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <span className="text-2xs sm:text-xs font-mono uppercase tracking-widest text-[#60A5FA] font-semibold truncate">
              IIoT Signal → AI Inference
            </span>
            <span className="text-2xs font-mono text-emerald-400 font-semibold shrink-0">99.2% Conf.</span>
          </div>
        </div>

        {/* Embedded Dark Telemetry Neural Graph with animated signal packets */}
        <div className="p-4 sm:p-5 bg-[#080E1B] border-t border-slate-800 text-slate-300">
          <svg viewBox="0 0 400 185" className="w-full h-auto">
            <defs>
              <radialGradient id="nodeGlow">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#1B6FE8" stopOpacity="0" />
              </radialGradient>
            </defs>

            {[35, 70, 105, 140].map((y1, i) =>
              [24, 56, 88, 120, 152].map((y2, j) => (
                <line key={`l1-${i}-${j}`} x1="55" y1={y1} x2="170" y2={y2} stroke="#3B82F6" strokeWidth="0.7" opacity={0.22 + ((i + j) % 3) * 0.12} />
              ))
            )}
            {[24, 56, 88, 120, 152].map((y1, i) =>
              [35, 72, 109, 146].map((y2, j) => (
                <line key={`l2-${i}-${j}`} x1="170" y1={y1} x2="280" y2={y2} stroke="#60A5FA" strokeWidth="0.7" opacity={0.22 + ((i + j) % 3) * 0.12} />
              ))
            )}
            {[35, 72, 109, 146].map((y1, i) =>
              [48, 88, 128].map((y2, j) => (
                <line key={`l3-${i}-${j}`} x1="280" y1={y1} x2="355" y2={y2} stroke="#00D4AA" strokeWidth="0.9" opacity={0.3 + ((i + j) % 2) * 0.18} />
              ))
            )}

            {/* Animated traveling signal dots */}
            <circle r="2.8" fill="#60A5FA">
              <animate attributeName="cx" values="55;170;280;355" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="cy" values="35;56;72;48" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <circle r="2.8" fill="#00D4AA">
              <animate attributeName="cx" values="55;170;280;355" dur="3.4s" begin="0.8s" repeatCount="indefinite" />
              <animate attributeName="cy" values="105;120;109;128" dur="3.4s" begin="0.8s" repeatCount="indefinite" />
            </circle>

            {[35, 70, 105, 140].map((y, i) => (
              <g key={`n1-${i}`}>
                <circle cx="55" cy={y} r="12" fill="url(#nodeGlow)" />
                <circle cx="55" cy={y} r="4.5" fill="#3B82F6" />
              </g>
            ))}
            {[24, 56, 88, 120, 152].map((y, i) => (
              <g key={`n2-${i}`}>
                <circle cx="170" cy={y} r="10" fill="url(#nodeGlow)" />
                <circle cx="170" cy={y} r="4" fill="#60A5FA" />
              </g>
            ))}
            {[35, 72, 109, 146].map((y, i) => (
              <g key={`n3-${i}`}>
                <circle cx="280" cy={y} r="10" fill="url(#nodeGlow)" />
                <circle cx="280" cy={y} r="4" fill="#3B82F6" />
              </g>
            ))}
            {[48, 88, 128].map((y, i) => (
              <g key={`n4-${i}`}>
                <circle cx="355" cy={y} r="12" fill="url(#nodeGlow)" />
                <circle cx="355" cy={y} r="5" fill="#00D4AA" />
              </g>
            ))}

            <text x="55" y="175" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">Sensors</text>
            <text x="170" y="175" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">Patterns</text>
            <text x="280" y="175" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="600">Model</text>
            <text x="355" y="175" textAnchor="middle" fill="#00D4AA" fontSize="10" fontWeight="700">Action</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ============= WORKFLOW DIAGRAM =============
export function WorkflowDiagram({ className = '' }: { className?: string }) {
  const steps = [
    { icon: 'M3 12h4l2-7 4 14 2-7h4', label: 'Data' },
    { icon: 'M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2', label: 'Process' },
    { icon: 'M3 3v18h18 M7 14l4-4 3 3 5-6', label: 'Analyze' },
    { icon: 'M5 12l5 5 9-9', label: 'Optimize' },
  ];

  return (
    <div className={`relative ${className}`}>
      <div className="relative ops-instrument p-6 sm:p-8 overflow-hidden text-white">
        <div className="grid grid-cols-2 lg:flex lg:flex-row items-center justify-between gap-6">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col lg:flex-row items-center gap-3 sm:gap-4">
              <div className="relative">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-ops-blue/20 flex items-center justify-center border border-ops-blue/40">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 text-[#60A5FA]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={step.icon} />
                  </svg>
                </div>
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-ops-blue text-white text-2xs font-bold flex items-center justify-center">
                  {i + 1}
                </div>
              </div>
              <span className="text-sm font-semibold text-white">{step.label}</span>
              {i < steps.length - 1 && (
                <svg className="w-6 h-6 text-[#60A5FA]/70 hidden lg:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M5 12h14 M12 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>
        <div className="mt-6 h-px bg-gradient-to-r from-transparent via-ops-blue/50 to-transparent relative overflow-hidden">
          <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent shimmer-line" />
        </div>
      </div>
    </div>
  );
}

// ============= SERVICE ILLUSTRATION =============
export function ServiceIllustration({ type, className = '' }: { type: string; className?: string }) {
  const illustrations: Record<string, JSX.Element> = {
    maintenance: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <g transform="translate(100 65)">
          <circle r="32" fill="none" stroke="#60A5FA" strokeWidth="1.8" opacity="0.7" />
          <circle r="21" fill="none" stroke="#60A5FA" strokeWidth="1.2" opacity="0.5" />
          {[...Array(8)].map((_, i) => (
            <rect key={i} x="-3" y="-39" width="6" height="11" rx="1" fill="#60A5FA" opacity="0.65"
              transform={`rotate(${i * 45})`} />
          ))}
          <circle r="8" fill="#1B6FE8" opacity="0.4" />
          <circle r="4" fill="#60A5FA" />
        </g>
        <g transform="translate(142 32) rotate(45)" opacity="0.8">
          <rect x="0" y="0" width="4" height="28" rx="2" fill="#00D4AA" />
          <path d="M-4 0 L0 -8 L4 0 L8 -4 L4 -12 L-4 -12 L-8 -4 Z" fill="#00D4AA" />
        </g>
      </svg>
    ),
    ai: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <g>
          {[0, 1, 2, 3, 4].map((i) =>
            [0, 1, 2, 3, 4].map((j) => (
              <line key={`${i}-${j}`} x1={50 + i * 25} y1={30} x2={50 + j * 25} y2={100}
                stroke="#60A5FA" strokeWidth="0.7" opacity={0.22 + ((i + j) % 3) * 0.12} />
            ))
          )}
          {[50, 75, 100, 125, 150].map((x, i) => (
            <circle key={`top-${i}`} cx={x} cy={30} r="4.5" fill="#3B82F6" />
          ))}
          {[50, 75, 100, 125, 150].map((x, i) => (
            <circle key={`bot-${i}`} cx={x} cy={100} r="4.5" fill="#60A5FA" />
          ))}
          <circle cx="100" cy="65" r="7" fill="#3B82F6" opacity="0.4" />
          <circle cx="100" cy="65" r="3.5" fill="#00D4AA" />
        </g>
      </svg>
    ),
    dashboards: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <rect x="20" y="14" width="160" height="102" rx="6" fill="#1B6FE8" fillOpacity="0.08" stroke="#60A5FA" strokeWidth="1.2" opacity="0.65" />
        <rect x="30" y="24" width="40" height="22" rx="3" fill="#3B82F6" opacity="0.32" />
        <rect x="80" y="24" width="40" height="22" rx="3" fill="#3B82F6" opacity="0.24" />
        <rect x="130" y="24" width="40" height="22" rx="3" fill="#00D4AA" opacity="0.32" />
        <g transform="translate(32 58)">
          {[20, 34, 24, 40, 28, 44, 34].map((h, i) => (
            <rect key={i} x={i * 19} y={48 - h} width="12" height={h} rx="1.5" fill="#60A5FA" opacity={0.4 + i * 0.06} />
          ))}
        </g>
        <polyline points="30,104 60,90 90,96 120,78 150,84 172,68"
          fill="none" stroke="#00D4AA" strokeWidth="2" opacity="0.9" />
      </svg>
    ),
    automation: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <g>
          <rect x="30" y="96" width="32" height="18" rx="3" fill="#3B82F6" opacity="0.45" />
          <line x1="46" y1="96" x2="82" y2="56" stroke="#60A5FA" strokeWidth="4.5" strokeLinecap="round" opacity="0.8" />
          <line x1="82" y1="56" x2="132" y2="38" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
          <circle cx="46" cy="96" r="5" fill="#3B82F6" />
          <circle cx="82" cy="56" r="4.5" fill="#60A5FA" />
          <circle cx="132" cy="38" r="3.5" fill="#00D4AA" />
          <rect x="126" y="34" width="16" height="10" rx="2" fill="#60A5FA" opacity="0.6" />
        </g>
        <line x1="138" y1="108" x2="188" y2="108" stroke="#60A5FA" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 2" />
        <rect x="150" y="98" width="12" height="10" rx="1.5" fill="#00D4AA" opacity="0.7" />
      </svg>
    ),
    quality: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <circle cx="100" cy="65" r="38" fill="none" stroke="#60A5FA" strokeWidth="1.5" opacity="0.55" />
        <circle cx="100" cy="65" r="24" fill="none" stroke="#60A5FA" strokeWidth="1.2" opacity="0.45" />
        <circle cx="100" cy="65" r="10" fill="#3B82F6" opacity="0.28" />
        <line x1="100" y1="18" x2="100" y2="112" stroke="#60A5FA" strokeWidth="0.8" opacity="0.4" />
        <line x1="52" y1="65" x2="148" y2="65" stroke="#60A5FA" strokeWidth="0.8" opacity="0.4" />
        <path d="M88 65 L97 74 L116 54" fill="none" stroke="#00D4AA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    inventory: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <g>
          <rect x="40" y="20" width="120" height="90" rx="3" fill="none" stroke="#60A5FA" strokeWidth="1.3" opacity="0.55" />
          <line x1="40" y1="50" x2="160" y2="50" stroke="#60A5FA" strokeWidth="0.8" opacity="0.4" />
          <line x1="40" y1="80" x2="160" y2="80" stroke="#60A5FA" strokeWidth="0.8" opacity="0.4" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect key={`${row}-${col}`} x={48 + col * 27} y={25 + row * 30} width="22" height="21" rx="2"
                fill="#60A5FA" opacity={0.22 + ((row + col) % 3) * 0.14} />
            ))
          )}
        </g>
        <circle cx="172" cy="108" r="4.5" fill="#00D4AA" />
      </svg>
    ),
    analytics: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <g transform="translate(58 65)">
          <circle r="32" fill="none" stroke="#60A5FA" strokeWidth="1.2" opacity="0.4" />
          <path d="M0 -32 A32 32 0 0 1 28 -16 L0 0 Z" fill="#3B82F6" opacity="0.65" />
          <path d="M28 -16 A32 32 0 0 1 16 28 L0 0 Z" fill="#60A5FA" opacity="0.45" />
          <path d="M16 28 A32 32 0 0 1 -28 16 L0 0 Z" fill="#00D4AA" opacity="0.5" />
        </g>
        <g transform="translate(115 36)">
          {[28, 46, 32, 56, 42, 64].map((h, i) => (
            <rect key={i} x={i * 12} y={66 - h} width="8" height={h} rx="1" fill="#60A5FA" opacity={0.35 + i * 0.08} />
          ))}
        </g>
        <polyline points="115,86 130,72 145,78 160,58 175,62"
          fill="none" stroke="#00D4AA" strokeWidth="2" opacity="0.9" />
      </svg>
    ),
    default: (
      <svg viewBox="0 0 200 130" className="w-full h-full">
        <circle cx="100" cy="65" r="32" fill="none" stroke="#60A5FA" strokeWidth="1.5" opacity="0.55" />
        <circle cx="100" cy="65" r="18" fill="#3B82F6" opacity="0.3" />
        <circle cx="100" cy="65" r="6" fill="#00D4AA" />
      </svg>
    ),
  };

  return (
    <div className={`relative h-full bg-[#080E1B] ${className}`}>
      <div className="absolute inset-0 hero-grid-dark opacity-70" />
      <div className="relative h-full p-4">
        {illustrations[type] || illustrations.default}
      </div>
    </div>
  );
}

// ============= BLOG FEATURED IMAGE =============
export function BlogFeaturedImage({ category, className = '' }: { category: string; className?: string }) {
  const themes: Record<string, { icon: string; label: string }> = {
    'AI': { icon: 'M12 2a10 10 0 100 20 10 10 0 000-20z M12 6v6l4 2', label: 'AI & Machine Learning' },
    'Manufacturing': { icon: 'M3 21h18 M5 21V8l7-5 7 5v13 M9 21v-6h6v6', label: 'Manufacturing' },
    'Maintenance': { icon: 'M14.7 6.3a4 4 0 00-5.7 5.7L3 18v3h3l6-6a4 4 0 005.7-5.7z', label: 'Maintenance' },
    'Continuous Improvement': { icon: 'M21 12a9 9 0 11-6.2-8.5 M21 3v6h-6', label: 'Continuous Improvement' },
    'Operations': { icon: 'M3 3v18h18 M7 14l4-4 3 3 5-6', label: 'Operations' },
    'Digital Transformation': { icon: 'M21 12a9 9 0 11-9-9 M21 3v6h-6 M9 12l2 2 4-4', label: 'Digital Transformation' },
    'Automation': { icon: 'M12 2v4 M12 18v4 M4.9 4.9l2.8 2.8 M16.3 16.3l2.8 2.8 M2 12h4 M18 12h4 M4.9 19.1l2.8-2.8 M16.3 7.7l2.8-2.8', label: 'Automation' },
    'Quality': { icon: 'M9 12l2 2 4-4 M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Quality' },
    'Business Systems': { icon: 'M3 3h18v18H3z M3 9h18 M9 21V9', label: 'Business Systems' },
    'Knowledge Management': { icon: 'M4 19.5A2.5 2.5 0 016.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z', label: 'Knowledge Management' },
  };

  const theme = themes[category] || { icon: 'M12 2a10 10 0 100 20 10 10 0 000-20z', label: category };

  return (
    <div className={`relative aspect-video overflow-hidden bg-[#080E1B] ${className}`}>
      <SafePhoto
        src={controlRoomImg}
        alt={theme.label}
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#080E1B]/90 via-[#0E182E]/85 to-[#060A13]/95" />
      <div className="absolute inset-0 hero-grid-dark opacity-60" />

      <div className="relative h-full flex flex-col items-center justify-center p-6 sm:p-8">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-ops-blue/20 flex items-center justify-center mb-3 sm:mb-4 border border-[#60A5FA]/40">
          <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 text-[#60A5FA]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d={theme.icon} />
          </svg>
        </div>
        <span className="text-sm font-semibold text-white tracking-wide text-center">
          {theme.label}
        </span>
      </div>
    </div>
  );
}

// ============= RESOURCE COVER IMAGE =============
export function ResourceCover({ type, title, className = '' }: { type: string; title: string; className?: string }) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-[#080E1B] ${className}`}>
      <SafePhoto
        src={predictiveMachineryImg}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#080E1B]/90 via-[#0F1B33]/85 to-[#060A13]/95" />
      <div className="absolute inset-0 hero-grid-dark opacity-60" />

      <div className="relative h-full flex flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <div className="w-10 h-10 rounded-xl bg-ops-blue/20 flex items-center justify-center border border-[#60A5FA]/40">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#60A5FA]" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M8 13h8 M8 17h5" />
            </svg>
          </div>
          <span className="text-2xs font-semibold uppercase tracking-wider text-[#60A5FA]">
            {type}
          </span>
        </div>
        <div>
          <div className="h-px bg-gradient-to-r from-[#60A5FA]/60 to-transparent mb-3" />
          <p className="text-sm font-bold text-white leading-snug line-clamp-2">{title}</p>
        </div>
      </div>
    </div>
  );
}

// ============= CONNECTED MACHINES VISUAL =============
export function ConnectedMachines({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative ops-instrument p-4 sm:p-5 overflow-hidden text-slate-200">
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-800 gap-2">
          <span className="text-2xs font-mono uppercase tracking-widest text-[#60A5FA] truncate">Shop-Floor Node Topology</span>
          <span className="text-2xs font-mono text-emerald-400 shrink-0">6 Assets Online</span>
        </div>
        <svg viewBox="0 0 400 220" className="w-full h-auto">
          <defs>
            <pattern id="cmGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#60A5FA" strokeWidth="0.5" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="400" height="220" fill="url(#cmGrid)" />

          {/* Central hub */}
          <g transform="translate(200 110)">
            <circle r="34" fill="#1B6FE8" opacity="0.18" />
            <circle r="22" fill="#1B6FE8" opacity="0.28" />
            <circle r="11" fill="#3B82F6" />
            <circle r="16" fill="none" stroke="#60A5FA" strokeWidth="1" opacity="0.65" />
          </g>

          {/* Machine nodes */}
          {[
            { x: 75, y: 50, label: 'M1' },
            { x: 325, y: 50, label: 'M2' },
            { x: 75, y: 170, label: 'M3' },
            { x: 325, y: 170, label: 'M4' },
            { x: 200, y: 32, label: 'M5' },
            { x: 200, y: 188, label: 'M6' },
          ].map((node, i) => (
            <g key={i}>
              <line x1={node.x} y1={node.y} x2="200" y2="110"
                stroke="#60A5FA" strokeWidth="1.2" opacity="0.45" strokeDasharray="4 3" />
              <rect x={node.x - 19} y={node.y - 13} width="38" height="26" rx="5"
                fill="#0F172A" stroke="#3B82F6" strokeWidth="1.2" />
              <circle cx={node.x - 9} cy={node.y} r="2.5" fill="#00D4AA" />
              <text x={node.x + 5} y={node.y + 3} textAnchor="middle" fill="#F8FAFC" fontSize="9" fontWeight="600">{node.label}</text>
            </g>
          ))}

          {[0, 1, 2, 3].map((i) => (
            <circle key={i} r="2.5" fill="#00D4AA">
              <animate attributeName="cx" values={`${[75, 325, 75, 325][i]};200`} dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
              <animate attributeName="cy" values={`${[50, 50, 170, 170][i]};110`} dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ============= PREDICTIVE MAINTENANCE VISUAL =============
export function PredictiveMaintenanceViz({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative ops-instrument p-4 sm:p-5 overflow-hidden text-slate-300">
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-800 gap-2">
          <span className="text-2xs font-mono uppercase tracking-widest text-amber-400 truncate">Vibration Drift Forecast</span>
          <span className="text-2xs font-mono text-slate-400 shrink-0">Intervention Window</span>
        </div>
        <svg viewBox="0 0 400 185" className="w-full h-auto">
          {/* Baseline */}
          <polyline points="0,130 40,125 80,128 120,120 160,122 200,118 240,115 280,120 320,112 360,115 400,110"
            fill="none" stroke="#10b981" strokeWidth="2.2" opacity="0.9" />

          {/* Prediction curve */}
          <polyline points="0,130 40,125 80,128 120,120 160,122 200,118 240,102 280,82 320,58 360,40 400,24"
            fill="none" stroke="#f59e0b" strokeWidth="2.2" opacity="0.95" strokeDasharray="5 3" />

          {/* Threshold line */}
          <line x1="0" y1="48" x2="400" y2="48" stroke="#ef4444" strokeWidth="1" strokeDasharray="6 3" opacity="0.75" />
          <text x="392" y="40" textAnchor="end" fill="#f87171" fontSize="9" fontWeight="600">Failure Threshold</text>

          {/* Current point */}
          <circle cx="200" cy="118" r="5" fill="#10b981" />
          <circle cx="200" cy="118" r="9" fill="#10b981" opacity="0.25">
            <animate attributeName="r" values="5;12;5" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2.2s" repeatCount="indefinite" />
          </circle>
          <text x="200" y="102" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="700">Now</text>

          {/* Predicted failure point */}
          <circle cx="360" cy="40" r="7" fill="#ef4444" opacity="0.3" />
          <circle cx="360" cy="40" r="4" fill="#f87171" />
          <text x="346" y="28" textAnchor="middle" fill="#f87171" fontSize="9" fontWeight="700">Alert</text>

          {/* Axis */}
          <line x1="0" y1="156" x2="400" y2="156" stroke="#475569" strokeWidth="0.9" />
          <text x="200" y="176" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="600">Operating Hours →</text>
        </svg>
      </div>
    </div>
  );
}
