import React from 'react';
import { Mic, Headphones, HeartHandshake, ShieldCheck, Sparkles, ArrowRight, Play, Radio, MapPin, ExternalLink, Music2, Disc3 } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  const platforms = [
    { name: "Spotify", icon: Disc3, href: "#podcast" },
    { name: "Apple Podcasts", icon: Headphones, href: "#podcast" },
    { name: "YouTube", icon: Radio, href: "#podcast" },
    { name: "ULIS Studio A6", icon: Mic, href: "#studio" }
  ];

  return (
    <section className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28 bg-hero-gradient">
      {/* Modern Ambient Mesh Background */}
      <div className="absolute top-0 right-1/4 w-[550px] h-[550px] rounded-full bg-rose-400/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] rounded-full bg-pink-300/12 blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-24 right-10 w-[400px] h-[400px] rounded-full bg-rose-300/10 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Badges & Meta Info */}
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-950 text-rose-300 shadow-minimal border border-rose-900/60 uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
              Đề án CNTT&TT • Nhóm 14
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-slate-700 border border-rose-200/80 shadow-minimal">
              <MapPin className="w-3.5 h-3.5 text-brand-pink" />
              Tầng 3 - Tòa A6 - ULIS VNU
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/70">
              <Sparkles className="w-3 h-3 text-rose-500" />
              Official Podcast & Safe Space
            </span>
          </div>

          {/* Slogan pill quote */}
          <blockquote className="text-xs sm:text-sm font-semibold text-brand-berry italic border-l-2 border-brand-pink pl-3 py-0.5 inline-block">
            “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
          </blockquote>
        </div>

        {/* Big Editorial Headline (VOXEN Style) */}
        <div className="text-center max-w-4xl mx-auto mb-10 space-y-4">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
            THE PODCAST WHERE <span className="gradient-text-brand">ULIS VOICES</span> GET REAL
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Không gian kết nối tâm lý và mô hình phòng thu podcast chuyên nghiệp dành riêng cho sinh viên Trường Đại học Ngoại ngữ – ĐHQGHN.
          </p>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <a
              href="#podcast"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-black shadow-clean hover:shadow-elevated transition-all active:scale-98"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span>Nghe 4 số Podcast</span>
            </a>

            <a
              href="#studio"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush hover:opacity-95 shadow-clean hover:shadow-elevated transition-all active:scale-98"
            >
              <Mic className="w-4 h-4 text-white" />
              <span>Trải nghiệm phòng thu A6</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </a>

            <button
              onClick={onOpenConfession}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold text-brand-berry bg-white hover:bg-rose-50/80 transition-all border border-rose-200/80 shadow-minimal active:scale-98"
            >
              <HeartHandshake className="w-4 h-4 text-brand-pink" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
          </div>
        </div>

        {/* VOXEN-Style Centerpiece: Arched Cinematic Studio Visual with Floating Badges */}
        <div className="relative max-w-5xl mx-auto mt-6">
          
          {/* Main Arched Visual Container */}
          <div className="relative rounded-[2.5rem] bg-gradient-to-b from-[#1E0E18] via-[#2A1024] to-[#0D050B] overflow-hidden border border-rose-500/20 shadow-2xl p-6 sm:p-10 min-h-[420px] sm:min-h-[480px] flex flex-col justify-between">
            
            {/* Ambient Lighting Overlay */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-96 h-96 bg-pink-500/15 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Subtle Studio Grid pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

            {/* Top Bar of the Studio Showcase */}
            <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/95 p-1.5 shadow-md flex items-center justify-center">
                  <img 
                    src="/assets/logo.svg" 
                    alt="ULIS Connect" 
                    className="w-full h-full object-contain"
                    onError={(e) => { e.target.src = "/assets/logo.png"; }}
                  />
                </div>
                <div>
                  <h3 className="font-agbalumo text-base sm:text-lg text-rose-300">ULIS Connect Studio</h3>
                  <p className="text-[11px] text-rose-200/70">Phòng thu số hóa A6 • ĐHQGHN</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-bold tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span>ON AIR</span>
                </div>
              </div>
            </div>

            {/* Center: Iconic Vintage Studio Mic & Animated Soundwaves */}
            <div className="relative z-10 py-10 sm:py-14 text-center">
              <div className="relative inline-flex items-center justify-center p-6 rounded-full bg-rose-500/15 border border-rose-400/30 mb-5 shadow-2xl backdrop-blur-md">
                <Mic className="w-14 h-14 sm:w-16 sm:h-16 text-rose-300 animate-pulse" />
                <div className="absolute inset-0 rounded-full border border-rose-400/40 animate-ping opacity-25" />
              </div>

              <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                Không Gian Lắng Nghe & Chia Sẻ Đa Chiều
              </h2>
              <p className="text-xs sm:text-sm text-rose-100/80 mt-2 max-w-lg mx-auto">
                Tự do tương tác với bảng mixer 4 kênh, bộ lọc khử nhiễu AI và lắng nghe 4 tập phát thanh chính thức của sinh viên Ngoại ngữ.
              </p>

              {/* Realistic Equalizer Bars */}
              <div className="flex items-center justify-center gap-1 sm:gap-1.5 mt-6 h-10">
                {[14, 28, 42, 20, 35, 12, 40, 26, 18, 36, 15, 30, 44, 22, 16, 32, 24, 38].map((h, idx) => (
                  <span
                    key={idx}
                    className="w-1 sm:w-1.5 bg-gradient-to-t from-rose-600 via-rose-400 to-pink-300 rounded-full animate-wave"
                    style={{
                      height: `${h}px`,
                      animationDelay: `${idx * 0.07}s`,
                      animationDuration: '1.2s'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Floating Bar: "Available On" Platforms (VOXEN signature style!) */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-rose-200/90 tracking-wide uppercase font-mono">
                  Available On:
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {platforms.map((p) => {
                    const Icon = p.icon;
                    return (
                      <a
                        key={p.name}
                        href={p.href}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-rose-100 text-xs font-medium transition-all"
                        title={p.name}
                      >
                        <Icon className="w-3.5 h-3.5 text-rose-300" />
                        <span className="hidden sm:inline">{p.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenBooking}
                  className="px-4 py-1.5 rounded-full text-xs font-bold bg-white text-slate-900 hover:bg-rose-50 transition-all shadow-xs"
                >
                  Đặt phòng thu A6
                </button>
              </div>
            </div>

          </div>

          {/* Minimalist Floating Corner Badges (VOXEN style) */}
          <div className="hidden sm:flex absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-md p-3 px-4 rounded-2xl shadow-elevated border border-rose-100 items-center gap-3 z-20">
            <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 font-mono font-bold text-sm">
              04
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Số phát thanh chính thức</p>
              <p className="text-[10px] text-slate-500">Đã kiểm duyệt chuyên môn</p>
            </div>
          </div>

          <div className="hidden sm:flex absolute -bottom-5 -right-4 bg-white/95 backdrop-blur-md p-3 px-4 rounded-2xl shadow-elevated border border-rose-100 items-center gap-3 z-20">
            <img 
              src="/assets/ulis_logo.png" 
              alt="ULIS" 
              className="w-8 h-8 object-contain"
            />
            <div>
              <p className="text-xs font-bold text-slate-900 leading-tight">ULIS - VNU</p>
              <p className="text-[10px] text-slate-500">ĐH Ngoại ngữ</p>
            </div>
          </div>

        </div>

        {/* Minimalist Key Numerical Metrics Bar (VOXEN / High-End Agency Style) */}
        <div className="mt-14 pt-8 border-t border-rose-200/60 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">04 Số</p>
            <p className="text-xs text-slate-500 font-medium">Chuyên đề trọng tâm</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-rose font-mono">140+</p>
            <p className="text-xs text-slate-500 font-medium">Sinh viên khảo sát</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-brand-pink font-mono">100%</p>
            <p className="text-xs text-slate-500 font-medium">Bảo mật ẩn danh</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">Tòa A6</p>
            <p className="text-xs text-slate-500 font-medium">Tầng 3 thực tế</p>
          </div>
        </div>

      </div>
    </section>
  );
}
