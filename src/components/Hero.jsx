import React from 'react';
import { Mic, Headphones, HeartHandshake, Sparkles, ArrowRight, Play, Radio, MapPin, Disc3, ExternalLink } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  const platforms = [
    { name: "Spotify", icon: Disc3, href: "#episodes" },
    { name: "Apple Podcasts", icon: Headphones, href: "#episodes" },
    { name: "YouTube", icon: Radio, href: "#episodes" },
    { name: "Studio Tòa A6", icon: Mic, href: "#studio" }
  ];

  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-gradient-to-b from-[#FFF5F8] via-[#FFFFFF] to-[#FFF8FA]">
      {/* Ambient Pink Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[380px] bg-rose-400/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[450px] h-[450px] bg-pink-300/12 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Minimalist Tag Pills */}
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-rose-950 text-rose-200 border border-rose-900/50 uppercase tracking-widest shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
              ĐỀ ÁN CNTT&TT • NHÓM 14
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white text-slate-700 border border-rose-200/80 shadow-minimal">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              Tầng 3 - Tòa A6 - ULIS VNU
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200/70">
              <Sparkles className="w-3.5 h-3.5 text-rose-500" />
              Safe Space & Student Podcast
            </span>
          </div>

          <blockquote className="text-xs sm:text-sm font-semibold text-rose-900/80 italic pl-3 border-l-2 border-rose-400 inline-block">
            “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
          </blockquote>
        </div>

        {/* Big Editorial Headline (VOXEN Space Grotesk Style) */}
        <div className="text-center max-w-4xl mx-auto mb-12 space-y-5">
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 uppercase leading-[1.08]">
            THE PODCAST WHERE <br />
            <span className="gradient-pink-white">ULIS VOICES</span> GET REAL
          </h1>
          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            Không gian kết nối tâm lý và mô hình phòng thu podcast chuyên nghiệp dành riêng cho sinh viên Trường Đại học Ngoại ngữ – ĐHQGHN.
          </p>

          {/* Action Button Row */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            <a
              href="#episodes"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-black transition-all active:scale-98 shadow-clean"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              <span>Nghe các số Podcast</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 hover:opacity-95 transition-all shadow-pink-glow active:scale-98"
            >
              <Mic className="w-4 h-4 text-white" />
              <span>Trải nghiệm phòng thu A6</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>

            <button
              onClick={onOpenConfession}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-rose-950 bg-white hover:bg-rose-50 hover:text-rose-900 transition-all border border-rose-200/80 shadow-minimal active:scale-98"
            >
              <HeartHandshake className="w-4 h-4 text-rose-500" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
          </div>
        </div>

        {/* VOXEN Cinematic Centerpiece Image / Studio Visual with Floating Pill */}
        <div className="relative max-w-5xl mx-auto mt-6">
          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-[#1C0D17] via-[#2A1024] to-[#0D050B] overflow-hidden border border-rose-500/25 shadow-2xl p-6 sm:p-10 min-h-[420px] sm:min-h-[460px] flex flex-col justify-between">
            
            {/* Subtle Studio Grid pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff0f_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            <div className="absolute -top-24 right-1/4 w-80 h-80 bg-rose-500/20 rounded-full blur-[90px] pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-80 h-80 bg-pink-500/15 rounded-full blur-[90px] pointer-events-none" />

            {/* Top Bar of the Studio Card */}
            <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/95 p-1.5 shadow-sm flex items-center justify-center">
                  <img 
                    src="/assets/logo.svg" 
                    alt="ULIS Connect" 
                    className="w-full h-full object-contain"
                    onError={(e) => { e.target.src = "/assets/logo.png"; }}
                  />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-sm sm:text-base text-white uppercase tracking-tight">ULIS Connect Studio</h3>
                  <p className="text-[11px] text-rose-200/80">Tầng 3 Tòa A6 • Đại học Ngoại ngữ</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-mono font-bold tracking-wider">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span>ON AIR</span>
              </div>
            </div>

            {/* Center: Iconic Studio Mic & Dynamic Equalizer Waves */}
            <div className="relative z-10 py-10 sm:py-14 text-center">
              <div className="relative inline-flex items-center justify-center p-6 rounded-full bg-rose-500/15 border border-rose-400/30 mb-5 shadow-2xl backdrop-blur-md group hover:border-rose-400 transition-colors">
                <Mic className="w-12 h-12 sm:w-16 sm:h-16 text-rose-300 animate-pulse" />
                <div className="absolute inset-0 rounded-full border border-rose-400/30 animate-ping opacity-25" />
              </div>

              <h2 className="font-heading text-xl sm:text-3xl font-bold text-white uppercase tracking-tight">
                Không Gian Lắng Nghe & Chia Sẻ Đa Chiều
              </h2>
              <p className="text-xs sm:text-sm text-rose-100/90 mt-2 max-w-lg mx-auto font-sans leading-relaxed">
                Tương tác với bảng mixer 4 kênh, bộ lọc khử nhiễu AI và lắng nghe 4 tập phát thanh chính thức của sinh viên Ngoại ngữ.
              </p>

              {/* Realistic Equalizer Bars (Pink-White Gradient) */}
              <div className="flex items-center justify-center gap-1.5 mt-6 h-8">
                {[14, 28, 42, 20, 35, 12, 40, 26, 18, 36, 15, 30, 44, 22, 16, 32, 24, 38].map((h, idx) => (
                  <span
                    key={idx}
                    className="w-1 sm:w-1.5 bg-gradient-to-t from-rose-600 via-rose-400 to-pink-200 rounded-full"
                    style={{
                      height: `${h}px`,
                      animation: 'waveBar 1.2s ease-in-out infinite',
                      animationDelay: `${idx * 0.06}s`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Floating Bar: "Available On" Platforms (VOXEN Signature Style!) */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-medium text-rose-200/90 uppercase tracking-widest">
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

              <div>
                <a
                  href="#studio"
                  className="px-4 py-1.5 rounded-full text-xs font-bold text-rose-950 bg-white hover:bg-rose-50 hover:text-rose-900 transition-all shadow-sm inline-flex items-center gap-1.5"
                >
                  <Mic className="w-3.5 h-3.5 text-rose-600" />
                  <span>Phòng thu A6</span>
                </a>
              </div>
            </div>

          </div>

          {/* Minimalist Floating Corner Badges (VOXEN style) */}
          <div className="hidden sm:flex absolute -bottom-5 -left-4 bg-white/95 backdrop-blur-md p-3 px-4 rounded-2xl shadow-elevated border border-rose-100 items-center gap-3 z-20">
            <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 font-mono font-bold text-sm">
              04
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 uppercase font-heading">Số phát thanh chính thức</p>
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
              <p className="text-xs font-bold text-slate-900 leading-tight font-heading">ULIS - VNU</p>
              <p className="text-[10px] text-slate-500">Đại học Ngoại ngữ</p>
            </div>
          </div>

        </div>

        {/* Minimalist Key Numerical Metrics Bar (VOXEN High-End Style) */}
        <div className="mt-16 pt-10 border-t border-rose-200/60 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 tracking-tight">04 SỐ</p>
            <p className="text-xs text-slate-500 font-medium">Chuyên đề trọng tâm</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-heading font-bold gradient-pink-white tracking-tight">140+</p>
            <p className="text-xs text-slate-500 font-medium">Sinh viên khảo sát</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-heading font-bold gradient-pink-white tracking-tight">97.1%</p>
            <p className="text-xs text-slate-500 font-medium">Sẵn sàng tham gia</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl sm:text-4xl font-heading font-bold text-slate-900 tracking-tight">TÒA A6</p>
            <p className="text-xs text-slate-500 font-medium">Tầng 3 thực tế</p>
          </div>
        </div>

      </div>
    </section>
  );
}
