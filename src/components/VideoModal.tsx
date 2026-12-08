import { X } from 'lucide-react';
import { VideoItem, VideoModule } from '../data/videos';

export default function VideoModal({
  video,
  onClose,
}: {
  video: Pick<VideoItem | VideoModule, 'videoId' | 'title' | 'description'>;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-4xl flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] truncate">
            Opsloom Video Showcase
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors shrink-0"
          >
            Close <X size={16} />
          </button>
        </div>

        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-slate-700/80 shadow-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="pt-1">
          <h3 className="text-base sm:text-lg font-semibold text-white">{video.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">{video.description}</p>
        </div>
      </div>
    </div>
  );
}
