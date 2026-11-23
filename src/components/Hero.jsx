import React from 'react';
import { Mic, Headphones, HeartHandshake, ShieldCheck, Sparkles, ArrowRight, Play, Radio, MapPin } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 bg-hero-gradient">
      {/* Aurora Ambient Mesh Background */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-400/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] rounded-full bg-sky-400/8 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Minimalist Top Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-brand-deep text-teal-300 shadow-minimal">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
                Đề án CNTT&TT • Nhóm 14
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white text-slate-700 border border-slate-200/80 shadow-minimal">
                <MapPin className="w-3.5 h-3.5 text-brand-teal" />
                Tầng 3 - Tòa A6 - ULIS VNU
              </span>
            </div>

            {/* Slogan highlight */}
            <div>
              <blockquote className="text-sm sm:text-base font-semibold text-brand-navy tracking-tight pl-3.5 border-l-2 border-brand-teal inline-block italic">
                “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
              </blockquote>
            </div>

            {/* Main Title with modern gradient styling */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Không Gian Kết Nối Tâm Lý & Podcast Cho <span className="gradient-text-brand">Sinh Viên ULIS</span>
            </h1>

            {/* Narrative text */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Giải pháp tích hợp mô hình phòng thu podcast chuyên nghiệp với không gian lắng nghe, giúp sinh viên giải tỏa áp lực thi cử, định hướng tương lai và tìm kiếm sự đồng cảm an toàn, bảo mật.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#studio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-brand-dark via-brand-navy to-brand-teal hover:opacity-95 shadow-clean hover:shadow-elevated transition-all active:scale-98"
              >
                <Mic className="w-4 h-4 text-teal-300" />
                <span>Trải nghiệm phòng thu ảo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </a>

              <a
                href="#podcast"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-minimal transition-all"
              >
                <Play className="w-3.5 h-3.5 text-brand-teal fill-brand-teal" />
                <span>Nghe 4 số Podcast</span>
              </a>

              <button
                onClick={onOpenConfession}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs font-bold text-brand-navy bg-brand-light/60 hover:bg-brand-light transition-all border border-teal-200/60"
              >
                <HeartHandshake className="w-4 h-4 text-brand-teal" />
                <span>Gửi tâm sự ẩn danh</span>
              </button>
            </div>

            {/* Clean Key Metrics */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200/60 text-left">
              <div>
                <p className="text-2xl font-black text-brand-navy font-mono">04 Số</p>
                <p className="text-xs text-slate-500 font-medium">Podcast chuyên đề</p>
              </div>
              <div>
                <p className="text-2xl font-black text-brand-teal font-mono">140+</p>
                <p className="text-xs text-slate-500 font-medium">Sinh viên khảo sát</p>
              </div>
              <div>
                <p className="text-2xl font-black text-teal-600 font-mono">100%</p>
                <p className="text-xs text-slate-500 font-medium">Ẩn danh & Bảo mật</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-800 font-mono">Tòa A6</p>
                <p className="text-xs text-slate-500 font-medium">Tầng 3 thực tế</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Studio Card & Brand Showcase (Col 5) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card with Aurora Mesh & Glassmorphism */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#071722] via-[#0B2332] to-[#114B67] text-white p-7 shadow-elevated border border-white/10 overflow-hidden">
                
                {/* Ambient glow in card */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-teal-400/15 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-blue-500/10 rounded-full blur-2xl" />

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 relative z-10">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/assets/logo.png" 
                      alt="ULIS Connect" 
                      className="w-11 h-11 rounded-2xl bg-white/10 p-1 object-contain backdrop-blur-md"
                      onError={(e) => { e.target.src = "/assets/logo.svg"; }}
                    />
                    <div>
                      <h3 className="font-agbalumo text-lg text-teal-300">ULIS Connect</h3>
                      <p className="text-[11px] text-teal-100/70">Mô hình phòng thu Podcast</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    <span>ON AIR</span>
                  </div>
                </div>

                {/* Central Microphone Box */}
                <div className="relative rounded-2xl bg-black/30 border border-white/10 p-5 mb-5 text-center backdrop-blur-sm">
                  <div className="relative inline-flex items-center justify-center p-4 rounded-full bg-teal-500/10 mb-3 border border-teal-400/30">
                    <Mic className="w-12 h-12 text-teal-300" />
                    <div className="absolute inset-0 rounded-full border border-teal-400/40 animate-ping opacity-20" />
                  </div>
                  
                  <h4 className="text-sm font-bold text-white tracking-wide">Phòng Thu Số Hóa U-Podcast</h4>
                  <p className="text-xs text-teal-100/75 mt-1 max-w-xs mx-auto">
                    Điều khiển mixer 4 kênh, đèn On-Air và bộ lọc âm thanh chuẩn studio ngay trên trình duyệt.
                  </p>

                  {/* Minimalist Sound Wave bars animation */}
                  <div className="flex items-center justify-center gap-1 mt-4 h-7">
                    {[14, 26, 36, 18, 30, 12, 34, 22, 16, 28, 12, 24, 32, 20].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-1 bg-gradient-to-t from-teal-500 to-cyan-300 rounded-full animate-wave"
                        style={{
                          height: `${h}px`,
                          animationDelay: `${idx * 0.08}s`,
                          animationDuration: '1.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Interactive items */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-3.5 h-3.5 text-teal-400" />
                      <span>4 Tập Podcast đã phát hành chính thức</span>
                    </div>
                    <span className="text-teal-300 font-semibold">Nghe ngay →</span>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Cố vấn bởi Trung tâm UPC & Khoa Tâm lý</span>
                    </div>
                    <span className="text-emerald-300 font-medium">Bảo trợ</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-5 pt-4 border-t border-white/10 text-center">
                  <button
                    onClick={onOpenBooking}
                    className="w-full py-2.5 px-4 rounded-full text-xs font-bold bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-slate-950 shadow-clean transition-all active:scale-98"
                  >
                    Đăng ký trải nghiệm phòng thu A6
                  </button>
                </div>

              </div>

              {/* Minimalist Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md p-2.5 px-3.5 rounded-2xl shadow-elevated border border-slate-200/80 flex items-center gap-3">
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
          </div>

        </div>
      </div>
    </section>
  );
}
