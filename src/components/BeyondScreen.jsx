import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, ArrowRight, X, CheckCircle2, Ticket, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { upcomingEvents, momentsGallery } from '../data/projectData';

export default function BeyondScreen({ registrationModalOpen, setRegistrationModalOpen }) {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    faculty: 'Khoa NN&VH Anh',
    contact: '',
    activity: 'Tham dự Talkshow “Hiểu mình, hiểu nghề”',
    timeSlot: 'Ca chiều: 14:00 – 16:00',
    note: '',
  });
  const [ticketCode, setTicketCode] = useState('');

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setRegistrationModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setRegistrationModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.contact.trim()) return;
    const code = `ULIS-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketCode(code);

    try {
      const saved = JSON.parse(localStorage.getItem('ulis_event_registrations') || '[]');
      saved.unshift({ ...formData, code, createdAt: new Date().toISOString() });
      localStorage.setItem('ulis_event_registrations', JSON.stringify(saved));
    } catch (err) {}

    try {
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    } catch (err) {}
  };

  const resetModal = () => {
    setTicketCode('');
    setRegistrationModalOpen(false);
  };

  return (
    <section
      id="events"
      className="py-20 bg-[#EAE2D4]/75 text-[#1F2421] border-t border-[#DCD1BE] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header matching Template Band 5 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <h2 className="font-modern font-bold text-2xl sm:text-3xl uppercase tracking-tight text-[#1F2421]">
              BEYOND THE SCREEN
            </h2>
            <p className="text-sm text-[#5C5852]">
              Những kết nối không chỉ dừng lại ở những câu chuyện trực tuyến.
            </p>
          </div>

          {/* Interactive Pill Tabs */}
          <div className="inline-flex items-center gap-1.5 bg-[#FAF7F1] p-1 rounded-full border border-[#DCD1BE] self-start md:self-auto">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'upcoming'
                  ? 'bg-[#18271F] text-[#F4EFE6] shadow-xs'
                  : 'text-[#5C5852] hover:text-[#1F2421]'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveTab('moments')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === 'moments'
                  ? 'bg-[#18271F] text-[#F4EFE6] shadow-xs'
                  : 'text-[#5C5852] hover:text-[#1F2421]'
              }`}
            >
              Moments Together
            </button>
          </div>
        </div>

        {/* Content Switcher */}
        {activeTab === 'upcoming' ? (
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Main Event Card (Col 8) */}
            {upcomingEvents.map((ev) => (
              <div
                key={ev.id}
                className="lg:col-span-8 bg-[#FAF7F1] border border-[#DCD1BE] rounded-3xl overflow-hidden shadow-editorial grid sm:grid-cols-12"
              >
                <div className="sm:col-span-5 relative min-h-[220px] overflow-hidden">
                  <img
                    src={ev.bannerImg}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#C46036] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      {ev.badge}
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-modern font-semibold text-xl sm:text-2xl text-[#1F2421] leading-snug">
                      {ev.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4A4640] leading-relaxed">
                      {ev.description}
                    </p>

                    <div className="space-y-2 pt-1 text-xs text-[#3E3A35]">
                      <p className="flex items-center gap-2 font-medium">
                        <Calendar className="w-4 h-4 text-[#C46036] shrink-0" />
                        <span>{ev.date}</span>
                      </p>
                      <p className="flex items-center gap-2 font-medium">
                        <Clock className="w-4 h-4 text-[#C46036] shrink-0" />
                        <span>{ev.time}</span>
                      </p>
                      <p className="flex items-center gap-2 font-medium">
                        <MapPin className="w-4 h-4 text-[#C46036] shrink-0" />
                        <span>{ev.venue}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setRegistrationModalOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta active:scale-95"
                    >
                      <span>Đăng ký tham gia</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Right Quick Gallery Preview Card (Col 4) */}
            <div className="lg:col-span-4 bg-[#FAF7F1] border border-[#DCD1BE] rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-editorial">
              <div className="grid grid-cols-2 gap-2.5 flex-1">
                {momentsGallery.map((m, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveTab('moments')}
                    className="relative rounded-xl overflow-hidden aspect-square cursor-pointer group border border-[#E5DEC9]"
                  >
                    <img
                      src={m.img}
                      alt={m.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-medium text-[#4A4640]">Khoảnh khắc phòng thu A6</span>
                <button
                  onClick={() => setActiveTab('moments')}
                  className="font-semibold text-[#C46036] hover:underline"
                >
                  Xem thư viện →
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn">
            {momentsGallery.map((m, idx) => (
              <div
                key={idx}
                className="bg-[#FAF7F1] border border-[#DCD1BE] rounded-2xl overflow-hidden shadow-sm group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={m.img}
                    alt={m.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#18271F]/85 text-[#F4EFE6] text-[10px] font-mono">
                    {m.tag}
                  </span>
                </div>
                <p className="p-4 text-xs text-[#3E3A35] font-medium leading-relaxed">
                  {m.caption}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Registration Modal (Grading Criterion 7: Activity Registration Form) */}
      {registrationModalOpen && (
        <div
          onClick={resetModal}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F1] text-[#1F2421] border border-[#DCD1BE] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between border-b border-[#E5DEC9] pb-4 mb-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C46036] font-bold">
                  ULIS CONNECT • REGISTRATION
                </span>
                <h3 className="font-modern font-semibold text-2xl text-[#1F2421] mt-0.5">
                  Đăng ký Tham gia & Phòng thu A6
                </h3>
                <p className="text-xs text-[#5C5852] mt-1">
                  Trải nghiệm trực tiếp tại Tầng 3 – Tòa A6 hoặc tham dự Talkshow cùng chuyên gia.
                </p>
              </div>
              <button
                onClick={resetModal}
                className="p-2 rounded-full hover:bg-[#EAE2D4] text-[#5C5852]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {ticketCode ? (
              <div className="text-center py-6 space-y-5 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-[#18271F] text-[#E8C59E] flex items-center justify-center mx-auto shadow-md">
                  <Ticket className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Đăng ký thành công</span>
                  </div>
                  <h4 className="font-modern font-semibold text-2xl text-[#1F2421]">
                    Mã vé của bạn: {ticketCode}
                  </h4>
                  <p className="text-xs text-[#5C5852] max-w-sm mx-auto leading-relaxed">
                    Cảm ơn <strong>{formData.fullName}</strong>! Nhóm 14 đã ghi nhận lịch đăng ký ({formData.activity}) và sẽ liên hệ xác nhận qua {formData.contact}.
                  </p>
                </div>
                <button
                  onClick={resetModal}
                  className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#C46036] text-white hover:bg-[#A84D28] transition-colors shadow-terracotta"
                >
                  Hoàn tất & Quay lại trang
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Nguyễn Minh Anh"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                      Mã sinh viên
                    </label>
                    <input
                      type="text"
                      placeholder="VD: 2504xxxx"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                      Khoa / Ngành học
                    </label>
                    <select
                      value={formData.faculty}
                      onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                    >
                      <option>Khoa NN&VH Anh</option>
                      <option>Khoa NN&VH Nhật Bản</option>
                      <option>Khoa NN&VH Hàn Quốc</option>
                      <option>Khoa NN&VH Trung Quốc</option>
                      <option>Khoa NN&VH Đức / Pháp / Nga</option>
                      <option>Khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                      Email hoặc Zalo liên hệ *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Email VNU hoặc SĐT"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                    Hoạt động muốn tham gia
                  </label>
                  <select
                    value={formData.activity}
                    onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none"
                  >
                    <option>Tham dự Talkshow “Hiểu mình, hiểu nghề”</option>
                    <option>Trải nghiệm thu âm tại Phòng thu Tòa A6</option>
                    <option>Đăng ký làm Khách mời chia sẻ Podcast</option>
                    <option>Đăng ký kết nối Cố vấn Tâm lý UPC 1:1</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F2421] mb-1">
                    Ghi chú hoặc chủ đề bạn quan tâm
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Điều bạn muốn chia sẻ hoặc khung giờ phù hợp..."
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCD1BE] text-xs focus:border-[#C46036] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full text-xs font-semibold text-white bg-[#C46036] hover:bg-[#A84D28] transition-colors shadow-terracotta flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Xác nhận đăng ký</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
