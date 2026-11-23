import React, { useState, useEffect, useRef } from 'react';
import { podcastEpisodes } from '../data/projectData';
import { 
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, 
  Share2, Heart, Download, BookOpen, User, 
  Clock, CheckCircle2, ListMusic, MessageSquare 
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
          
          const voices = window.speechSynthesis.getVoices();
          const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VN'));
          if (viVoice) utterance.voice = viVoice;

          utterance.onend = () => {
            isSpeakingRef.current = false;
          };
          window.speechSynthesis.speak(utterance);
          isSpeakingRef.current = true;
        }
      }

      timerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            clearInterval(timerRef.current);
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackRate);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            clearInterval(timerRef.current);
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000 / playbackRate);
    }
    return () => clearInterval(timerRef.current);
  }, [playbackRate, isPlaying, duration]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    setCurrentTime(newTime);
  };

  const skipTime = (seconds) => {
    setCurrentTime(prev => Math.max(0, Math.min(duration, prev + seconds)));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleLike = (id) => {
    setLikedEpisodes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="podcast" className="py-24 bg-gradient-to-b from-[#FFF5F8] via-white to-[#FFF0F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <ListMusic className="w-3.5 h-3.5 text-rose-600" />
            <span>Phát thanh chính thức (U-Podcast Series)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kho Tập Podcast ULIS Connect
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            4 tập podcast giải tỏa áp lực học tập, định hướng nghề nghiệp và xây dựng kết nối tâm lý lành mạnh cho sinh viên ULIS.
          </p>
        </div>

        {/* Player Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Playlist Card Selector (Col 4) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-rose-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                DANH SÁCH 4 TẬP PHÁT SÓNG
              </span>
              <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/60">
                Chính thức
              </span>
            </div>

            <div className="space-y-2.5">
              {podcastEpisodes.map((ep) => {
                const isSelected = selectedEp.id === ep.id;
                return (
                  <div
                    key={ep.id}
                    onClick={() => setSelectedEp(ep)}
                    className={`group relative p-4 rounded-2xl cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-br from-brand-deep via-brand-dark to-brand-plum text-white shadow-elevated border border-rose-500/40'
                        : 'bg-white hover:bg-rose-50/50 text-slate-800 border border-rose-100 shadow-minimal'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-agbalumo text-sm font-bold shadow-minimal transition-transform group-hover:scale-105 ${
                        isSelected 
                          ? 'bg-gradient-to-tr from-brand-rose to-brand-pink text-white' 
                          : 'bg-rose-50 text-brand-rose'
                      }`}>
                        {ep.episodeNumber}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                            isSelected ? 'bg-white/15 text-rose-200' : 'bg-rose-50/80 text-rose-800'
                          }`}>
                            {ep.theme}
                          </span>
                          <span className={`text-[11px] flex items-center gap-1 font-mono ${
                            isSelected ? 'text-rose-200' : 'text-slate-400'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {ep.duration}
                          </span>
                        </div>

                        <h4 className={`text-xs sm:text-sm font-bold line-clamp-1 leading-snug ${
                          isSelected ? 'text-white' : 'text-slate-900 group-hover:text-brand-rose'
                        }`}>
                          {ep.title}
                        </h4>

                        <p className={`text-[11px] mt-1 line-clamp-1 ${
                          isSelected ? 'text-rose-100/75' : 'text-slate-500'
                        }`}>
                          {ep.description}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-rose-200">
                        <span className="flex items-center gap-1.5 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                          Đang được chọn
                        </span>
                        <span className="font-mono">{ep.releaseDate}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-white border border-rose-100 shadow-minimal text-xs text-slate-600 leading-relaxed">
              <strong className="text-brand-rose block mb-1">🎙️ Tương tác đa chiều:</strong>
              Mỗi tập podcast đều đính kèm kịch bản chi tiết và bài tập tâm lý. Bạn có thể chọn tab <em>Kịch bản chi tiết</em> để đọc toàn văn.
            </div>
          </div>

          {/* Right Column: Central Player & Tabbed Viewer (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Interactive Audio Console Card */}
            <div className="rounded-3xl bg-white border border-rose-100/90 shadow-elevated p-6 sm:p-8 relative overflow-hidden">
              
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-radial from-rose-400/10 to-transparent rounded-full -mr-16 -mt-16 pointer-events-none" />

              {/* Episode Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rose-100/80 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <img
                      src="/assets/logo.png"
                      alt={selectedEp.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain p-2 bg-gradient-to-br from-rose-50/80 via-white to-pink-50/80 border border-rose-200/80 shadow-xs"
                      onError={(e) => { e.target.src = "/assets/logo.svg"; }}
                    />
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-brand-rose text-white font-mono text-[10px] font-bold">
                      #{selectedEp.episodeNumber}
                    </span>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-pink uppercase tracking-wider mb-1">
                      Số phát sóng chính thức • {selectedEp.releaseDate}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                      {selectedEp.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Khách mời: <span className="font-semibold text-slate-700">{selectedEp.guest}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => toggleLike(selectedEp.id)}
                    className={`p-2.5 rounded-full border transition-all ${
                      likedEpisodes[selectedEp.id]
                        ? 'bg-rose-50 text-rose-600 border-rose-200 shadow-minimal'
                        : 'bg-rose-50/40 text-slate-600 border-rose-100 hover:bg-rose-50'
                    }`}
                    title="Yêu thích tập này"
                  >
                    <Heart className={`w-4 h-4 ${likedEpisodes[selectedEp.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(window.location.href);
                        setToastMessage('Đã sao chép liên kết tập podcast!');
                        setTimeout(() => setToastMessage(''), 3000);
                      }
                    }}
                    className="p-2.5 rounded-full border border-rose-100 bg-rose-50/40 text-slate-600 hover:bg-rose-50 transition-all active:scale-95"
                    title="Chia sẻ"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Toast message notification */}
              {toastMessage && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-full bg-rose-950 text-white text-xs font-semibold shadow-elevated border border-rose-800 animate-fadeIn flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
                  <span>{toastMessage}</span>
                </div>
              )}

              {/* Minimalist Scrubber & Timeline */}
              <div className="py-6 space-y-2">
                <div className="relative flex items-center">
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-2 bg-rose-100/70 rounded-full appearance-none cursor-pointer accent-brand-pink hover:h-2.5 transition-all"
                  />
                  <div
                    className="absolute top-0 left-0 h-2 bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush rounded-full pointer-events-none transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{formatTime(currentTime)}</span>
                  <span>-{formatTime(duration - currentTime)}</span>
                </div>
              </div>

              {/* Master Playback Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                
                {/* Playback speed pills */}
                <div className="flex items-center gap-1 bg-rose-50/70 p-1 rounded-full text-xs font-semibold border border-rose-100/70">
                  {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setPlaybackRate(rate)}
                      className={`px-2.5 py-1 rounded-full transition-all ${
                        playbackRate === rate ? 'bg-brand-rose text-white shadow-minimal' : 'text-slate-600 hover:text-rose-700'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                {/* Central Play/Pause Trigger */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => skipTime(-10)}
                    className="p-2.5 rounded-full text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                    title="Lùi 10s"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-brand-rose via-brand-pink to-brand-blush text-white flex items-center justify-center shadow-clean hover:shadow-elevated hover:scale-105 active:scale-95 transition-all"
                    title={isPlaying ? "Tạm dừng" : "Phát tập"}
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                  </button>

                  <button
                    onClick={() => skipTime(10)}
                    className="p-2.5 rounded-full text-slate-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                    title="Tua 10s"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>

                {/* Volume Slider */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-slate-500 hover:text-rose-600"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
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
                    className="w-20 h-1.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-brand-pink"
                  />
                </div>

              </div>

            </div>

            {/* Tabbed Content Showcase */}
            <div className="rounded-3xl bg-white border border-rose-100/90 shadow-clean p-6 sm:p-8">
              
              {/* Tab Pills */}
              <div className="flex items-center gap-2 border-b border-rose-100 pb-4 mb-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'overview'
                      ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-rose-50/60'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Điểm nhấn & Nội dung</span>
                </button>

                <button
                  onClick={() => setActiveTab('transcript')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'transcript'
                      ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-rose-50/60'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Kịch bản chi tiết</span>
                </button>

                <button
                  onClick={() => setActiveTab('guest')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'guest'
                      ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-rose-50/60'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Khách mời & Cố vấn</span>
                </button>
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-5 animate-fadeIn">
                  <p className="text-slate-700 leading-relaxed text-sm">
                    {selectedEp.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                      4 Luận điểm trọng tâm trong số phát sóng này:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {selectedEp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50/40 border border-rose-100">
                          <CheckCircle2 className="w-4 h-4 text-brand-pink mt-0.5 shrink-0" />
                          <span className="text-xs text-slate-700 leading-relaxed">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/70 flex items-center justify-between">
                    <div className="text-xs text-brand-berry">
                      <strong className="block text-xs font-bold text-brand-rose">Bạn đang gặp vấn đề tương tự?</strong>
                      Gửi thư ẩn danh ngay hôm nay để nhận phản hồi từ chuyên gia tâm lý.
                    </div>
                    <a
                      href="#confession"
                      className="px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-brand-rose to-brand-pink text-white hover:opacity-95 shadow-minimal shrink-0 transition-all"
                    >
                      Gửi tâm sự
                    </a>
                  </div>
                </div>
              )}

              {/* Tab 2: Transcript */}
              {activeTab === 'transcript' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-rose-100">
                    <span>Mốc thời gian và lời dẫn kịch bản:</span>
                    <button
                      onClick={() => {
                        const blob = new Blob([selectedEp.fullTranscript], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Transcript_ULIS_Connect_Tap_${selectedEp.episodeNumber}.txt`;
                        a.click();
                      }}
                      className="flex items-center gap-1 text-brand-pink hover:underline font-semibold"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải bản văn bản (.txt)
                    </button>
                  </div>

                  <div className="bg-rose-50/30 rounded-2xl p-5 border border-rose-100 max-h-96 overflow-y-auto space-y-3 font-mono text-xs text-slate-800 leading-relaxed whitespace-pre-line">
                    {selectedEp.fullTranscript}
                  </div>
                </div>
              )}

              {/* Tab 3: Guest & Advisory */}
              {activeTab === 'guest' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-50/70 to-pink-50/70 border border-rose-200/70">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-brand-rose text-white flex items-center justify-center font-bold">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{selectedEp.guest}</h4>
                        <p className="text-xs text-brand-pink font-medium">Khách mời & Cố vấn tâm lý</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Khách mời được lựa chọn phù hợp với từng chủ đề sinh viên ULIS. Các phân tích tâm lý được kiểm duyệt bởi Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý - Giáo dục khai phóng trường Đại học Ngoại ngữ.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
