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
    <section id="episodes" className="py-24 bg-gradient-to-b from-[#FFFFFF] via-[#FFF5F8] to-[#FFFFFF] relative overflow-hidden border-t border-rose-100">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-white border border-rose-300 text-slate-800 text-xs font-semibold px-4 py-3 rounded-2xl shadow-elevated flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-rose-500" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-rose-400/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-pink-300/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* VOXEN Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-6 border-b border-rose-200/60 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-rose-600 uppercase tracking-widest mb-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              OFFICIAL U-PODCAST SERIES
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase">
              TRENDING EPISODES
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-2">
            <span className="text-rose-500 font-bold">ılı</span> 4 Chuyên đề phát hành chính thức
          </div>
        </div>

        {/* VOXEN Trending Episodes Horizontal Cards in White-Pink Mode */}
        <div className="space-y-4 mb-20">
          {podcastEpisodes.map((ep) => {
            const isCurrent = selectedEp.id === ep.id;
            return (
              <div
                key={ep.id}
                onClick={() => setSelectedEp(ep)}
                className={`group relative rounded-2xl border p-4 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                  isCurrent 
                    ? 'bg-rose-50/50 border-rose-400 shadow-elevated ring-1 ring-rose-300' 
                    : 'bg-white border-rose-100 hover:border-rose-300 hover:shadow-clean'
                }`}
              >
                {/* Left: Number + Thumbnail + Metadata */}
                <div className="flex items-center gap-5 sm:gap-7 flex-1">
                  
                  {/* Large Episode Number (VOXEN signature) */}
                  <span className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                    isCurrent ? 'text-rose-500' : 'text-slate-300 group-hover:text-rose-400'
                  }`}>
                    {ep.episodeNumber}
                  </span>

                  {/* Thumbnail */}
                  <div className="relative w-24 h-16 sm:w-36 sm:h-20 rounded-xl overflow-hidden bg-rose-50 border border-rose-100 shrink-0">
                    <img 
                      src={ep.coverImg} 
                      alt={ep.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-1.5">
                      <span className="text-[9px] font-mono font-medium text-white bg-black/50 px-1.5 py-0.5 rounded backdrop-blur-xs">
                        {ep.releaseDate}
                      </span>
                    </div>
                  </div>

                  {/* Middle Info */}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80">
                        {ep.theme}
                      </span>
                      <span className="text-xs font-mono text-rose-600 font-semibold flex items-center gap-1">
                        <span>ılı</span> {ep.duration}
                      </span>
                    </div>

                    <h3 className="font-heading text-sm sm:text-base lg:text-lg font-bold text-slate-900 uppercase tracking-tight group-hover:text-rose-600 transition-colors truncate">
                      {ep.title}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Mic className="w-3.5 h-3.5 text-rose-500 shrink-0" />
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
                    className="p-2.5 rounded-full text-rose-900/60 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Yêu thích tập này"
                  >
                    <Heart className={`w-4 h-4 ${likedEpisodes[ep.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(ep.title);
                    }}
                    className="p-2.5 rounded-full text-rose-900/60 hover:text-rose-900 hover:bg-rose-50 transition-colors"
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
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all shadow-minimal ${
                      isCurrent && isPlaying
                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-pink-glow scale-105'
                        : 'bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white group-hover:scale-105'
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

        {/* Integrated VOXEN Docked Audio Player Card in White-Pink Mode */}
        <div className="rounded-3xl p-6 sm:p-8 mb-24 border border-rose-200/80 bg-white shadow-elevated">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-rose-100">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 p-2 border border-rose-200/80 shrink-0 flex items-center justify-center">
                <img 
                  src={selectedEp.coverImg} 
                  alt={selectedEp.title} 
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-rose-600 font-bold">
                  ĐANG PHÁT • TẬP {selectedEp.episodeNumber}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
                  {selectedEp.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-rose-500" />
                  <span>Khách mời: {selectedEp.guest}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-rose-700 bg-rose-50 border border-rose-200/80 px-3 py-1 rounded-full flex items-center gap-1.5 font-semibold">
                <span className={`w-2 h-2 rounded-full bg-rose-500 ${isPlaying ? 'animate-ping' : ''}`} />
                {isPlaying ? 'AUDIO STREAMING' : 'READY TO PLAY'}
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
                className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500 focus:outline-none"
              />
            </div>
            <div className="flex justify-between text-xs font-mono text-slate-500 mt-2">
              <span>{formatTime(currentTime)}</span>
              <span className="text-rose-600 font-semibold">{selectedEp.theme}</span>
              <span>-{formatTime(duration - currentTime)}</span>
            </div>
          </div>

          {/* Player Controls (VOXEN Style) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            
            {/* Speed Buttons */}
            <div className="flex items-center gap-1.5 bg-rose-50/70 p-1 rounded-full border border-rose-100">
              {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => changeRate(rate)}
                  className={`px-2.5 py-1 text-xs font-mono font-medium rounded-full transition-all ${
                    playbackRate === rate
                      ? 'bg-rose-500 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:text-rose-600'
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
                className="p-2 text-rose-900/70 hover:text-rose-950 hover:bg-rose-50 rounded-full transition-colors"
                title="Tua lại 15s"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white flex items-center justify-center shadow-pink-glow hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>

              <button
                onClick={() => setCurrentTime((prev) => Math.min(duration, prev + 15))}
                className="p-2 text-rose-900/70 hover:text-rose-950 hover:bg-rose-50 rounded-full transition-colors"
                title="Tua tới 15s"
              >
                <RotateCw className="w-5 h-5" />
              </button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-500 hover:text-slate-800 transition-colors"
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
                className="w-20 h-1.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
            </div>

          </div>

          {/* Tabs for Details & Transcript */}
          <div className="mt-8 pt-6 border-t border-rose-100">
            <div className="flex items-center gap-2 mb-4">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Điểm nhấn & Nội dung
              </button>
              <button
                onClick={() => setActiveTab('transcript')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeTab === 'transcript'
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Kịch bản chi tiết (Full Transcript)
              </button>
            </div>

            {activeTab === 'overview' ? (
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  {selectedEp.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                  {selectedEp.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 bg-rose-50/50 p-3 rounded-xl border border-rose-100">
                      <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-xs text-slate-700">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-rose-100 font-mono text-xs text-slate-700 whitespace-pre-line max-h-60 overflow-y-auto leading-relaxed">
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
            <span className="text-xs font-mono font-bold text-rose-600 uppercase tracking-widest block mb-2">
              ✦ CATEGORY
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase">
              EXPLORE PODCASTS BY GENRES
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-3 font-sans">
              Khám phá các chuyên đề podcast theo từng nhóm chủ đề tâm lý, học tập và kỹ năng dành riêng cho sinh viên Ngoại ngữ.
            </p>
          </div>

          {/* Featured Category Card (VOXEN style with dual host image mockup) */}
          <div className="relative rounded-3xl bg-gradient-to-r from-rose-100/60 via-pink-50 to-white p-8 sm:p-10 mb-8 border border-rose-200/80 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-clean">
            <div className="space-y-4 max-w-xl z-10">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-white text-rose-700 border border-rose-200 uppercase tracking-wider shadow-xs">
                FEATURED CATEGORY
              </span>
              <h3 className="font-heading text-2xl sm:text-4xl font-bold text-slate-900 uppercase tracking-tight">
                TÂN SINH VIÊN & HÒA NHẬP ĐẠI HỌC
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                Khám phá những cuộc trò chuyện chân thực nhất về cú sốc chuyển giao, nỗi sợ cô đơn và bí quyết hòa nhập môi trường đại học cùng khách mời chuyên gia và cựu sinh viên tiêu biểu.
              </p>
              <button
                onClick={() => setSelectedEp(podcastEpisodes[0])}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:opacity-95 transition-all shadow-sm"
              >
                <span>Nghe tập 01 ngay</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Overlapping host avatars visual */}
            <div className="relative z-10 flex items-center -space-x-4 shrink-0">
              <div className="w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-white shadow-elevated bg-slate-100">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
                  alt="Host" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-rose-400 shadow-pink-glow bg-slate-100">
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
                  className="bg-white border border-rose-100/90 rounded-2xl p-6 flex items-center justify-between group cursor-pointer hover:border-rose-300 hover:shadow-clean transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-bold text-slate-900 uppercase tracking-tight group-hover:text-rose-600 transition-colors">
                        {g.name}
                      </h4>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">{g.episodes}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-1 transition-all" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* VOXEN SIGNATURE: "WHERE CONVERSATIONS BEGIN" (Split Highlight Section)   */}
        {/* ========================================================================= */}
        <div className="pt-10 mb-20 border-t border-rose-200/60">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase tracking-widest block">
                ABOUT US • ĐỀ ÁN NHÓM 14
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase leading-tight">
                WHERE CONVERSATIONS BEGIN
              </h2>
              <p className="text-sm text-slate-600 font-sans leading-relaxed">
                Đề án được xây dựng dựa trên khảo sát thực chứng từ 140+ sinh viên các khoa Ngoại ngữ, giải quyết trực diện những áp lực thầm kín và nhu cầu được kết nối an toàn.
              </p>

              {/* Stats Highlight (VOXEN style) */}
              <div className="grid grid-cols-2 gap-6 pt-2">
                <div className="border-l-2 border-rose-500 pl-4 space-y-1">
                  <p className="text-4xl font-heading font-bold text-slate-900">97.1%</p>
                  <p className="text-xs text-slate-500 leading-snug">Sinh viên ULIS sẵn sàng tham gia mô hình podcast tâm lý</p>
                </div>
                <div className="border-l-2 border-rose-200 pl-4 space-y-1">
                  <p className="text-4xl font-heading font-bold gradient-pink-white">140+</p>
                  <p className="text-xs text-slate-500 leading-snug">Mẫu khảo sát phân tích áp lực và định hướng tương lai</p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold text-rose-950 bg-white hover:bg-rose-50 border border-rose-200/80 transition-colors shadow-minimal"
                >
                  <span>Tìm hiểu đội ngũ Nhóm 14</span>
                  <ArrowRight className="w-3.5 h-3.5 text-rose-500" />
                </a>
              </div>
            </div>

            {/* Right: Studio Video Preview Mockup with Big Play Button */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-rose-200/80 shadow-elevated group">
                <img 
                  src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80" 
                  alt="Studio A6" 
                  className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
                  <a
                    href="#booking"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-md border border-white/50 text-rose-600 flex items-center justify-center hover:scale-110 hover:bg-white transition-all shadow-2xl"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </a>
                </div>
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-white font-medium">
                  <span className="font-mono text-rose-200">Phòng thu số hóa Tòa A6</span>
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
