import React from 'react';
import { Play, Pause, Volume2, VolumeX, X, Radio } from 'lucide-react';

export default function MiniPlayerBar({
  visible,
  episode,
  isPlaying,
  currentTime,
  duration,
  isMuted,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onOpenEpisodeModal,
  onClose,
  formatTime,
}) {
  if (!visible || !episode) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-2xl z-40 animate-fadeIn">
      <div className="bg-[#121B16]/95 backdrop-blur-xl border border-[#2E4337] text-[#F4EFE6] rounded-2xl px-4 py-3 shadow-studio-glow flex items-center gap-3 sm:gap-4">
        {/* Thumb + Track Info */}
        <button
          onClick={() => onOpenEpisodeModal(episode)}
          className="flex items-center gap-3 min-w-0 flex-1 text-left group"
          title="Mở chi tiết tập Podcast"
        >
          <img
            src={episode.coverImg}
            alt={episode.title}
            className="w-10 h-10 rounded-lg object-cover border border-white/15 shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <Radio className="w-3 h-3 text-[#E14B32] animate-pulse shrink-0" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#E58A5E] font-semibold">
                ON AIR • TẬP {episode.episodeNumber}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#FAF7F1] truncate group-hover:text-[#E58A5E] transition-colors">
              {episode.title}
            </p>
          </div>
        </button>

        {/* Playback Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-2 w-32">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={onSeek}
              className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#C46036]"
            />
          </div>
          <span className="hidden sm:inline text-[10px] font-mono text-[#C5BEAF]">
            {formatTime(currentTime)} / {episode.duration}
          </span>

          <button
            onClick={onTogglePlay}
            className="w-9 h-9 rounded-full bg-[#C46036] hover:bg-[#A84D28] text-white flex items-center justify-center transition-all shadow-md"
            aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={onToggleMute}
            className="p-1.5 text-[#C5BEAF] hover:text-white transition-colors"
            aria-label={isMuted ? 'Bật tiếng' : 'Tắt tiếng'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            className="p-1.5 text-[#C5BEAF] hover:text-white transition-colors"
            aria-label="Đóng trình phát thu nhỏ"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
