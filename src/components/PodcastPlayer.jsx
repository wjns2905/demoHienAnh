import React, { useState, useEffect, useRef } from 'react';
import { podcastEpisodes } from '../data/projectData';
import { 
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, 
  Share2, Heart, Download, BookOpen, User, 
  Clock, CheckCircle2, ListMusic, MessageSquare,
  Sparkles, BarChart3, HeartHandshake, Briefcase,
  ShieldCheck, MessageCircle, ArrowRight, Quote, Mic
} from 'lucide-react';

export default function PodcastPlayer() {
  const [selectedEp, setSelectedEp] = useState(podcastEpisodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1725);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [volume, setVolume] = useState(85);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [likedEpisodes, setLikedEpisodes] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  const timerRef = useRef(null);
  const isSpeakingRef = useRef(false);

  // VOXEN Genre Categories
  const genres = [
    { id: 1, name: "HÒA NHẬP & TÂN SINH VIÊN", episodes: "01 chuyên đề", icon: Sparkles, epId: 1 },
    { id: 2, name: "ÁP LỰC ĐỒNG TRANG LỨA (PEER PRESSURE)", episodes: "01 chuyên đề", icon: BarChart3, epId: 2 },
    { id: 3, name: "TÌNH BẠN & KẾT NỐI TÂM HỒN", episodes: "01 chuyên đề", icon: HeartHandshake, epId: 3 },
    { id: 4, name: "ĐỊNH HƯỚNG NGHỀ NGHIỆP & THỜI AI", episodes: "01 chuyên đề", icon: Briefcase, epId: 4 },
    { id: 5, name: "SỨC KHỎE TINH THẦN & SAFE SPACE", episodes: "01 chuyên đề", icon: ShieldCheck, epId: 2 },
    { id: 6, name: "GIAO TIẾP & BẤT BẠO ĐỘNG", episodes: "01 chuyên đề", icon: MessageCircle, epId: 3 }
  ];

  useEffect(() => {
    const parts = selectedEp.duration.split(':').map(Number);
    const totalSec = parts[0] * 60 + parts[1];
    setDuration(totalSec);
    setCurrentTime(0);
    setIsPlaying(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      isSpeakingRef.current = false;
    }
  }, [selectedEp]);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      clearInterval(timerRef.current);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
    } else {
      setIsPlaying(true);
      
      if ('speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          window.speechSynthesis.cancel();
          const textToSpeak = `Chào mừng bạn đến với số Podcast: ${selectedEp.title}. ${selectedEp.transcriptPreview} Thấu hiểu và kết nối cùng ULIS Connect.`;
          const utterance = new SpeechSynthesisUtterance(textToSpeak);
          utterance.lang = 'vi-VN';
          utterance.rate = playbackRate;
          utterance.volume = isMuted ? 0 : volume / 100;
          utterance.onend = () => {
            isSpeakingRef.current = false;
          };
          window.speechSynthesis.speak(utterance);
          isSpeakingRef.current = true;
        }
      }

      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            clearInterval(timerRef.current);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackRate);
    }
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
  };

  const changeRate = (rate) => {
    setPlaybackRate(rate);
    if (isPlaying) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => (prev >= duration ? 0 : prev + 1));
      }, 1000 / rate);
      if ('speechSynthesis' in window && isSpeakingRef.current) {
        window.speechSynthesis.cancel();
        const textToSpeak = `Tiếp tục lắng nghe số Podcast: ${selectedEp.title}`;
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'vi-VN';
        utterance.rate = rate;
        utterance.volume = isMuted ? 0 : volume / 100;
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const toggleLike = (epId) => {
    setLikedEpisodes(prev => ({
      ...prev,
      [epId]: !prev[epId]
    }));
  };

  const handleShare = (epTitle) => {
    navigator.clipboard?.writeText(window.location.href);
    setToastMessage(`Đã sao chép liên kết chia sẻ tập: "${epTitle}"!`);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <section id="episodes" className="py-24 bg-[#0E0F12] relative overflow-hidden border-t border-white/5">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#18191E] border border-pink-500/40 text-white text-xs font-medium px-4 py-3 rounded-2xl shadow-voxen flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-pink-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* VOXEN Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-pink-400 uppercase tracking-widest mb-2">
              <span className="w-2 h-2 rounded-full bg-pink-500" />
              OFFICIAL U-PODCAST SERIES
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
              TRENDING EPISODES
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <span className="text-pink-400">ılı</span> 4 Chuyên đề phát hành chính thức
          </div>
        </div>

        {/* VOXEN Trending Episodes Horizontal Cards */}
        <div className="space-y-4 mb-20">
          {podcastEpisodes.map((ep) => {
            const isCurrent = selectedEp.id === ep.id;
            return (
              <div
                key={ep.id}
                onClick={() => setSelectedEp(ep)}
                className={`group relative rounded-2xl border p-4 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                  isCurrent 
                    ? 'bg-[#18191F] border-pink-500/50 shadow-voxen-hover' 
                    : 'bg-[#131417] border-white/10 hover:border-white/20 hover:bg-[#16171B]'
                }`}
              >
                {/* Left: Number + Thumbnail + Metadata */}
                <div className="flex items-center gap-5 sm:gap-7 flex-1">
                  
                  {/* Large Episode Number (VOXEN signature) */}
                  <span className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                    isCurrent ? 'text-pink-400' : 'text-slate-600 group-hover:text-slate-400'
                  }`}>
                    {ep.episodeNumber}
                  </span>

                  {/* Thumbnail */}
                  <div className="relative w-24 h-16 sm:w-36 sm:h-20 rounded-xl overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                    <img 
                      src={ep.coverImg} 
                      alt={ep.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                      <span className="text-[9px] font-mono font-medium text-pink-300 bg-black/60 px-1.5 py-0.5 rounded">
                        {ep.releaseDate}
                      </span>
                    </div>
                  </div>

                  {/* Middle Info */}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/5 text-pink-300 border border-white/10">
                        {ep.theme}
                      </span>
                      <span className="text-xs font-mono text-pink-400 flex items-center gap-1">
                        <span>ılı</span> {ep.duration}
                      </span>
                    </div>

                    <h3 className="font-heading text-sm sm:text-base lg:text-lg font-bold text-white uppercase tracking-tight group-hover:text-pink-200 transition-colors truncate">
                      {ep.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Mic className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span className="truncate">{ep.guest}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Circular Play Button & Like */}
                <div className="flex items-center justify-end gap-3 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(ep.id);
                    }}
                    className="p-2.5 rounded-full text-slate-400 hover:text-pink-400 hover:bg-white/5 transition-colors"
                    title="Yêu thích tập này"
                  >
                    <Heart className={`w-4 h-4 ${likedEpisodes[ep.id] ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(ep.title);
                    }}
                    className="p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                    title="Chia sẻ tập"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isCurrent) {
                        togglePlay();
                      } else {
                        setSelectedEp(ep);
                        setTimeout(togglePlay, 100);
                      }
                    }}
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all shadow-md ${
                      isCurrent && isPlaying
                        ? 'bg-pink-500 text-white shadow-pink-glow scale-105'
                        : 'bg-white/10 text-white hover:bg-white hover:text-slate-950 group-hover:scale-105'
                    }`}
                  >
                    {isCurrent && isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Integrated VOXEN Docked Interactive Audio Player Card */}
        <div className="voxen-card p-6 sm:p-8 mb-24 border border-white/15 bg-gradient-to-b from-[#181920] to-[#121316] shadow-voxen">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 p-2 border border-white/15 shrink-0 flex items-center justify-center">
                <img 
                  src={selectedEp.coverImg} 
                  alt={selectedEp.title} 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-semibold">
                  ĐANG PHÁT • TẬP {selectedEp.episodeNumber}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white uppercase tracking-tight">
                  {selectedEp.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
                  <User className="w-3 h-3 text-pink-400" />
                  <span>Khách mời: {selectedEp.guest}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-pink-300 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full bg-pink-400 ${isPlaying ? 'animate-ping' : ''}`} />
                {isPlaying ? 'AUDIO STEAMING' : 'READY TO PLAY'}
              </span>
            </div>
          </div>

          {/* Scrubber Bar */}
          <div className="pt-6 pb-4">
            <div className="relative">
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500 focus:outline-none"
              />
            </div>
            <div className="flex justify-between text-xs font-mono text-slate-400 mt-2">
              <span>{formatTime(currentTime)}</span>
              <span className="text-pink-400 font-medium">{selectedEp.theme}</span>
              <span>-{formatTime(duration - currentTime)}</span>
            </div>
          </div>

          {/* Player Controls (VOXEN Style) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            
            {/* Speed Buttons */}
            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-full border border-white/10">
              {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => changeRate(rate)}
                  className={`px-2.5 py-1 text-xs font-mono font-medium rounded-full transition-all ${
                    playbackRate === rate
                      ? 'bg-pink-500 text-white font-bold shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Main Center Controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentTime((prev) => Math.max(0, prev - 15))}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                title="Tua lại 15s"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-white text-slate-950 flex items-center justify-center shadow-pink-glow hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>

              <button
                onClick={() => setCurrentTime((prev) => Math.min(duration, prev + 15))}
                className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
                title="Tua tới 15s"
              >
                <RotateCw className="w-5 h-5" />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setIsMuted(false);
                }}
                className="w-20 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>

          </div>

          {/* Tabs for Details & Transcript */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-white/15 text-white border border-white/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Điểm nhấn & Nội dung
              </button>
              <button
                onClick={() => setActiveTab('transcript')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'transcript'
                    ? 'bg-white/15 text-white border border-white/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Kịch bản chi tiết (Full Transcript)
              </button>
            </div>

            {activeTab === 'overview' ? (
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {selectedEp.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                  {selectedEp.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/5">
                      <span className="w-5 h-5 rounded-full bg-pink-500/15 text-pink-300 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-xs text-slate-300">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-[#0B0C0E] p-4 sm:p-5 rounded-xl border border-white/10 font-mono text-xs text-slate-300 whitespace-pre-line max-h-60 overflow-y-auto leading-relaxed">
                {selectedEp.fullTranscript}
              </div>
            )}
          </div>

        </div>

        {/* ========================================================================= */}
        {/* VOXEN SIGNATURE: "EXPLORE PODCASTS BY GENRES" (Category Grid)             */}
        {/* ========================================================================= */}
        <div id="genres" className="pt-10 mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-medium text-pink-400 uppercase tracking-widest block mb-2">
              ✦ CATEGORY
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
              EXPLORE PODCASTS BY GENRES
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-3 font-sans">
              Khám phá các chuyên đề podcast theo từng nhóm chủ đề tâm lý, học tập và kỹ năng dành riêng cho sinh viên Ngoại ngữ.
            </p>
          </div>

          {/* Featured Category Card (VOXEN style with dual host image mockup) */}
          <div className="relative rounded-3xl bg-gradient-to-r from-[#1E1F28] via-[#1A1622] to-[#290E1F] p-8 sm:p-10 mb-8 border border-white/15 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-voxen">
            <div className="space-y-4 max-w-xl z-10">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/10 text-pink-300 border border-white/15 uppercase tracking-wider">
                FEATURED CATEGORY
              </span>
              <h3 className="font-heading text-2xl sm:text-4xl font-bold text-white uppercase tracking-tight">
                TÂN SINH VIÊN & HÒA NHẬP ĐẠI HỌC
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Khám phá những cuộc trò chuyện chân thực nhất về cú sốc chuyển giao, nỗi sợ cô đơn và bí quyết hòa nhập môi trường đại học cùng khách mời chuyên gia và cựu sinh viên tiêu biểu.
              </p>
              <button
                onClick={() => setSelectedEp(podcastEpisodes[0])}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-white hover:bg-pink-100 transition-colors shadow-sm"
              >
                <span>Nghe tập 01 ngay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Overlapping host avatars visual */}
            <div className="relative z-10 flex items-center -space-x-4 shrink-0">
              <div className="w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#1E1F28] shadow-2xl bg-slate-800">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
                  alt="Host" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-pink-500/50 shadow-pink-glow bg-slate-800">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" 
                  alt="Guest" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 6 Category Grid Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {genres.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.id}
                  onClick={() => {
                    const ep = podcastEpisodes.find(e => e.id === g.epId);
                    if (ep) setSelectedEp(ep);
                  }}
                  className="voxen-card p-6 flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-pink-400 group-hover:bg-pink-500/10 group-hover:border-pink-500/40 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-white uppercase tracking-tight group-hover:text-pink-300 transition-colors">
                        {g.name}
                      </h4>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">{g.episodes}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* VOXEN SIGNATURE: "WHERE CONVERSATIONS BEGIN" (Split Highlight Section)   */}
        {/* ========================================================================= */}
        <div className="pt-10 mb-20 border-t border-white/10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono font-medium text-pink-400 uppercase tracking-widest block">
                ABOUT US • ĐỀ ÁN NHÓM 14
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase leading-tight">
                WHERE CONVERSATIONS BEGIN
              </h2>
              <p className="text-sm text-slate-400 font-sans leading-relaxed">
                Đề án được xây dựng dựa trên khảo sát thực chứng từ 140+ sinh viên các khoa Ngoại ngữ, giải quyết trực diện những áp lực thầm kín và nhu cầu được kết nối an toàn.
              </p>

              {/* Stats Highlight (VOXEN style) */}
              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="border-l-2 border-pink-500 pl-4 space-y-1">
                  <p className="text-4xl font-heading font-bold text-white">97.1%</p>
                  <p className="text-xs text-slate-400 leading-snug">Sinh viên sẵn sàng tham gia mô hình podcast tâm lý</p>
                </div>
                <div className="border-l-2 border-white/20 pl-4 space-y-1">
                  <p className="text-4xl font-heading font-bold gradient-pink-white">140+</p>
                  <p className="text-xs text-slate-400 leading-snug">Mẫu khảo sát phân tích áp lực và định hướng tương lai</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-white bg-white/5 hover:bg-white/10 border border-white/15 transition-colors"
                >
                  <span>Tìm hiểu đội ngũ Nhóm 14</span>
                  <ArrowRight className="w-3.5 h-3.5 text-pink-400" />
                </a>
              </div>
            </div>

            {/* Right: Studio Video Preview Mockup with Big Play Button */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-voxen group">
                <img 
                  src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80" 
                  alt="Studio A6" 
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-center justify-center">
                  <a
                    href="#studio"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:scale-110 hover:bg-white hover:text-slate-950 transition-all shadow-2xl"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </a>
                </div>
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-mono text-pink-300">Phòng thu số hóa Tòa A6</span>
                  <span className="font-mono">ULIS VNU • 2026</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
