import { useState } from 'react';
import { Play, Clock, ArrowRight, ListVideo } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import VideoModal from '../components/VideoModal';
import YouTubeThumb from '../components/YouTubeThumb';
import { videos, eabcModules, featuredPlaylist, VideoItem, VideoModule } from '../data/videos';

export default function Videos() {
  const [selected, setSelected] = useState<VideoItem | VideoModule | null>(null);

  return (
    <div>
      <PageHero
        badge="Video Library"
        title={<>Learn manufacturing, <span className="gradient-text">visually</span></>}
        subtitle="Watch demos, tutorials, and insights on manufacturing digital transformation, AI, maintenance management, and operational excellence."
      />

      {/* Featured Playlist */}
      <section className="section-white py-14 lg:py-20">
        <div className="container-max section-padding">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-6">
              <ListVideo size={22} className="text-ops-blue dark:text-[#60A5FA]" />
              <h2 className="text-xl font-bold text-slate-950 dark:text-white">Featured Playlist</h2>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-8 rounded-3xl bg-[#F3F4F7] dark:bg-[#111C33] border border-slate-200 dark:border-slate-700/80 shadow-sm">
              <button
                onClick={() => setSelected({ videoId: featuredPlaylist.videoId, title: featuredPlaylist.title, description: featuredPlaylist.description, thumbnail: featuredPlaylist.thumbnail, id: 'pl', duration: '', category: '' } as VideoItem)}
                className="group relative aspect-video rounded-2xl overflow-hidden bg-slate-900"
              >
                <YouTubeThumb
                  videoId={featuredPlaylist.videoId}
                  alt={featuredPlaylist.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-200 shadow-lg">
                    <Play size={28} className="text-ops-blue group-hover:text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-white text-xs font-semibold flex items-center gap-1.5">
                  <ListVideo size={12} /> Playlist
                </div>
              </button>
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-slate-950 dark:text-white mb-3">{featuredPlaylist.title}</h3>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{featuredPlaylist.description}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={featuredPlaylist.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Watch on YouTube <ArrowRight size={16} />
                  </a>
                  <button
                    onClick={() => setSelected({ videoId: featuredPlaylist.videoId, title: featuredPlaylist.title, description: featuredPlaylist.description, thumbnail: featuredPlaylist.thumbnail, id: 'pl', duration: '', category: '' } as VideoItem)}
                    className="btn-secondary"
                  >
                    Play First Video
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="section-canvas py-14 lg:py-20">
        <div className="container-max section-padding">
          <Reveal>
            <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-6">Featured Videos</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, i) => (
              <Reveal key={video.id} delay={(i % 3) * 60}>
                <div className="group ops-card overflow-hidden card-hover h-full flex flex-col">
                  <button
                    onClick={() => setSelected(video)}
                    className="relative w-full aspect-video overflow-hidden bg-slate-900"
                  >
                    <YouTubeThumb
                      videoId={video.videoId}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/95 flex items-center justify-center group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-200 shadow-lg">
                        <Play size={24} className="text-ops-blue group-hover:text-white ml-1" fill="currentColor" />
                      </div>
                    </div>
                    {video.duration && (
                      <div className="absolute bottom-3 right-3 px-2 py-1 rounded-md bg-slate-950/80 text-white text-xs font-mono tabular-nums font-medium flex items-center gap-1">
                        <Clock size={11} /> {video.duration}
                      </div>
                    )}
                  </button>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA] mb-2">
                      {video.category}
                    </p>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2 leading-snug">{video.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 line-clamp-2 flex-1">{video.description}</p>
                    <button
                      onClick={() => setSelected(video)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] hover:gap-2.5 transition-all"
                    >
                      Watch Video <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EABC System Modules — Obsidian Band */}
      <section className="section-obsidian py-16 lg:py-24">
        <div className="container-max section-padding relative z-10">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA] mb-3">
                EABC System Modules
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Explore the EABC Manufacturing Management System, module by module
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Each module of the EABC system addresses a specific manufacturing operations need. Watch the demonstrations to see how they work together.
              </p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {eabcModules.map((mod, i) => (
              <Reveal key={mod.id} delay={(i % 4) * 60}>
                <div className="group ops-card-dark overflow-hidden hover:border-[#60A5FA]/50 transition-all duration-200 h-full flex flex-col">
                  <button
                    onClick={() => setSelected(mod)}
                    className="relative w-full aspect-video overflow-hidden bg-slate-900"
                  >
                    <YouTubeThumb
                      videoId={mod.videoId}
                      alt={mod.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center group-hover:bg-ops-blue group-hover:scale-110 transition-all duration-200 shadow-lg">
                        <Play size={20} className="text-ops-blue group-hover:text-white ml-0.5" fill="currentColor" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3 w-7 h-7 rounded-lg bg-ops-blue text-white text-xs font-mono font-bold flex items-center justify-center shadow-lg">
                      {mod.order}
                    </div>
                  </button>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="text-sm font-semibold text-white mb-1.5 leading-snug">{mod.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 mb-3 flex-1">{mod.description}</p>
                    <button
                      onClick={() => setSelected(mod)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#60A5FA] hover:gap-2 transition-all"
                    >
                      Watch <ArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1558C0] via-ops-blue to-[#0D3C8A]" />
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className="container-max section-padding relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Want a personalized demo?</h2>
            <p className="text-blue-100 mb-8">See our solutions in action, tailored to your specific manufacturing challenges.</p>
            <Link to="/book-a-demo" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-ops-blue font-semibold text-sm hover:bg-slate-100 transition-all duration-200 hover:-translate-y-0.5 shadow-lg">
              Book a Demo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {selected && <VideoModal video={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
