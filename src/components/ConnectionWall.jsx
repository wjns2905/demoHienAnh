import React from 'react';
import { Star, ArrowRight, ShieldCheck, MessageSquareHeart, Sparkles } from 'lucide-react';
import { testimonialsData, impactStatsAfter24h } from '../data/projectData';

function FeedbackNoteCard({ card }) {
  return (
    <div
      className={`relative ${card.noteColor} ${card.rotate} hover:rotate-0 transition-all duration-300 rounded-md p-6 pt-8 shadow-note border border-black/5 flex flex-col justify-between gap-5`}
    >
      {/* Washi Tape Pin at Top Center */}
      <div className="w-16 h-5 washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-1 rounded-xs pointer-events-none" />

      {/* Top Row: 5 Stars + Verification Badge */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-[#C46036]" aria-label="Đánh giá 5 sao">
            {Array.from({ length: card.rating }).map((_, idx) => (
              <Star key={idx} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
              card.isExpert
                ? 'bg-[#18271F] text-[#F4EFE6]'
                : 'bg-white/75 text-[#3E3A35] border border-black/10'
            }`}
          >
            <ShieldCheck className="w-3 h-3 text-[#C46036]" />
            <span>{card.badge}</span>
          </span>
        </div>

        {/* Quote Text */}
        <p className="font-minimal text-sm sm:text-[15px] leading-relaxed text-[#2A2622]">
          {card.quote}
        </p>
      </div>

      {/* Author Signature */}
      <div className="pt-3 border-t border-black/10 flex items-center justify-between">
        <span className="font-modern italic font-semibold text-xs sm:text-sm text-[#3E3A35]">
          — {card.author}
        </span>
      </div>
    </div>
  );
}

export default function ConnectionWall({ onOpenVoiceModal }) {
  const studentCards = testimonialsData.filter((c) => !c.isExpert);
  const expertCards = testimonialsData.filter((c) => c.isExpert);

  return (
    <section
      id="connection-wall"
      className="py-20 sm:py-24 bg-[#F4EFE6] text-[#1F2421] border-t border-[#DCD1BE] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Template Band 4 + Ý kiến.docx Section 5 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C46036] font-semibold">
              <MessageSquareHeart className="w-3.5 h-3.5" />
              <span>SAU NHỮNG SỐ ON AIR, ULISERS VÀ CHUYÊN GIA NÓI GÌ?</span>
            </span>
            <h2 className="font-modern font-bold text-2xl sm:text-3xl lg:text-[34px] uppercase tracking-tight text-[#1F2421]">
              THE CONNECTION WALL: YOU ARE NOT ALONE.
            </h2>
            <p className="text-sm text-[#5C5852]">
              “Bạn không phải người duy nhất đang trải qua những điều đó.” — Bức tường Bưu thiếp Cảm xúc từ sinh viên và đội ngũ chuyên môn.
            </p>
          </div>

          <button
            onClick={onOpenVoiceModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#1F2421] bg-[#FAF7F1] hover:bg-[#18271F] hover:text-[#FAF7F1] border border-[#D4C8B4] transition-all shadow-sm shrink-0 self-start md:self-auto"
          >
            <span>Mình cũng từng như vậy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Row 1: 3 Student Sticky Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {studentCards.map((card) => (
            <FeedbackNoteCard key={card.id} card={card} />
          ))}
        </div>

        {/* Row 2: 2 Wider Expert & Lecturer Postcards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {expertCards.map((card) => (
            <FeedbackNoteCard key={card.id} card={card} />
          ))}
        </div>

        {/* Separate Summary Metrics Block per Ý kiến.docx ("Thiết kế tách khỏi các thẻ trên, để riêng ra") */}
        <div className="bg-[#18271F] text-[#F4EFE6] rounded-3xl p-6 sm:p-9 border border-[#2E4337] shadow-editorial">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-sm">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#E58A5E]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>TỔNG KẾT HIỆU QUẢ LAN TỎA</span>
              </div>
              <h3 className="font-modern font-semibold text-xl sm:text-2xl text-[#FBF7EE]">
                Những con số biết nói sau 24h & 4 số phát sóng
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-1 lg:pl-8 lg:border-l border-white/15">
              {impactStatsAfter24h.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="font-modern font-bold text-3xl sm:text-4xl text-[#E8C59E]">
                    {stat.value}
                  </p>
                  <p className="text-xs font-semibold text-[#FAF7F1]">{stat.label}</p>
                  <p className="text-[11px] text-[#C5BEAF] leading-snug">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
