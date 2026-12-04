import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Mail, ArrowRight, ArrowLeft, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function VoiceBoxModal({ isOpen, onClose, onSubmittedSuccess }) {
  const [formData, setFormData] = useState({
    type: 'Tâm sự',
    topic: 'Học tập',
    content: '',
    identity: 'Ẩn danh',
    nicknameOrName: '',
    email: '',
    consent: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Dynamic 3-step completion progress indicator matching top-right template modal
  const currentStep = isSubmitted
    ? 3
    : formData.content.trim().length > 5
    ? formData.consent
      ? 3
      : 2
    : 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.content.trim() || !formData.consent) return;

    try {
      const saved = JSON.parse(localStorage.getItem('ulis_voicebox_letters') || '[]');
      saved.unshift({ ...formData, createdAt: new Date().toISOString() });
      localStorage.setItem('ulis_voicebox_letters', JSON.stringify(saved));
    } catch (err) {}

    setIsSubmitted(true);
    if (onSubmittedSuccess) onSubmittedSuccess();

    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.55 },
        colors: ['#C46036', '#E8C59E', '#18271F', '#4ADE80'],
      });
    } catch (err) {}
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setFormData({
      type: 'Tâm sự',
      topic: 'Học tập',
      content: '',
      identity: 'Ẩn danh',
      nicknameOrName: '',
      email: '',
      consent: false,
    });
    onClose();
  };

  return (
    <div
      onClick={handleResetAndClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#FAF7F1] text-[#1F2421] border border-[#DCD1BE] rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl grid md:grid-cols-12"
      >
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#EAE2D4]/90 hover:bg-[#18271F] hover:text-white text-[#1F2421] transition-colors"
          aria-label="Đóng biểu mẫu"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Mood Panel: Vintage Studio Microphone Image (matching top-right template modal!) */}
        <div className="hidden md:flex md:col-span-5 relative bg-[#121B16] flex-col justify-between overflow-hidden min-h-[520px]">
          <img
            src="./assets/modal_mic.jpg"
            alt="Micro phòng thu ULIS Connect"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(18,27,22,0.5) 0%, rgba(18,27,22,0.15) 45%, rgba(18,27,22,0.92) 100%)',
            }}
          />

          <div className="relative z-10 p-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 border border-white/15 text-[10px] font-mono uppercase tracking-widest text-[#E58A5E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E14B32] animate-pulse" />
              SAFE & ANONYMOUS
            </span>
          </div>

          <div className="relative z-10 p-6 space-y-2 text-[#F4EFE6]">
            <p className="font-modern italic text-xl leading-snug">
              “Không có cảm xúc nào là nhỏ bé khi bạn cần được sẻ chia.”
            </p>
            <p className="text-[11px] text-[#C5BEAF] flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-[#E58A5E]" />
              <span>Bảo mật danh tính tuyệt đối theo quy trình UPC</span>
            </p>
          </div>
        </div>

        {/* Right Form Panel OR Envelope Thank-You State */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          {isSubmitted ? (
            /* Envelope Drop Animation + Exact Thank You Message matching template + Ý kiến.docx */
            <div className="py-8 sm:py-12 text-center space-y-6 animate-fadeIn">
              {/* Envelope Drop Visual */}
              <div className="relative w-28 h-24 mx-auto flex items-center justify-center">
                <div className="w-24 h-16 rounded-xl bg-[#EAD5AD] border-2 border-[#C8A66A] shadow-editorial flex items-center justify-center animate-letterDrop relative">
                  <Mail className="w-9 h-9 text-[#8E5B2B]" />
                  {/* Green Checkmark Seal */}
                  <span className="w-7 h-7 rounded-full bg-[#3D7A5A] text-white flex items-center justify-center absolute -top-3 -right-2 border-2 border-[#FAF7F1] shadow-sm">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C46036] font-bold block">
                  LÁ THƯ ĐÃ ĐƯỢC BỎ VÀO HÒM THƯ
                </span>
                <h3 className="font-modern font-semibold text-2xl sm:text-3xl text-[#1F2421]">
                  Cảm ơn bạn đã tin tưởng ULIS CONNECT!
                </h3>
                <p className="text-sm text-[#4A4640] leading-relaxed">
                  Chúng mình trân trọng từng câu chuyện bạn gửi đến. Đội ngũ U-Podcast và cố vấn chuyên môn sẽ lắng nghe và đồng hành cùng bạn.
                </p>
              </div>

              <button
                onClick={handleResetAndClose}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại trang chủ</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Header + 3-Step Indicator */}
              <div className="text-center space-y-2 pb-2">
                <h3 className="font-modern font-semibold text-2xl text-[#1F2421]">
                  Gửi tâm sự cùng ULIS Connect
                </h3>
                <p className="text-xs text-[#5C5852]">
                  Điều bạn muốn nói, chúng mình luôn lắng nghe.
                </p>

                {/* Stepper 1 - 2 - 3 matching template */}
                <div className="flex items-center justify-center gap-2 pt-2">
                  {[1, 2, 3].map((step, i) => (
                    <React.Fragment key={step}>
                      <div
                        className={`w-6 h-6 rounded-full text-[11px] font-mono font-bold flex items-center justify-center transition-colors ${
                          currentStep >= step
                            ? 'bg-[#C46036] text-white'
                            : 'bg-[#EAE2D4] text-[#7A746B]'
                        }`}
                      >
                        {step}
                      </div>
                      {i < 2 && (
                        <div
                          className={`w-10 h-0.5 rounded-full transition-colors ${
                            currentStep > step ? 'bg-[#C46036]' : 'bg-[#DDD2C0]'
                          }`}
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* 1. Bạn muốn gửi điều gì? */}
              <div>
                <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                  Bạn muốn gửi điều gì?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Tâm sự', 'Câu hỏi', 'Đề xuất'].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setFormData({ ...formData, type: item })}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all flex items-center justify-center gap-1.5 ${
                        formData.type === item
                          ? 'bg-[#18271F] text-[#F4EFE6] border-[#18271F] shadow-xs'
                          : 'bg-white text-[#4A4640] border-[#DCD1BE] hover:border-[#C46036]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          formData.type === item ? 'bg-[#E58A5E]' : 'bg-[#DCD1BE]'
                        }`}
                      />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Chủ đề */}
              <div>
                <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                  Chủ đề
                </label>
                <select
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs text-[#1F2421] focus:border-[#C46036] focus:outline-none"
                >
                  <option value="Học tập">Học tập</option>
                  <option value="Tình bạn">Tình bạn</option>
                  <option value="Tình cảm">Tình cảm</option>
                  <option value="Gia đình">Gia đình</option>
                  <option value="Tương lai">Tương lai</option>
                  <option value="Khác">Khác</option>
                </select>
              </div>

              {/* 3. Nội dung */}
              <div>
                <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                  Nội dung chia sẻ <span className="text-[#C46036]">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Hãy viết điều bạn muốn nói..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs text-[#1F2421] placeholder:text-[#8E887E] focus:border-[#C46036] focus:outline-none resize-y"
                />
              </div>

              {/* 4. Danh tính + 5. Nickname / Tên */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                    Danh tính
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Ẩn danh', 'Để lại tên'].map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setFormData({ ...formData, identity: opt })}
                        className={`py-2 px-2.5 rounded-xl text-xs font-medium border transition-all ${
                          formData.identity === opt
                            ? 'bg-[#EAE2D4] text-[#1F2421] border-[#C46036] font-semibold'
                            : 'bg-white text-[#5C5852] border-[#DCD1BE]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                    {formData.identity === 'Ẩn danh'
                      ? 'Nickname (không bắt buộc)'
                      : 'Tên của bạn (không bắt buộc)'}
                  </label>
                  <input
                    type="text"
                    placeholder={
                      formData.identity === 'Ẩn danh' ? 'VD: Mây nhỏ K60' : 'VD: Minh Anh'
                    }
                    value={formData.nicknameOrName}
                    onChange={(e) =>
                      setFormData({ ...formData, nicknameOrName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                  />
                </div>
              </div>

              {/* 6. Email không bắt buộc */}
              <div>
                <label className="block text-xs font-semibold text-[#1F2421] mb-1.5">
                  Email (không bắt buộc, nếu cần phản hồi riêng)
                </label>
                <input
                  type="email"
                  placeholder="tenban@vnu.edu.vn"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                />
              </div>

              {/* 7. Đồng ý xử lý nội dung Checkbox */}
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#4A4640] pt-1">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="mt-0.5 rounded border-[#DCD1BE] accent-[#C46036] w-4 h-4 shrink-0"
                />
                <span>
                  Tôi đồng ý với{' '}
                  <span className="text-[#C46036] font-semibold underline">
                    Chính sách bảo mật & xử lý nội dung
                  </span>{' '}
                  của ULIS Connect (giữ bí mật thông tin cá nhân nếu chọn ẩn danh).
                </span>
              </label>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta flex items-center justify-center gap-2 active:scale-98"
              >
                <span>Gửi đi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
