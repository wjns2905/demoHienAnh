import React, { useState, useEffect, useRef } from 'react';
import { podcastEpisodes } from '../data/projectData';
import { 
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, 
  Share2, Heart, Download, Sparkles, BookOpen, User, 
  Calendar, Clock, CheckCircle2, ListMusic, MessageSquare 
} from 'lucide-react';

export default function PodcastPlayer() {
  const [selectedEp, setSelectedEp] = useState(podcastEpisodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(1725); // ~28:45 in seconds
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [volume, setVolume] = useState(85);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'transcript', 'guest'
  const [likedEpisodes, setLikedEpisodes] = useState({});

  // Audio Context Ref for audio effects & timer
  const timerRef = useRef(null);
  const isSpeakingRef = useRef(false);

  // Set episode duration when switching
  useEffect(() => {
    // Convert duration string "28:45" to seconds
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

  // Handle Play/Pause
  const togglePlay = () => {
    if (isPlaying) {
      // Pause
      setIsPlaying(false);
      clearInterval(timerRef.current);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
    } else {
      // Play
      setIsPlaying(true);
      
      // Use speech synthesis for genuine audio voice experience if available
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
          
          // Try to find a Vietnamese voice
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

      // Interval timer for playback progress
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

  // Clean up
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
    <section id="podcast" className="py-20 bg-gradient-to-b from-[#F8FBFC] via-white to-teal-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <ListMusic className="w-3.5 h-3.5 text-teal-600" />
            <span>Kênh phát sóng chính thức (U-Podcast Audio Station)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Kho Tập Podcast ULIS Connect
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            4 tập podcast được thiết kế công phu dựa trên số liệu khảo sát thực tế của sinh viên ULIS. Lắng nghe những câu chuyện chân thật cùng sự đồng hành của chuyên gia tâm lý.
          </p>
        </div>

        {/* Player Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Playlist Card Selector (Col 4) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Danh sách số phát sóng (04 Tập)
              </span>
              <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-md">
                Đã lên sóng đủ
              </span>
            </div>

            <div className="space-y-3">
              {podcastEpisodes.map((ep) => {
                const isSelected = selectedEp.id === ep.id;
                return (
                  <div
                    key={ep.id}
                    onClick={() => setSelectedEp(ep)}
                    className={`group relative p-4 rounded-2xl cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-gradient-to-r from-brand-dark to-[#164f69] text-white border-brand-teal shadow-lg scale-[1.02]'
                        : 'bg-white hover:bg-teal-50/50 text-slate-800 border-slate-200 hover:border-teal-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-agbalumo text-base font-bold shadow-sm transition-transform group-hover:scale-105 ${
                        isSelected ? 'bg-teal-400 text-slate-900' : 'bg-brand-light text-brand-teal'
                      }`}>
                        {ep.episodeNumber}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-white/20 text-teal-200' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {ep.theme}
                          </span>
                          <span className={`text-[11px] flex items-center gap-1 ${
                            isSelected ? 'text-teal-200' : 'text-slate-400'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {ep.duration}
                          </span>
                        </div>

                        <h4 className={`text-sm font-bold line-clamp-1 leading-snug ${
                          isSelected ? 'text-white' : 'text-slate-900 group-hover:text-brand-teal'
                        }`}>
                          {ep.title}
                        </h4>

                        <p className={`text-xs mt-1 line-clamp-1 ${
                          isSelected ? 'text-teal-100/80' : 'text-slate-500'
                        }`}>
                          {ep.description}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-teal-200">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping" />
                          Đang phát sóng
                        </span>
                        <span>{ep.releaseDate}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Note banner */}
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200/70 text-xs text-slate-600 leading-relaxed">
              <strong className="text-brand-dark block mb-1">💡 Lời nhắn từ ban biên tập:</strong>
              Mỗi tập podcast đều có kèm kịch bản chi tiết và bài tập thực hành tâm lý. Bạn có thể bấm vào tab <em>Kịch bản chi tiết</em> để đọc toàn văn.
            </div>
          </div>

          {/* Right Column: Central Player & Content Tab (Col 8) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Main Interactive Audio Player Console */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8 relative overflow-hidden">
              
              {/* Background gradient tint */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-teal-50 to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />

              {/* Episode Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 relative">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src="/assets/logo.png"
                      alt={selectedEp.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover p-1 bg-brand-light shadow-md"
                      onError={(e) => { e.target.src = "/assets/logo.svg"; }}
                    />
                    <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-brand-dark text-white font-mono text-[10px] font-bold">
                      #{selectedEp.episodeNumber}
                    </span>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal uppercase tracking-wider mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Tập chính thức • {selectedEp.releaseDate}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-extrabold text-brand-dark tracking-tight leading-snug">
                      {selectedEp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      Khách mời: <span className="font-medium text-slate-700">{selectedEp.guest}</span>
                    </p>
                  </div>
                </div>

                {/* Like & Share Action Buttons */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => toggleLike(selectedEp.id)}
                    className={`p-2.5 rounded-xl border transition-all ${
                      likedEpisodes[selectedEp.id]
                        ? 'bg-rose-50 text-rose-600 border-rose-200 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                    title="Thích tập này"
                  >
                    <Heart className={`w-5 h-5 ${likedEpisodes[selectedEp.id] ? 'fill-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(window.location.href);
                        alert("Đã sao chép liên kết tập podcast vào bộ nhớ tạm!");
                      }
                    }}
                    className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all"
                    title="Chia sẻ tập này"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Scrubber / Progress Bar */}
              <div className="py-6 space-y-2">
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-2.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-teal hover:h-3 transition-all"
                  />
                  {/* Visual playback fill */}
                  <div
                    className="absolute top-0 left-0 h-2.5 bg-gradient-to-r from-brand-dark to-brand-teal rounded-lg pointer-events-none transition-all"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>{formatTime(currentTime)}</span>
                  <span className="text-slate-400">-{formatTime(duration - currentTime)}</span>
                </div>
              </div>

              {/* Audio Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                
                {/* Speed selector */}
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-medium">
                  {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => setPlaybackRate(rate)}
                      className={`px-2 py-1 rounded-lg transition-colors ${
                        playbackRate === rate ? 'bg-brand-dark text-white font-bold shadow-sm' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                {/* Central Playback Controls */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => skipTime(-10)}
                    className="p-2.5 rounded-xl text-slate-600 hover:text-brand-dark hover:bg-slate-100 transition-colors"
                    title="Lùi lại 10 giây"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-dark to-brand-teal text-white flex items-center justify-center shadow-lg hover:shadow-teal-500/30 hover:scale-105 active:scale-95 transition-all"
                    title={isPlaying ? "Tạm dừng" : "Phát tập"}
                  >
                    {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                  </button>

                  <button
                    onClick={() => skipTime(10)}
                    className="p-2.5 rounded-xl text-slate-600 hover:text-brand-dark hover:bg-slate-100 transition-colors"
                    title="Tua tới 10 giây"
                  >
                    <RotateCw className="w-5 h-5" />
                  </button>
                </div>

                {/* Volume slider */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-slate-500 hover:text-brand-dark"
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
                    className="w-20 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-teal"
                  />
                </div>

              </div>

            </div>

            {/* Content Tabs (Overview, Transcript, Guest Info) */}
            <div className="rounded-3xl bg-white border border-slate-200 shadow-md p-6 sm:p-8">
              
              {/* Tab Navigation Buttons */}
              <div className="flex items-center gap-2 border-b border-slate-200 pb-4 mb-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'overview'
                      ? 'bg-teal-50 text-brand-dark border border-teal-200 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-brand-teal" />
                  <span>Điểm nhấn & Nội dung</span>
                </button>

                <button
                  onClick={() => setActiveTab('transcript')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'transcript'
                      ? 'bg-teal-50 text-brand-dark border border-teal-200 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 text-brand-teal" />
                  <span>Kịch bản chi tiết (Transcript)</span>
                </button>

                <button
                  onClick={() => setActiveTab('guest')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === 'guest'
                      ? 'bg-teal-50 text-brand-dark border border-teal-200 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <User className="w-4 h-4 text-brand-teal" />
                  <span>Khách mời & Cố vấn</span>
                </button>
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-5 animate-fadeIn">
                  <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                    {selectedEp.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-sm font-bold text-brand-dark uppercase tracking-wider">
                      4 Luận điểm chính được mổ xẻ trong số phát sóng này:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {selectedEp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                          <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                          <span className="text-xs text-slate-700 leading-normal">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-pale/70 border border-teal-100 flex items-center justify-between">
                    <div className="text-xs text-brand-dark">
                      <strong className="block text-sm font-semibold">Bạn có câu chuyện tương tự?</strong>
                      Gửi thư ẩn danh ngay hôm nay để được giải đáp trong các số phát sóng tiếp theo!
                    </div>
                    <a
                      href="#confession"
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-brand-teal text-white hover:bg-teal-700 shadow-sm shrink-0"
                    >
                      Gửi tâm sự
                    </a>
                  </div>
                </div>
              )}

              {/* Tab 2: Full Transcript */}
              {activeTab === 'transcript' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-100">
                    <span>Lời thoại và mốc thời gian kịch bản phát sóng:</span>
                    <button
                      onClick={() => {
                        const blob = new Blob([selectedEp.fullTranscript], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `Transcript_ULIS_Connect_Tap_${selectedEp.episodeNumber}.txt`;
                        a.click();
                      }}
                      className="flex items-center gap-1 text-brand-teal hover:underline font-medium"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải bản văn bản (.txt)
                    </button>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 max-h-96 overflow-y-auto space-y-3 font-mono text-xs text-slate-800 leading-relaxed whitespace-pre-line">
                    {selectedEp.fullTranscript}
                  </div>
                </div>
              )}

              {/* Tab 3: Guest & Advisory */}
              {activeTab === 'guest' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200/80">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-brand-teal text-white flex items-center justify-center font-bold">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{selectedEp.guest}</h4>
                        <p className="text-xs text-brand-teal font-medium">Khách mời & Chuyên gia đối thoại</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      Khách mời được lựa chọn phù hợp với từng chủ đề nhức nhối của sinh viên ULIS. Các phân tích tâm lý được kiểm duyệt bởi Trung tâm Tư vấn & Phát triển cá nhân (UPC) và Khoa Tâm lý - Giáo dục khai phóng trường Đại học Ngoại ngữ.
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
