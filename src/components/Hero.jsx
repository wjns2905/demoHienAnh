import React from 'react';
import { Mic, Headphones, HeartHandshake, ShieldCheck, Sparkles, ArrowRight, Play, Radio, MapPin } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-brand-pale via-white to-[#F8FBFC]">
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-teal-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 -ml-24 w-80 h-80 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top pill tags */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-dark text-white shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                Đề tài dự án CNTT&TT - Nhóm 14
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-900 border border-teal-200">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                Tầng 3 - Tòa A6 - ULIS VNU
              </span>
            </div>

            {/* Slogan highlight */}
            <div className="inline-block">
              <blockquote className="text-sm md:text-base font-semibold text-brand-teal italic border-l-4 border-brand-teal pl-3 py-0.5">
                “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
              </blockquote>
            </div>

            {/* Main title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Không Gian Kết Nối Tâm Lý & Phòng Thu Podcast Cho <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal to-teal-500">Sinh Viên ULIS</span>
            </h1>

            {/* Subtitle / Intro from PDF */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Giải pháp kết hợp mô hình phòng thu podcast hiện đại với không gian lắng nghe, giúp sinh viên Ngoại ngữ giải tỏa áp lực học tập, định hướng tương lai và tìm thấy sự đồng cảm trong cộng đồng.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#studio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-dark via-brand-teal to-teal-600 hover:from-teal-800 hover:to-teal-500 shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <Mic className="w-5 h-5 text-teal-200 animate-pulse" />
                <span>Vào phòng thu ảo</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a
                href="#podcast"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-brand-dark bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:shadow transition-all"
              >
                <Play className="w-4 h-4 text-brand-teal fill-brand-teal" />
                <span>Nghe 4 số Podcast</span>
              </a>

              <button
                onClick={onOpenConfession}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-slate-700 bg-teal-50 hover:bg-teal-100/80 border border-teal-200 transition-all"
              >
                <HeartHandshake className="w-4 h-4 text-brand-teal" />
                <span>Gửi tâm sự ẩn danh</span>
              </button>
            </div>

            {/* Trust factors */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200/80 text-left">
              <div>
                <p className="text-2xl font-bold text-brand-dark">04 Tập</p>
                <p className="text-xs text-slate-500 font-medium">Chủ đề gần gũi thực tế</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-brand-teal">140+</p>
                <p className="text-xs text-slate-500 font-medium">Sinh viên ULIS khảo sát</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-teal-600">100%</p>
                <p className="text-xs text-slate-500 font-medium">Ẩn danh & Bảo mật</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-amber-600">Tòa A6</p>
                <p className="text-xs text-slate-500 font-medium">Phòng thu trực tiếp</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Studio Card & Brand Emblem */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-brand-dark via-[#0d3f57] to-[#082938] text-white p-7 shadow-2xl border border-teal-500/20 overflow-hidden">
                
                {/* Background glow and rings */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-teal-400/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl" />

                {/* Header in Card */}
                <div className="flex items-center justify-between border-b border-teal-500/30 pb-4 mb-6 relative">
                  <div className="flex items-center gap-3">
                    <img 
                      src="/assets/logo.png" 
                      alt="ULIS Connect" 
                      className="w-12 h-12 rounded-xl bg-white/10 p-1 object-contain backdrop-blur-sm"
                      onError={(e) => { e.target.src = "/assets/logo.svg"; }}
                    />
                    <div>
                      <h3 className="font-agbalumo text-xl text-teal-300">ULIS Connect</h3>
                      <p className="text-xs text-teal-100/70">Mô hình phòng thu Podcast</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    <span>ON AIR</span>
                  </div>
                </div>

                {/* Interactive Mic Graphic Box */}
                <div className="relative rounded-2xl bg-black/40 border border-teal-500/20 p-5 mb-6 text-center">
                  <div className="relative inline-flex items-center justify-center p-5 rounded-full bg-gradient-to-tr from-teal-500/20 to-teal-400/5 mb-3 border border-teal-400/30">
                    <Mic className="w-14 h-14 text-teal-300 animate-pulse" />
                    {/* Ripple animation */}
                    <div className="absolute inset-0 rounded-full border border-teal-400/40 animate-ping opacity-25" />
                  </div>
                  
                  <h4 className="text-base font-semibold text-white">Phòng thu số hóa U-Podcast</h4>
                  <p className="text-xs text-teal-100/80 mt-1 max-w-xs mx-auto">
                    Trải nghiệm điều khiển bàn thu âm, đèn On-Air và bộ lọc âm thanh chuẩn studio ngay trên trình duyệt.
                  </p>

                  {/* Sound Wave bars animation */}
                  <div className="flex items-center justify-center gap-1 mt-4 h-8">
                    {[16, 28, 40, 20, 32, 12, 36, 24, 18, 30, 14, 26, 38, 22].map((h, idx) => (
                      <span
                        key={idx}
                        className="w-1 bg-gradient-to-t from-teal-500 to-cyan-300 rounded-full animate-wave"
                        style={{
                          height: `${h}px`,
                          animationDelay: `${idx * 0.1}s`,
                          animationDuration: '1.2s'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Interactive Triggers */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <Headphones className="w-4 h-4 text-teal-400" />
                      <span>4 Tập Podcast chính thức đã sẵn sàng</span>
                    </div>
                    <span className="text-teal-300 font-semibold">Nghe ngay →</span>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-white/5 hover:bg-white/10 p-2.5 rounded-xl border border-white/10 transition-colors">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Hỗ trợ chuyên môn từ Trung tâm UPC & Khoa Tâm lý</span>
                    </div>
                    <span className="text-emerald-300 font-medium">Bảo trợ</span>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-6 pt-4 border-t border-teal-500/20 text-center">
                  <button
                    onClick={onOpenBooking}
                    className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-slate-900 shadow-md transition-all active:scale-98"
                  >
                    Đăng ký trải nghiệm phòng thu A6
                  </button>
                </div>

              </div>

              {/* Float sticker badge */}
              <div className="absolute -bottom-4 -right-4 bg-white p-3 rounded-2xl shadow-xl border border-teal-100 flex items-center gap-3">
                <img 
                  src="/assets/ulis_logo.png" 
                  alt="ULIS" 
                  className="w-9 h-9 object-contain"
                />
                <div>
                  <p className="text-xs font-bold text-brand-dark">ULIS - VNU</p>
                  <p className="text-[10px] text-slate-500">ĐH Ngoại ngữ ĐHQGHN</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
