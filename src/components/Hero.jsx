import React from 'react';
import { Mic, HeartHandshake, ArrowRight, Play } from 'lucide-react';

export default function Hero({ onOpenBooking, onOpenConfession }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32 bg-gradient-to-b from-[#FCD9E7] via-[#FDF0F5] to-[#FFFFFF]">
      {/* Ambient Pink Glow Orbs - Deeper & Richer Gradient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-rose-400/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[550px] h-[550px] bg-pink-400/22 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-rose-300/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Big Editorial Headline & Narrative Description (Matching Demo Mẫu) */}
        <div className="text-center max-w-4xl mx-auto mb-10 space-y-4 sm:space-y-5">
          
          {/* Centered Brand Logo (To lên 30%) */}
          <div className="flex justify-center mb-1 sm:mb-2">
            <img 
              src="/assets/logo.svg" 
              alt="ULIS Connect Logo" 
              className="h-[84px] sm:h-[105px] md:h-[125px] lg:h-[130px] w-auto object-contain transition-transform duration-300 hover:scale-105 select-none"
              onError={(e) => { e.target.src = "/assets/logo.png"; }}
            />
          </div>

          <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-medium tracking-tight text-slate-900 leading-[1.28] sm:leading-[1.22] transition-all">
            <span className="block">Nơi tiếng nói được lắng nghe</span>
            <span className="block mt-1 sm:mt-1.5 text-[#1E0E18]">Nơi câu chuyện tìm thấy điểm tựa</span>
          </h1>
          
          <p className="text-xs sm:text-sm md:text-base text-slate-600 max-w-xl lg:max-w-2xl mx-auto leading-relaxed font-sans sm:font-normal [text-wrap:balance]">
            ULIS Connect – trạm dừng chân của những thanh âm tuổi trẻ tại ULIS, nơi gom góp tâm sự, gỡ rối băn khoăn và tiếp thêm động lực trên hành trình chinh phục những ước mơ ở đại học.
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
              onClick={onOpenConfession}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-rose-950 bg-white hover:bg-rose-50 hover:text-rose-900 transition-all border border-rose-200/80 shadow-minimal active:scale-98"
            >
              <HeartHandshake className="w-4 h-4 text-rose-500" />
              <span>Gửi hòm thư tâm sự</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 hover:opacity-95 transition-all shadow-pink-glow active:scale-98"
            >
              <Mic className="w-4 h-4 text-white" />
              <span>Trải nghiệm phòng thu A6</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>

        {/* Minimalist Key Numerical Metrics Bar (VOXEN High-End Style) */}
        <div className="mt-14 pt-10 border-t border-rose-200/60 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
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
