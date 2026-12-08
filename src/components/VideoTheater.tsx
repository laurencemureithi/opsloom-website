import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, ExternalLink, Film, Layers } from 'lucide-react';
import YouTubeThumb from './YouTubeThumb';
import { videos, eabcModules, featuredPlaylist } from '../data/videos';

interface ShowcaseEntry {
  id: string;
  videoId: string;
  title: string;
  description: string;
  tag: string;
  externalUrl?: string;
}

const demoItems: ShowcaseEntry[] = [
  {
    id: 'playlist-main',
    videoId: featuredPlaylist.videoId,
    title: featuredPlaylist.title,
    description: featuredPlaylist.description + ' Full platform walkthrough across maintenance, production, inventory, and executive intelligence.',
    tag: 'Flagship Series',
    externalUrl: featuredPlaylist.url,
  },
  ...videos.map((v) => ({
    id: v.id,
    videoId: v.videoId,
    title: v.title,
    description: v.description,
    tag: v.category,
    externalUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
  })),
];

const moduleItems: ShowcaseEntry[] = eabcModules.map((m) => ({
  id: m.id,
  videoId: m.videoId,
  title: `${String(m.order).padStart(2, '0')} · ${m.title}`,
  description: m.description,
  tag: `Module ${m.order}`,
  externalUrl: `https://www.youtube.com/watch?v=${m.videoId}`,
}));

export default function VideoTheater() {
  const [tab, setTab] = useState<'demos' | 'modules'>('demos');
  const [activeId, setActiveId] = useState<string>(demoItems[0].id);
  const [isPlaying, setIsPlaying] = useState(false);

  const items = tab === 'demos' ? demoItems : moduleItems;
  const activeItem = items.find((item) => item.id === activeId) || items[0];

  const handleTabChange = (nextTab: 'demos' | 'modules') => {
    setTab(nextTab);
    const nextList = nextTab === 'demos' ? demoItems : moduleItems;
    setActiveId(nextList[0].id);
    setIsPlaying(false);
  };

  const handleSelectItem = (item: ShowcaseEntry) => {
    setActiveId(item.id);
    setIsPlaying(true);
  };

  return (
    <div className="ops-instrument overflow-hidden border border-slate-700/80 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.65)]">
      {/* Top Theater Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#0A1120] border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse shrink-0" />
          <span className="text-xs font-mono uppercase tracking-widest text-slate-300 font-semibold">
            Opsloom Media Console · 12 Walkthroughs
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-[#111C33] border border-slate-700/80">
            <button
              type="button"
              onClick={() => handleTabChange('demos')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                tab === 'demos'
                  ? 'bg-ops-blue text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Film size={13} /> Platform Demos ({demoItems.length})
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('modules')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                tab === 'modules'
                  ? 'bg-ops-blue text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Layers size={13} /> EABC Modules ({moduleItems.length})
            </button>
          </div>
        </div>
      </div>

      {/* Main Theater Grid: Stage Left + Playlist Right */}
      <div className="grid lg:grid-cols-12">
        {/* Cinema Player Stage */}
        <div className="lg:col-span-7 bg-[#050912] flex flex-col">
          <div className="relative aspect-video w-full bg-black overflow-hidden">
            {isPlaying ? (
              <iframe
                key={activeItem.videoId}
                src={`https://www.youtube.com/embed/${activeItem.videoId}?autoplay=1&rel=0`}
                title={activeItem.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                className="group relative w-full h-full text-left block"
                aria-label={`Play ${activeItem.title}`}
              >
                <YouTubeThumb
                  key={activeItem.videoId}
                  videoId={activeItem.videoId}
                  alt={activeItem.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050912]/90 via-[#050912]/35 to-[#050912]/25 group-hover:via-[#050912]/45 transition-colors" />

                {/* Center Cinema Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-ops-blue/95 group-hover:bg-ops-blue text-white shadow-[0_14px_35px_rgba(27,111,232,0.5)] group-hover:scale-105 transition-all duration-200 border border-white/20">
                    <Play size={22} fill="currentColor" className="ml-0.5" />
                    <span className="text-sm font-bold tracking-wide">Play Video</span>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] font-semibold">
                    {activeItem.tag}
                  </span>
                  <span className="text-xs font-mono text-slate-300 hidden sm:inline">
                    Click to stream inline
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Active Video Details Bar */}
          <div className="p-5 sm:p-6 bg-[#080E1B] border-t border-slate-800/90 flex-1 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA] font-semibold">
                  {activeItem.tag}
                </span>
                {activeItem.externalUrl && (
                  <a
                    href={activeItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    YouTube <ExternalLink size={12} />
                  </a>
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                {activeItem.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="btn-primary py-2.5 px-5 text-xs sm:text-sm"
                >
                  <Play size={14} fill="currentColor" /> Play Here
                </button>
              ) : (
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Playing inline
                </span>
              )}
              <Link
                to="/videos"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#60A5FA] hover:text-white transition-colors"
              >
                Open Full Video Library <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Playlist Queue */}
        <div className="lg:col-span-5 bg-[#0A1120] border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col">
          <div className="px-4 sm:px-5 py-3 border-b border-slate-800/90 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {tab === 'demos' ? 'Featured Walkthroughs' : 'EABC System Modules'}
            </span>
            <span className="text-xs font-mono text-slate-500">
              Select to watch
            </span>
          </div>

          <div className="divide-y divide-slate-800/80 max-h-[420px] lg:max-h-[460px] overflow-y-auto">
            {items.map((item) => {
              const selected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`w-full text-left p-3.5 sm:p-4 flex items-center gap-3.5 transition-all duration-200 border-l-2 ${
                    selected
                      ? 'bg-ops-blue/15 border-ops-blue'
                      : 'border-transparent hover:bg-slate-800/45'
                  }`}
                >
                  <div className="relative w-24 sm:w-28 aspect-video rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-slate-700/70">
                    <YouTubeThumb
                      videoId={item.videoId}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        selected ? 'bg-ops-blue text-white' : 'bg-white/90 text-ops-blue'
                      }`}>
                        <Play size={12} fill="currentColor" className="ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className={`text-2xs font-mono uppercase tracking-wider font-semibold ${
                        selected ? 'text-[#60A5FA]' : 'text-slate-400'
                      }`}>
                        {item.tag}
                      </span>
                      {selected && (
                        <span className="text-2xs font-mono text-emerald-400 font-semibold">
                          Active
                        </span>
                      )}
                    </div>
                    <p className={`text-sm font-semibold leading-snug line-clamp-1 ${
                      selected ? 'text-white' : 'text-slate-200'
                    }`}>
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
