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
  const [activeTestimonial, setActiveTestimonial] = useState(0);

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

  // VOXEN Audience Testimonials
  const testimonials = [
    {
      name: "Minh Thư",
      role: "Sinh viên K57 - Khoa NN&VH Anh",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      quote: "Lắng nghe tập 01 về Tân sinh viên giúp mình nhận ra cảm giác lạc lõng tuần đầu đại học là hoàn toàn bình thường. Không gian ấm áp của ULIS Connect đã trở thành nơi trú ẩn tinh thần của mình sau những giờ học căng thẳng."
    },
    {
      name: "Đức Trọng",
      role: "Sinh viên K56 - Khoa NN&VH Đức",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      quote: "Tập Podcast 02 phân tích bẫy so sánh trên mạng xã hội cực kỳ thuyết phục và khoa học. Mình đã học được cách định vị giá trị của riêng mình mà không cần phải chạy đua điểm số mù quáng."
    },
    {
      name: "Hải Yến",
      role: "Sinh viên K55 - Khoa NN&VH Nhật Bản",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      quote: "Những lời khuyên về ma trận ưu tiên và cân bằng việc làm thêm trong tập 04 như một chiếc phao cứu sinh cho mình giữa mùa thi cử và deadline công ty."
    },
    {
      name: "ThS. Nguyễn Hoàng Nam",
      role: "Cố vấn học tập - Khoa Tâm lý",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      quote: "Một đề án sinh viên xuất sắc! Sự kết hợp giữa công nghệ truyền thông hiện đại và tư vấn tâm lý học đường đã mở ra kênh kết nối thực chất, thấu cảm và chuyên nghiệp."
    },
    {
      name: "Thảo Vy",
      role: "Sinh viên K58 - Khoa NN&VH Trung",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      quote: "Hòm thư tâm sự ẩn danh kết nối trực tiếp với các số phát sóng tạo cảm giác an toàn tuyệt đối. Mình thấy tiếng nói của mình được lắng nghe và tôn trọng."
    }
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

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setToastMessage('Đã sao chép liên kết số Podcast vào clipboard!');
      setTimeout(() => setToastMessage(''), 3000);
    }
  };

  return (
    <section id="podcast" className="py-20 lg:py-28 bg-gradient-to-b from-[#FFF5F8] via-white to-[#FFF0F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* SECTION 1: VOXEN SIGNATURE "TRENDING EPISODES" HEADER     */}
        {/* ========================================================= */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-rose-200/80 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Official U-Podcast Series</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight uppercase">
              TRENDING EPISODES
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-rose-700 bg-rose-50 px-4 py-2 rounded-full border border-rose-200">
            <span className="flex items-center gap-1 font-mono">
              <span className="w-1 h-3 bg-rose-500 rounded-full animate-wave" />
              <span className="w-1 h-4 bg-rose-600 rounded-full animate-wave" style={{ animationDelay: '0.1s' }} />
              <span className="w-1 h-2 bg-rose-400 rounded-full animate-wave" style={{ animationDelay: '0.2s' }} />
            </span>
            <span>4 Chuyên đề phát hành chính thức</span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 2: VOXEN HORIZONTAL EPISODE ROW CARDS             */}
        {/* ========================================================= */}
        <div className="space-y-4 mb-16">
          {podcastEpisodes.map((ep) => {
            const isSelected = selectedEp.id === ep.id;
            return (
              <div
                key={ep.id}
                onClick={() => {
                  setSelectedEp(ep);
                  if (!isPlaying || selectedEp.id !== ep.id) {
                    // Let user trigger
                  }
                }}
                className={`group relative rounded-3xl p-5 sm:p-6 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#1A0B16] via-[#2D1026] to-[#1A0B16] text-white border-rose-500/40 shadow-elevated'
                    : 'bg-white hover:bg-rose-50/60 text-slate-900 border-rose-100/90 shadow-minimal hover:shadow-clean'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  
                  {/* Col 1: Big Number (VOXEN style) */}
                  <div className="md:col-span-1 text-center md:text-left">
                    <span className={`text-2xl sm:text-3xl font-extrabold font-mono tracking-tighter ${
                      isSelected ? 'text-rose-400' : 'text-slate-400 group-hover:text-rose-600'
                    }`}>
                      {ep.episodeNumber}
                    </span>
                  </div>

                  {/* Col 2: 16:9 Thumbnail Cover (VOXEN style) */}
                  <div className="md:col-span-3">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-rose-50 border border-rose-200/60 shadow-xs flex items-center justify-center p-3">
                      <img 
                        src="/assets/logo.svg" 
                        alt={ep.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => { e.target.src = "/assets/logo.png"; }}
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] text-white font-mono font-medium">
                        {ep.releaseDate}
                      </span>
                    </div>
                  </div>

                  {/* Col 3: Content (VOXEN style) */}
                  <div className="md:col-span-6 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        isSelected 
                          ? 'bg-rose-500/25 text-rose-300 border border-rose-500/40' 
                          : 'bg-rose-50 text-rose-700 border border-rose-200/70'
                      }`}>
                        {ep.theme}
                      </span>

                      <span className={`text-xs font-mono font-semibold flex items-center gap-1 ${
                        isSelected ? 'text-rose-300' : 'text-slate-500'
                      }`}>
                        <Clock className="w-3.5 h-3.5 text-rose-500" />
                        {ep.duration}
                      </span>
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold tracking-tight uppercase line-clamp-1 ${
                      isSelected ? 'text-white' : 'text-slate-900 group-hover:text-brand-rose'
                    }`}>
                      {ep.title}
                    </h3>

                    <p className={`text-xs line-clamp-1 ${
                      isSelected ? 'text-rose-100/75' : 'text-slate-500'
                    }`}>
                      {ep.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs text-rose-400 font-medium pt-0.5">
                      <Mic className="w-3.5 h-3.5" />
                      <span className={`line-clamp-1 ${isSelected ? 'text-rose-200' : 'text-slate-600'}`}>
                        {ep.guest}
                      </span>
                    </div>
                  </div>

                  {/* Col 4: Action Button (VOXEN style) */}
                  <div className="md:col-span-2 flex items-center justify-end gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (selectedEp.id === ep.id) {
                          togglePlay();
                        } else {
                          setSelectedEp(ep);
                          setTimeout(() => togglePlay(), 50);
                        }
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-clean transition-transform group-hover:scale-110 active:scale-95 ${
                        isSelected && isPlaying
                          ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white ring-4 ring-rose-400/30'
                          : isSelected
                            ? 'bg-white text-slate-900 hover:bg-rose-50'
                            : 'bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200'
                      }`}
                      title={isSelected && isPlaying ? "Tạm dừng" : "Phát số này"}
                    >
                      {isSelected && isPlaying ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* SECTION 3: INTERACTIVE AUDIO CONSOLE & TABBED VIEWER      */}
        {/* ========================================================= */}
        <div className="rounded-3xl bg-white border border-rose-100/90 shadow-elevated p-6 sm:p-8 relative overflow-hidden mb-20">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-radial from-rose-400/10 to-transparent rounded-full -mr-20 -mt-20 pointer-events-none" />

          {/* Episode Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-rose-100/80 relative z-10">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2 bg-gradient-to-br from-rose-50/80 via-white to-pink-50/80 border border-rose-200/80 shadow-xs flex items-center justify-center">
                  <img
                    src="/assets/logo.svg"
                    alt={selectedEp.title}
                    className="w-full h-full object-contain"
                    onError={(e) => { e.target.src = "/assets/logo.png"; }}
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-md bg-brand-rose text-white font-mono text-[10px] font-bold">
                  #{selectedEp.episodeNumber}
                </span>
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-pink uppercase tracking-wider mb-1">
                  Số phát sóng đang nghe • {selectedEp.releaseDate}
                </span>
                <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                  {selectedEp.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Khách mời: <span className="font-semibold text-slate-700">{selectedEp.guest}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => toggleLike(selectedEp.id)}
                className={`p-2.5 rounded-full border transition-all ${
                  likedEpisodes[selectedEp.id]
                    ? 'bg-rose-50 border-rose-300 text-rose-600'
                    : 'bg-white border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200'
                }`}
                title="Yêu thích tập này"
              >
                <Heart className={`w-4 h-4 ${likedEpisodes[selectedEp.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>

              <button
                onClick={handleShare}
                className="p-2.5 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-all"
                title="Chia sẻ liên kết"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Toast Notification */}
          {toastMessage && (
            <div className="my-3 p-2 text-center text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl animate-fade-in">
              {toastMessage}
            </div>
          )}

          {/* Scrubber Progress Bar */}
          <div className="py-6 relative z-10 space-y-2">
            <input
              type="range"
              min="0"
              max={duration}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-2 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-brand-rose focus:outline-none"
            />
            <div className="flex justify-between text-xs font-mono text-slate-500">
              <span>{formatTime(currentTime)}</span>
              <span className="flex items-center gap-1 font-semibold text-rose-600">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                {isPlaying ? "Đang phát giọng đọc" : "Sẵn sàng"}
              </span>
              <span>-{formatTime(Math.max(0, duration - currentTime))}</span>
            </div>
          </div>

          {/* Audio Console Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 pb-6 border-b border-rose-100/70 relative z-10">
            {/* Speed Selector */}
            <div className="flex items-center gap-1 bg-rose-50 p-1 rounded-full border border-rose-200/60">
              {[0.8, 1.0, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setPlaybackRate(rate)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${
                    playbackRate === rate
                      ? 'bg-brand-rose text-white shadow-minimal'
                      : 'text-slate-600 hover:text-brand-rose'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                onClick={() => skipTime(-15)}
                className="p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-rose-50 transition-colors"
                title="Lùi 15 giây"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <button
                onClick={togglePlay}
                className="p-4 sm:p-5 rounded-full bg-gradient-to-r from-brand-rose to-brand-pink hover:opacity-95 text-white shadow-clean hover:shadow-elevated transition-transform active:scale-95"
                title={isPlaying ? "Tạm dừng" : "Phát âm thanh"}
              >
                {isPlaying ? <Pause className="w-7 h-7 fill-white" /> : <Play className="w-7 h-7 fill-white ml-0.5" />}
              </button>

              <button
                onClick={() => skipTime(30)}
                className="p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-rose-50 transition-colors"
                title="Tua tới 30 giây"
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
                className="w-20 sm:w-24 h-1.5 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-brand-pink"
              />
            </div>
          </div>

          {/* Interactive Information Tabs */}
          <div className="pt-6 relative z-10">
            <div className="flex items-center gap-2 border-b border-rose-100 pb-3 mb-5 overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'overview'
                    ? 'bg-rose-500 text-white shadow-minimal'
                    : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Điểm nhấn & Nội dung</span>
              </button>

              <button
                onClick={() => setActiveTab('transcript')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'transcript'
                    ? 'bg-rose-500 text-white shadow-minimal'
                    : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Kịch bản chi tiết</span>
              </button>

              <button
                onClick={() => setActiveTab('guest')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'guest'
                    ? 'bg-rose-500 text-white shadow-minimal'
                    : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Khách mời & Cố vấn</span>
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-fade-in">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {selectedEp.description}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {selectedEp.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-2xl bg-rose-50/50 border border-rose-100/70">
                      <span className="w-5 h-5 rounded-full bg-rose-500/15 text-rose-700 flex items-center justify-center shrink-0 text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="text-xs text-slate-700 font-medium">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'transcript' && (
              <div className="space-y-3 animate-fade-in">
                <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-mono text-xs leading-relaxed max-h-60 overflow-y-auto whitespace-pre-line border border-slate-800">
                  {selectedEp.fullTranscript}
                </div>
              </div>
            )}

            {activeTab === 'guest' && (
              <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 animate-fade-in flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-rose to-brand-pink text-white flex items-center justify-center shrink-0 shadow-minimal">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{selectedEp.guest}</h4>
                  <p className="text-xs text-rose-700 font-semibold mt-0.5">Cố vấn chuyên môn & Đại diện sinh viên</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Khách mời tham gia ghi âm trực tiếp tại Phòng thu Tầng 3 - Tòa A6, hỗ trợ định hướng tâm lý và giải đáp các băn khoăn gửi về hòm thư ẩn danh.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 4: VOXEN "EXPLORE PODCASTS BY GENRES"             */}
        {/* ========================================================= */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-wider font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Category
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
              EXPLORE PODCASTS BY GENRES
            </h2>
            <p className="text-sm text-slate-600">
              Khám phá các chuyên đề podcast theo từng nhóm chủ đề tâm lý, học tập và kỹ năng dành riêng cho sinh viên Ngoại ngữ.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {genres.map((g) => {
              const Icon = g.icon;
              return (
                <div
                  key={g.id}
                  onClick={() => {
                    const ep = podcastEpisodes.find(e => e.id === g.epId);
                    if (ep) {
                      setSelectedEp(ep);
                      const el = document.getElementById('podcast');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="group p-5 rounded-3xl bg-white hover:bg-gradient-to-br hover:from-white hover:to-rose-50/60 border border-rose-100 hover:border-rose-300 shadow-minimal hover:shadow-clean transition-all duration-300 cursor-pointer flex items-center justify-between"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-rose-50 group-hover:bg-rose-500 group-hover:text-white text-rose-600 flex items-center justify-center transition-colors shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors uppercase tracking-tight">
                        {g.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {g.episodes}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-rose-500 group-hover:translate-x-1 transition-all" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 5: VOXEN "WHERE VOICES MATTER" VALUE PILLARS       */}
        {/* ========================================================= */}
        <div className="relative rounded-[2.5rem] bg-gradient-to-r from-[#180914] via-[#2D1024] to-[#120610] text-white p-8 sm:p-14 mb-20 overflow-hidden border border-rose-500/20 shadow-2xl">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-rose-500/15 rounded-full blur-[90px] pointer-events-none" />
          
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            {/* Pillar 01 */}
            <div className="space-y-4 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0 md:pr-10">
              <span className="text-4xl sm:text-5xl font-black text-rose-400 font-mono">01</span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
                “Chúng tôi ứng dụng công nghệ phòng thu số hóa để mang đến trải nghiệm podcast mượt mà, chân thực và bảo mật nhất cho từng sinh viên ULIS.”
              </h3>
              <p className="text-xs text-rose-200/70 leading-relaxed">
                Tòa A6 Tầng 3 trang bị mic chuyên nghiệp Rode PodMic, tai nghe kiểm âm Audio-Technica và phần mềm xử lý âm thanh bản quyền.
              </p>
            </div>

            {/* Pillar 02 */}
            <div className="space-y-4 md:pl-6">
              <span className="text-4xl sm:text-5xl font-black text-pink-400 font-mono">02</span>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
                “Mỗi cuộc trò chuyện đều được thiết kế với sự tôn trọng, để thời gian lắng nghe của bạn thực sự mang lại sự chữa lành và giá trị.”
              </h3>
              <p className="text-xs text-rose-200/70 leading-relaxed">
                Bảo trợ chuyên môn bởi Trung tâm Tư vấn UPC và Khoa Tâm lý - GD Khai phóng, cam kết 100% ẩn danh và an toàn tuyệt đối.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SECTION 6: VOXEN "HEAR FROM OUR AUDIENCE" TESTIMONIALS    */}
        {/* ========================================================= */}
        <div className="mb-10">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-wider font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
              HEAR FROM OUR AUDIENCE
            </h2>
            <p className="text-sm text-slate-600">
              Cảm nhận và phản hồi thực tế từ các thính giả sinh viên và giảng viên đồng hành cùng ULIS Connect.
            </p>
          </div>

          {/* Testimonial Interactive Showcase (VOXEN style) */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-rose-100/90 shadow-elevated relative">
            <Quote className="w-12 h-12 text-rose-200/60 mb-4" />

            <blockquote className="text-base sm:text-xl font-semibold text-slate-800 leading-relaxed min-h-[100px]">
              “{testimonials[activeTestimonial].quote}”
            </blockquote>

            <div className="mt-8 pt-6 border-t border-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{testimonials[activeTestimonial].name}</h4>
                <p className="text-xs text-rose-600 font-medium">{testimonials[activeTestimonial].role}</p>
              </div>

              {/* Avatar Selector Row */}
              <div className="flex items-center gap-2">
                {testimonials.map((t, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all duration-200 ${
                      activeTestimonial === idx
                        ? 'border-rose-500 scale-110 shadow-sm'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                    title={t.name}
                  >
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
