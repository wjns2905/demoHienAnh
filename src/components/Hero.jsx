import React from 'react';
import { Mic, Headphones, HeartHandshake, ShieldCheck, Sparkles, ArrowRight, Play, Radio, MapPin } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 bg-hero-gradient">
      {/* Modern Pink Ambient Mesh Background */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-rose-400/12 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] rounded-full bg-pink-300/15 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-[350px] h-[350px] rounded-full bg-rose-300/10 blur-[90px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Call to Actions (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Minimalist Top Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-rose-950 text-rose-300 shadow-minimal border border-rose-900/60">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                Đề án CNTT&TT • Nhóm 14
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-slate-700 border border-rose-200/80 shadow-minimal">
                <MapPin className="w-3.5 h-3.5 text-brand-pink" />
                Tầng 3 - Tòa A6 - ULIS VNU
              </span>
            </div>

            {/* Slogan highlight */}
            <div>
              <blockquote className="text-sm sm:text-base font-semibold text-brand-berry tracking-tight pl-3.5 border-l-2 border-brand-pink inline-block italic">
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush hover:opacity-95 shadow-clean hover:shadow-elevated transition-all active:scale-98"
              >
                <Mic className="w-4 h-4 text-white" />
                <span>Trải nghiệm phòng thu ảo</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </a>

              <a
                href="#podcast"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs font-bold text-slate-800 bg-white hover:bg-rose-50/50 border border-rose-200/80 shadow-minimal transition-all"
              >
                <Play className="w-3.5 h-3.5 text-brand-pink fill-brand-pink" />
                <span>Nghe 4 số Podcast</span>
              </a>

              <button
                onClick={onOpenConfession}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs font-bold text-brand-berry bg-rose-50/80 hover:bg-rose-100 transition-all border border-rose-200/70"
              >
                <HeartHandshake className="w-4 h-4 text-brand-pink" />
                <span>Gửi tâm sự ẩn danh</span>
              </button>
            </div>

            {/* Clean Key Metrics */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-rose-100 text-left">
              <div>
                <p className="text-2xl font-black text-brand-rose font-mono">04 Số</p>
                <p className="text-xs text-slate-500 font-medium">Podcast chuyên đề</p>
              </div>
              <div>
                <p className="text-2xl font-black text-brand-pink font-mono">140+</p>
                <p className="text-xs text-slate-500 font-medium">Sinh viên khảo sát</p>
              </div>
              <div>
                <p className="text-2xl font-black text-rose-600 font-mono">100%</p>
                <p className="text-xs text-slate-500 font-medium">Ẩn danh & Bảo mật</p>
              </div>
              <div>
                <p className="text-2xl font-black text-slate-900 font-mono">Tòa A6</p>
                <p className="text-xs text-slate-500 font-medium">Tầng 3 thực tế</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Studio Card & Brand Showcase (Col 5) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card with Velvet Berry Dark & Glassmorphism */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#180914] via-[#2A0E20] to-[#4D1236] text-white p-7 shadow-elevated border border-rose-500/20 overflow-hidden">
                
                {/* Ambient glow in card */}
                <div className="absolute top-0 right-0 w-44 h-44 bg-rose-500/20 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-pink-500/15 rounded-full blur-2xl" />

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6 relative z-10">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/assets/logo.svg" 
                      alt="ULIS Connect" 
                      className="w-11 h-11 rounded-2xl bg-white/95 p-1.5 object-contain shadow-md border border-white/20 transition-transform duration-300 hover:scale-105"
                      onError={(e) => { e.target.src = "/assets/logo.png"; }}
                    />
                    <div>
                      <h3 className="font-agbalumo text-lg text-rose-300">ULIS Connect</h3>
                      <p className="text-[11px] text-rose-100/70">Mô hình phòng thu Podcast</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[11px] font-bold">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <span>ON AIR</span>
                  </div>
                </div>

                {/* Central Microphone Box */}
                <div className="relative rounded-2xl bg-black/40 border border-white/10 p-5 mb-5 text-center backdrop-blur-sm">
                  <div className="relative inline-flex items-center justify-center p-4 rounded-full bg-rose-500/15 mb-3 border border-rose-400/30">
                    <Mic className="w-12 h-12 text-rose-300" />
                    <div className="absolute inset-0 rounded-full border border-rose-400/40 animate-ping opacity-20" />
                  </div>
                  
                  <h4 className="text-sm font-bold text-white tracking-wide">Phòng Thu Số Hóa U-Podcast</h4>
                  <p className="text-xs text-rose-100/75 mt-1 max-w-xs mx-auto">
                    Điều khiển mixer 4 kênh, đèn On-Air và bộ lọc âm thanh chuẩn studio ngay trên trình duyệt.
                  </p>

                  {/* Minimalist Sound Wave bars animation */}
                  <div className="flex items-center justify-center gap-1 mt-4 h-7">
                    {[14, 26, 36, 18, 30, 12, 34, 22, 16, 28, 12, 24, 32, 20].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-1 bg-gradient-to-t from-rose-500 to-pink-300 rounded-full animate-wave"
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
                      <Headphones className="w-3.5 h-3.5 text-rose-400" />
                      <span>4 Tập Podcast đã phát hành chính thức</span>
                    </div>
                    <span className="text-rose-300 font-semibold">Nghe ngay →</span>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
                      <span>Cố vấn bởi Trung tâm UPC & Khoa Tâm lý</span>
                    </div>
                    <span className="text-pink-300 font-medium">Bảo trợ</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-5 pt-4 border-t border-white/10 text-center">
                  <button
                    onClick={onOpenBooking}
                    className="w-full py-2.5 px-4 rounded-full text-xs font-bold bg-gradient-to-r from-rose-400 to-pink-500 hover:from-rose-300 hover:to-pink-400 text-white shadow-clean transition-all active:scale-98"
                  >
                    Đăng ký trải nghiệm phòng thu A6
                  </button>
                </div>

              </div>

              {/* Minimalist Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white/95 backdrop-blur-md p-2.5 px-3.5 rounded-2xl shadow-elevated border border-rose-100 flex items-center gap-3">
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
