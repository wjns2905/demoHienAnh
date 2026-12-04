import React from 'react';
import { ShieldCheck, HeartHandshake, Sparkles, Mic } from 'lucide-react';
import { benefitsList } from '../data/projectData';

export default function BenefitsSection({ onOpenBookingModal }) {
  const icons = [ShieldCheck, HeartHandshake, Sparkles, Mic];

  return (
    <section
      id="benefits"
      className="py-20 bg-[#EAE2D4]/70 text-[#1F2421] border-t border-[#DCD1BE] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C46036] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#C46036]" />
              GIÁ TRỊ THIẾT THỰC DÀNH CHO BẠN
            </span>
            <h2 className="font-modern font-semibold text-3xl sm:text-4xl text-[#1F2421]">
              Bạn nhận được gì tại đây?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C5852] max-w-md leading-relaxed">
            Bốn mảnh ghép giá trị tạo nên một trạm dừng tinh thần vừa đủ riêng tư để giãi bày, vừa đủ chuyên môn để gỡ rối.
          </p>
        </div>

        {/* 4-Card Modern Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {benefitsList.map((item, idx) => {
            const Icon = icons[idx];
            // Asymmetric 7 / 5 and 5 / 7 Bento Grid
            const colSpan =
              idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

            const cardStyles =
              item.theme === 'dark'
                ? 'bg-[#18271F] text-[#F4EFE6] border-[#2E4337]'
                : item.theme === 'accent'
                ? 'bg-[#C46036] text-[#FAF7F1] border-[#A84D28]'
                : 'bg-[#FAF7F1] text-[#1F2421] border-[#DCD1BE]';

            const iconBg =
              item.theme === 'dark'
                ? 'bg-[#C46036] text-white'
                : item.theme === 'accent'
                ? 'bg-[#18271F] text-[#FAF7F1]'
                : 'bg-[#18271F] text-[#F4EFE6]';

            const tagColor =
              item.theme === 'dark'
                ? 'text-[#E58A5E]'
                : item.theme === 'accent'
                ? 'text-[#FDE4D6]'
                : 'text-[#C46036]';

            const descColor =
              item.theme === 'dark'
                ? 'text-[#D2C8B8]'
                : item.theme === 'accent'
                ? 'text-[#FBF2EB]'
                : 'text-[#4A4640]';

            const pillStyles =
              item.theme === 'dark'
                ? 'bg-white/10 text-[#F4EFE6] border-white/15'
                : item.theme === 'accent'
                ? 'bg-black/20 text-white border-white/20'
                : 'bg-[#EAE2D4] text-[#3E3A35] border-[#DCD1BE]';

            return (
              <div
                key={item.id}
                className={`${colSpan} ${cardStyles} border rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 shadow-editorial`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <span className={`text-[11px] font-mono uppercase tracking-wider font-semibold ${tagColor}`}>
                      {item.tag}
                    </span>
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${iconBg}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-modern font-semibold text-xl sm:text-2xl leading-snug">
                    {item.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed ${descColor}`}>
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-medium border ${pillStyles}`}>
                    {item.highlight}
                  </span>

                  {idx === 3 && onOpenBookingModal && (
                    <button
                      onClick={onOpenBookingModal}
                      className="text-xs font-semibold underline underline-offset-4 text-white hover:text-[#F4EFE6] transition-colors"
                    >
                      Đăng ký trải nghiệm phòng thu →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
