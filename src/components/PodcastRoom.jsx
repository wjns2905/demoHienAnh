import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  Share2,
  Mic,
  User,
  Clock,
  Calendar,
  ArrowRight,
  X,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
  CheckCircle2,
  FileText,
  Sparkles,
} from 'lucide-react';
import { podcastEpisodes } from '../data/projectData';

export default function PodcastRoom({
  selectedEp,
  isPlaying,
  currentTime,
  duration,
  playbackRate,
  isMuted,
  onSelectEpisode,
  onTogglePlay,
  onSeek,
  onChangeRate,
  onToggleMute,
  formatTime,
  detailEpisode,
  setDetailEpisode,
}) {
  const [showAllModal, setShowAllModal] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState('overview');
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setDetailEpisode(null);
        setShowAllModal(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [setDetailEpisode]);

  const featuredEp = podcastEpisodes[0];
  const secondaryEps = podcastEpisodes.slice(1); // Ep 02, 03, 04

  const handleShare = (ep, e) => {
    if (e) e.stopPropagation();
    const shareUrl = `${window.location.origin}${window.location.pathname}#podcast`;
    navigator.clipboard?.writeText(`${ep.title} - ULIS Connect U-Podcast (${shareUrl})`);
    setToastMsg(`Đã sao chép liên kết tập ${ep.episodeNumber}: "${ep.title}"`);
    setTimeout(() => setToastMsg(''), 3500);
  };

  return (
    <section
      id="podcast"
      className="py-20 sm:py-24 bg-[#16251D] text-[#F4EFE6] relative overflow-hidden"
    >
      {/* Subtle warm radial lamp glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C46036]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#2D4739]/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Share Toast */}
      {toastMsg && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 bg-[#FAF7F1] text-[#1F2421] border border-[#C46036]/40 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#C46036] shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header matching Template Band 3 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#E58A5E] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
              <span>THE PODCAST ROOM</span>
            </div>
            <h2 className="font-modern font-bold tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[40px] text-[#FBF7EE] leading-tight">
              Real stories. Real feelings. Real connections.
            </h2>
            <p className="text-xs sm:text-sm text-[#C5BEAF]">
              Những câu chuyện gần gũi, những tâm tư chưa từng được kể. Bấm vào từng tập để nghe thử & khám phá kịch bản chi tiết.
            </p>
          </div>

          <button
            onClick={() => setShowAllModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#F4EFE6] bg-white/10 hover:bg-[#C46036] border border-white/15 transition-all shrink-0 self-start sm:self-auto"
          >
            <span>Xem tất cả (04 tập)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Main Bento Grid: Featured Episode 01 (Left 6 Cols) + Ep 02/03/04 (Right 6 Cols) */}
        <div className="grid lg:grid-cols-12 gap-5 mb-5">
          {/* Featured Episode 01 Large Card */}
          <div
            onClick={() => setDetailEpisode(featuredEp)}
            className="lg:col-span-6 group cursor-pointer bg-[#213329] border border-[#2E4337] hover:border-[#C46036]/70 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-studio-glow"
          >
            <div className="relative h-56 sm:h-64 overflow-hidden">
              <img
                src={featuredEp.coverImg}
                alt={featuredEp.title}
                className={`w-full h-full object-cover ${featuredEp.imgPos || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(18, 27, 22, 0.15) 0%, rgba(18, 27, 22, 0.45) 55%, rgba(33, 51, 41, 0.98) 100%)',
                }}
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E14B32] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  {featuredEp.badge}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-[#E5DEC9] text-[10px] font-mono border border-white/10">
                  FEATURED EPISODE
                </span>
              </div>
              <div className="absolute top-4 right-4">
                <button
                  onClick={(e) => handleShare(featuredEp, e)}
                  className="p-2 rounded-full bg-black/45 hover:bg-[#C46036] text-white border border-white/15 transition-colors"
                  title="Chia sẻ tập Podcast"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-7 -mt-6 relative z-10 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[#E58A5E]">
                  <span>{featuredEp.theme}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#C5BEAF]">
                    <Clock className="w-3 h-3" /> {featuredEp.duration}
                  </span>
                </div>

                <h3 className="font-modern font-semibold text-2xl sm:text-[26px] text-[#FBF7EE] leading-snug group-hover:text-[#E8C59E] transition-colors">
                  {featuredEp.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#D2C8B8] leading-relaxed">
                  {featuredEp.description}
                </p>

                <p className="text-[11px] text-[#C5BEAF] flex items-center gap-1.5 pt-1">
                  <Mic className="w-3.5 h-3.5 text-[#E58A5E] shrink-0" />
                  <span>Khách mời: {featuredEp.guest}</span>
                </p>
              </div>

              {/* Action Bar with Inline Waveform */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (selectedEp.id === featuredEp.id) {
                        onTogglePlay();
                      } else {
                        onSelectEpisode(featuredEp, true);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-[#FAF7F1] text-[#121B16] hover:bg-[#C46036] hover:text-white transition-all shadow-md"
                  >
                    {selectedEp.id === featuredEp.id && isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" />
                        <span>Đang phát</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Nghe ngay</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setDetailEpisode(featuredEp);
                    }}
                    className="px-4 py-2.5 rounded-full text-xs font-medium text-[#E5DEC9] hover:text-white bg-white/5 hover:bg-white/15 border border-white/15 transition-colors"
                  >
                    Chi tiết & Kịch bản
                  </button>
                </div>

                {/* Live Soundwave */}
                <div className="flex items-end gap-0.5 h-5 opacity-75">
                  {[35, 70, 45, 95, 60, 40, 85, 50, 75, 42, 88, 55].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                      className={`w-1 rounded-full bg-[#E58A5E] ${
                        selectedEp.id === featuredEp.id && isPlaying ? 'sound-bar' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Cols: 3 Vertical Portrait Cards for Ep 02, 03, 04 (matching template!) */}
          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
            {secondaryEps.map((ep) => {
              const isCurrent = selectedEp.id === ep.id;
              return (
                <div
                  key={ep.id}
                  onClick={() => setDetailEpisode(ep)}
                  className={`group cursor-pointer rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between bg-[#213329] ${
                    isCurrent
                      ? 'border-[#E58A5E] ring-1 ring-[#E58A5E]/40 shadow-studio-glow'
                      : 'border-[#2E4337] hover:border-[#C46036]/70 hover:-translate-y-1'
                  }`}
                >
                  <div className="relative h-48 sm:h-52 overflow-hidden">
                    <img
                      src={ep.coverImg}
                      alt={ep.title}
                      className={`w-full h-full object-cover ${ep.imgPos || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(18,27,22,0.1) 0%, rgba(18,27,22,0.45) 55%, rgba(33,51,41,0.98) 100%)',
                      }}
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E14B32]/90 text-white text-[9px] font-mono font-bold tracking-wider uppercase">
                      <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                      {ep.badge}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isCurrent) {
                          onTogglePlay();
                        } else {
                          onSelectEpisode(ep, true);
                        }
                      }}
                      className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#FAF7F1] text-[#121B16] hover:bg-[#C46036] hover:text-white flex items-center justify-center shadow-lg transition-all group-hover:scale-105"
                      title={`Phát Tập ${ep.episodeNumber}`}
                    >
                      {isCurrent && isPlaying ? (
                        <Pause className="w-4 h-4 fill-current" />
                      ) : (
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-[#E58A5E] uppercase tracking-wider block">
                        {ep.theme}
                      </span>
                      <h3 className="font-modern font-semibold text-base text-[#FBF7EE] leading-snug group-hover:text-[#E8C59E] transition-colors line-clamp-3">
                        {ep.title}
                      </h3>
                      <p className="text-[11px] text-[#C5BEAF] line-clamp-3 leading-relaxed">
                        {ep.shortDesc}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-[#C5BEAF]">
                      <span>{ep.duration}</span>
                      <span className="text-[#E58A5E] group-hover:underline">Nghe & Xem →</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Wide Banner: FINAL EPISODE / SERIES OVERVIEW (matching template!) */}
        <div
          onClick={() => setDetailEpisode(podcastEpisodes[3])}
          className="group cursor-pointer relative rounded-2xl overflow-hidden border border-[#2E4337] hover:border-[#C46036]/60 bg-[#213329] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#C46036] text-white flex items-center justify-center shrink-0 shadow-terracotta group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#E58A5E] block">
                SERIES SPECIAL • 04 SỐ PHÁT SÓNG CHÍNH THỨC
              </span>
              <h4 className="font-modern font-semibold text-base sm:text-lg text-[#FBF7EE]">
                ULIS Connect: Một hành trình được lắng nghe & kết nối cùng chuyên gia UPC
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectEpisode(selectedEp, true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-[#C46036] text-[#F4EFE6] border border-white/15 transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Phát tập đang chọn</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* EPISODE DETAIL & STREAMING MODAL (Required by Ý kiến.docx Section 4)       */}
      {/* ========================================================================= */}
      {detailEpisode && (
        <div
          onClick={() => setDetailEpisode(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F1] text-[#1F2421] border border-[#DCD1BE] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            {/* Modal Cover Top */}
            <div className="relative h-52 sm:h-64 overflow-hidden">
              <img
                src={detailEpisode.coverImg}
                alt={detailEpisode.title}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(18,27,22,0.2) 0%, rgba(18,27,22,0.88) 100%)',
                }}
              />

              <button
                onClick={() => setDetailEpisode(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white border border-white/20 transition-colors"
                aria-label="Đóng cửa sổ"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-[#FAF7F1] space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#C46036] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                    {detailEpisode.badge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-mono">
                    {detailEpisode.theme}
                  </span>
                </div>
                <h3 className="font-modern font-semibold text-2xl sm:text-3xl leading-snug">
                  {detailEpisode.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Metadata: Host, Guest, Date, Duration + Share */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5DEC9]">
                <div className="space-y-1.5 text-xs text-[#4A4640]">
                  <p className="flex items-center gap-2">
                    <Mic className="w-3.5 h-3.5 text-[#C46036]" />
                    <span>
                      <strong>Host:</strong> {detailEpisode.host}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-[#18271F]" />
                    <span>
                      <strong>Khách mời:</strong> {detailEpisode.guest}
                    </span>
                  </p>
                  <p className="flex items-center gap-4 text-[11px] font-mono text-[#6B655D]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {detailEpisode.releaseDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {detailEpisode.duration}
                    </span>
                  </p>
                </div>

                <button
                  onClick={(e) => handleShare(detailEpisode, e)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#EAE2D4] hover:bg-[#18271F] hover:text-white text-[#1F2421] transition-colors shrink-0 self-start"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Chia sẻ tập podcast</span>
                </button>
              </div>

              {/* Integrated Audio Player inside Modal */}
              <div className="bg-[#18271F] text-[#F4EFE6] rounded-2xl p-5 space-y-4 shadow-editorial">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#E58A5E] uppercase tracking-wider font-semibold">
                    {selectedEp.id === detailEpisode.id && isPlaying
                      ? '● Đang phát trực tiếp'
                      : 'Trình phát Audio Podcast'}
                  </span>
                  <span className="text-[#C5BEAF]">
                    {selectedEp.id === detailEpisode.id
                      ? `${formatTime(currentTime)} / ${detailEpisode.duration}`
                      : `00:00 / ${detailEpisode.duration}`}
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max={selectedEp.id === detailEpisode.id ? duration : 1800}
                  value={selectedEp.id === detailEpisode.id ? currentTime : 0}
                  onChange={(e) => {
                    if (selectedEp.id !== detailEpisode.id) {
                      onSelectEpisode(detailEpisode, false);
                    }
                    onSeek(e);
                  }}
                  className="w-full h-1.5 bg-white/20 rounded-full appearance-none cursor-pointer accent-[#C46036]"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 bg-white/10 p-1 rounded-full">
                    {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => onChangeRate(rate)}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono transition-colors ${
                          playbackRate === rate
                            ? 'bg-[#C46036] text-white font-bold'
                            : 'text-[#C5BEAF] hover:text-white'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        onSeek({ target: { value: Math.max(0, currentTime - 15) } })
                      }
                      className="p-2 text-[#D2C8B8] hover:text-white"
                      title="Tua lại 15 giây"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (selectedEp.id === detailEpisode.id) {
                          onTogglePlay();
                        } else {
                          onSelectEpisode(detailEpisode, true);
                        }
                      }}
                      className="w-12 h-12 rounded-full bg-[#C46036] hover:bg-[#A84D28] text-white flex items-center justify-center shadow-terracotta transition-transform active:scale-95"
                    >
                      {selectedEp.id === detailEpisode.id && isPlaying ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>

                    <button
                      onClick={() =>
                        onSeek({ target: { value: Math.min(duration, currentTime + 15) } })
                      }
                      className="p-2 text-[#D2C8B8] hover:text-white"
                      title="Tua tới 15 giây"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={onToggleMute}
                    className="inline-flex items-center gap-1.5 text-xs text-[#D2C8B8] hover:text-white"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span className="hidden sm:inline font-mono text-[11px]">
                      {isMuted ? 'Tắt tiếng' : 'Âm thanh'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Tabs: Overview vs Full Transcript */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-[#E5DEC9] pb-3">
                  <button
                    onClick={() => setActiveModalTab('overview')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      activeModalTab === 'overview'
                        ? 'bg-[#18271F] text-[#F4EFE6]'
                        : 'bg-[#EAE2D4] text-[#4A4640] hover:text-[#1F2421]'
                    }`}
                  >
                    Nội dung & Điểm nhấn
                  </button>
                  <button
                    onClick={() => setActiveModalTab('transcript')}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                      activeModalTab === 'transcript'
                        ? 'bg-[#18271F] text-[#F4EFE6]'
                        : 'bg-[#EAE2D4] text-[#4A4640] hover:text-[#1F2421]'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Kịch bản chi tiết</span>
                  </button>
                </div>

                {activeModalTab === 'overview' ? (
                  <div className="space-y-4">
                    <p className="text-sm text-[#3E3A35] leading-relaxed">
                      {detailEpisode.description}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {detailEpisode.highlights.map((hl, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 bg-[#EAE2D4]/70 border border-[#DDD2C0] rounded-xl p-3"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#C46036] text-white text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-xs text-[#2B3730] leading-snug">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#EAE2D4]/60 border border-[#DDD2C0] rounded-2xl p-5 font-mono text-xs text-[#2B3730] whitespace-pre-line leading-relaxed max-h-60 overflow-y-auto">
                    {detailEpisode.fullTranscript}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* All 4 Episodes Quick Directory Modal */}
      {showAllModal && (
        <div
          onClick={() => setShowAllModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F1] text-[#1F2421] border border-[#DCD1BE] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#DDD2C0] pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C46036] font-bold">
                  ULIS CONNECT ARCHIVE
                </span>
                <h3 className="font-modern font-semibold text-2xl text-[#1F2421]">
                  Danh sách 04 Số Podcast Chính Thức
                </h3>
              </div>
              <button
                onClick={() => setShowAllModal(false)}
                className="p-2 rounded-full hover:bg-[#EAE2D4] text-[#5C5852]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {podcastEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => {
                    setShowAllModal(false);
                    setDetailEpisode(ep);
                  }}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-[#DDD2C0] hover:border-[#C46036] cursor-pointer transition-all"
                >
                  <img
                    src={ep.coverImg}
                    alt={ep.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-[#C46036] font-bold uppercase">
                      {ep.badge} • {ep.duration}
                    </span>
                    <h4 className="font-modern font-semibold text-sm sm:text-base text-[#1F2421] truncate">
                      {ep.title}
                    </h4>
                    <p className="text-xs text-[#5C5852] truncate">{ep.guest}</p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEpisode(ep, true);
                      setShowAllModal(false);
                    }}
                    className="w-10 h-10 rounded-full bg-[#18271F] hover:bg-[#C46036] text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
