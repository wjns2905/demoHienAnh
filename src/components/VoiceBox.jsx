import React from 'react';
import { Lock, ArrowRight, Mail } from 'lucide-react';

export default function VoiceBox({ onOpenVoiceModal, submittedCount }) {
  return (
    <section
      id="voice-box"
      className="py-20 sm:py-24 bg-[#F4EFE6] text-[#1F2421] border-t border-[#DCD1BE] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Cozy Olive Mailbox Illustration matching Template Bottom-Left */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm w-full">
              <img
                src="./assets/voicebox_mailbox.jpg"
                alt="Hòm thư lắng nghe ULIS Connect"
                className="w-full h-auto object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_88%)]"
              />
              {submittedCount > 0 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#18271F] text-[#F4EFE6] text-[11px] font-medium shadow-md flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E58A5E]" />
                  <span>Đã nhận {86 + submittedCount} lá thư từ ULISers</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Intro & CTA Card matching Template + Ý kiến.docx Section 6 */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#C46036] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#C46036]" />
                <span>THE VOICE BOX</span>
              </span>

              <h2 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-tight text-[#1F2421]">
                HÒM THƯ LẮNG NGHE
              </h2>

              <p className="font-serif italic text-lg sm:text-xl text-[#3E3A35]">
                Điều bạn muốn nói, chúng mình sẵn sàng lắng nghe.
              </p>

              <p className="text-sm text-[#4A4640] leading-relaxed max-w-xl">
                Nơi mọi tâm sự đều sẵn sàng được lắng nghe. Đừng ngần ngại chia sẻ bất cứ điều gì đang khiến mình băn khoăn, một câu hỏi chưa có lời giải đáp hay một đề xuất nhỏ – mọi điều đều có thể bắt đầu một cuộc trò chuyện ý nghĩa.
              </p>
            </div>

            {/* Dark Forest Green Highlight Banner inside Voice Box (matching template!) */}
            <div className="bg-[#18271F] text-[#F4EFE6] rounded-2xl p-5 sm:p-6 border border-[#2E4337] shadow-editorial max-w-xl space-y-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#E58A5E]" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-[#FAF7F1]">
                    YOUR VOICE MATTERS
                  </h3>
                  <p className="text-xs text-[#D2C8B8]">
                    Mọi chia sẻ đều được trân trọng, chọn lọc bảo mật và đồng hành bởi chuyên gia.
                  </p>
                </div>
              </div>
            </div>

            {/* Primary CTA Button + Privacy Lock Note */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={onOpenVoiceModal}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta active:scale-95"
              >
                <span>Gửi tâm sự ngay</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 text-xs text-[#5C5852] font-medium">
                <Lock className="w-3.5 h-3.5 text-[#18271F]" />
                <span>Có thể gửi ẩn danh 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
