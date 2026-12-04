import React from 'react';
import { Play, Pause, Mail, Volume2, VolumeX, ArrowDown } from 'lucide-react';

export default function Hero({
  onOpenVoiceModal,
  selectedEp,
  isPlaying,
  currentTime,
  duration,
  isMuted,
  onTogglePlay,
  onSeek,
  onToggleMute,
  formatTime,
}) {
  const waveHeights = [26, 48, 72, 38, 86, 56, 42, 92, 65, 34, 78, 52, 88, 44, 62, 30, 74, 50, 82, 40];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#121B16] text-[#F4EFE6] min-h-[calc(100dvh-4.25rem)] flex flex-col justify-between"
    >
      {/* Full-bleed Studio Photography Backdrop with Warm Editorial Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="./assets/ulis_hero.jpg"
          alt="Sinh viên Trường Đại học Ngoại ngữ - ĐHQGHN chia sẻ tại ULIS"
          className="w-full h-full object-cover object-[70%_25%] opacity-90"
        />
        {/* Left-to-right dark forest vignette so left text pops cleanly while the ULIS speaker stands on the right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(16, 25, 20, 0.96) 0%, rgba(16, 25, 20, 0.84) 40%, rgba(16, 25, 20, 0.25) 72%, rgba(16, 25, 20, 0.4) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 25, 20, 0.35) 0%, rgba(16, 25, 20, 0) 35%, rgba(16, 25, 20, 0.86) 100%)',
          }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 lg:pt-16 flex-1 flex items-center">
        <div className="grid lg:grid-cols-12 gap-8 items-center w-full">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Creative Flashing ON AIR Badge + Live Soundwave */}
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-black/45 border border-white/15 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-widest uppercase text-[#FF7A59]">
                <span className="w-2 h-2 rounded-full bg-[#E14B32] animate-onair" />
                ON AIR
              </span>
              <span className="text-white/25">|</span>
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#D9D0BE]">
                A PODCAST SPACE FOR ULIS STUDENTS
              </span>
              {/* Animated Mini Soundwave */}
              <div className="hidden sm:flex items-end gap-0.5 h-3.5 ml-1">
                {[0.1, 0.3, 0.5, 0.2, 0.6].map((delay, idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: `${delay}s` }}
                    className={`w-0.5 bg-[#E58A5E] rounded-full h-full ${
                      isPlaying ? 'sound-bar' : 'sound-bar-paused'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Display Typography */}
            <div className="space-y-1.5">
              <p className="font-heading font-bold text-lg sm:text-xl md:text-2xl tracking-wider uppercase text-[#F4EFE6]">
                ULIS CONNECT.
              </p>
              <h1 className="font-serif italic font-semibold text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.06] text-[#FBF7EE] tracking-tight">
                Your Voice,
                <br />
                Our Connection.
              </h1>
            </div>

            {/* Slogan & Short Intro */}
            <div className="space-y-2.5 max-w-xl">
              <p className="font-heading text-base sm:text-lg font-semibold text-[#E8C59E]">
                Mỗi tiếng nói, một kết nối.
              </p>
              <p className="text-xs sm:text-sm md:text-[15px] text-[#DED5C4] leading-relaxed font-light">
                Có những điều bạn muốn nói nhưng chưa biết bắt đầu từ đâu. Có những câu chuyện bạn muốn kể nhưng chưa tìm được người lắng nghe. U-Podcast ở đây để cùng bạn chia sẻ.
              </p>
            </div>

            {/* Dual CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#podcast"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta active:scale-95"
              >
                <span>Khám phá Podcast</span>
                <Play className="w-3.5 h-3.5 fill-current" />
              </a>

              <button
                onClick={onOpenVoiceModal}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-[#F4EFE6] bg-white/10 hover:bg-white/15 border border-white/25 backdrop-blur-md transition-all active:scale-95"
              >
                <span>Gửi tâm sự</span>
                <Mail className="w-4 h-4 text-[#E58A5E]" />
              </button>
            </div>

            {/* Scroll Cue + Waveform Silhouette */}
            <div className="pt-4 flex items-center gap-6">
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5BEAF] hover:text-[#FAF7F1] transition-colors"
              >
                <span>SCROLL TO EXPLORE</span>
                <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#C46036]" />
              </a>

              {/* Decorative Ambient Waveform matching bottom-left of template */}
              <div className="hidden md:flex items-end gap-1 h-7 opacity-40">
                {waveHeights.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${h}%`,
                      animationDelay: `${(i % 6) * 0.15}s`,
                    }}
                    className={`w-[2px] rounded-full bg-[#E8C59E] ${
                      isPlaying ? 'sound-bar' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column kept open so studio mic, ON AIR neon sign & headphones breathe naturally */}
          <div className="hidden lg:block lg:col-span-5" />
        </div>
      </div>

      {/* Bottom Docked Audio Preview Bar inside Hero (matching template layout) */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        <div className="bg-[#18221D]/90 backdrop-blur-xl border border-white/15 rounded-2xl p-3 sm:px-5 sm:py-3.5 shadow-studio-glow flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          {/* Track Thumb & Title */}
          <div className="flex items-center gap-3 min-w-0 sm:w-2/5">
            <img
              src={selectedEp.coverImg}
              alt={selectedEp.title}
              className="w-11 h-11 rounded-xl object-cover border border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#E58A5E] font-semibold">
                  {isPlaying ? 'Now Playing' : 'Ready to Listen'}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E14B32] animate-pulse" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#FAF7F1] truncate">
                Số {selectedEp.episodeNumber}: {selectedEp.title}
              </p>
            </div>
          </div>

          {/* Play Button & Interactive Scrubber */}
          <div className="flex items-center gap-3.5 flex-1">
            <button
              onClick={onTogglePlay}
              className="w-10 h-10 rounded-full bg-[#FAF7F1] text-[#121B16] hover:bg-[#E58A5E] hover:text-white flex items-center justify-center transition-all shrink-0 shadow-md active:scale-95"
              aria-label={isPlaying ? 'Tạm dừng' : 'Phát podcast'}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <div className="flex-1 flex items-center gap-3">
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                onChange={onSeek}
                className="w-full h-1.5 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#E58A5E]"
                aria-label="Thanh thời lượng podcast"
              />
              <span className="text-[11px] font-mono text-[#D2C8B8] whitespace-nowrap shrink-0">
                {formatTime(currentTime)} / {selectedEp.duration}
              </span>
            </div>

            <button
              onClick={onToggleMute}
              className="p-2 text-[#D2C8B8] hover:text-white transition-colors shrink-0"
              aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
