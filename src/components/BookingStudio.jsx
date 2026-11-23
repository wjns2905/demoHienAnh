import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, Ticket, Sparkles, ShieldCheck, Building, Download, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingStudio() {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    major: 'Khoa NN&VH Anh',
    phone: '',
    email: '',
    roleType: 'Khách mời trò chuyện trực tiếp',
    timeSlot: 'Ca chiều: 14:00 - 16:00',
    bookingDate: '2026-11-28',
    notes: ''
  });

  const [bookingPass, setBookingPass] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ticketCode = `ULIS-A6-${Math.floor(1000 + Math.random() * 9000)}`;
    const pass = {
      ...formData,
      ticketCode,
      createdAt: new Date().toLocaleString('vi-VN')
    };
    setBookingPass(pass);

    const savedBookings = JSON.parse(localStorage.getItem('ulis_studio_bookings') || '[]');
    savedBookings.unshift(pass);
    localStorage.setItem('ulis_studio_bookings', JSON.stringify(savedBookings));

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err) {}
  };

  const handleReset = () => {
    setBookingPass(null);
    setFormData({
      name: '',
      studentId: '',
      major: 'Khoa NN&VH Anh',
      phone: '',
      email: '',
      roleType: 'Khách mời trò chuyện trực tiếp',
      timeSlot: 'Ca chiều: 14:00 - 16:00',
      bookingDate: '2026-11-28',
      notes: ''
    });
  };

  return (
    <section id="booking" className="py-24 bg-[#0E0F12] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-400 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <Building className="w-3.5 h-3.5" />
            <span>PHYSICAL STUDIO BOOKING</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            ĐĂNG KÝ TRẢI NGHIỆM PHÒNG THU TÒA A6
          </h2>
          <p className="mt-3 text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
            Phòng thu đặt tại <strong className="text-pink-300">Tầng 3 - Tòa A6 - Trường ĐH Ngoại ngữ - ĐHQGHN</strong>. Dành cho sinh viên muốn trải nghiệm không gian thu âm chuyên nghiệp, trò chuyện cùng chuyên gia hoặc giãi bày câu chuyện cá nhân.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Info: Studio guidelines & perks (Col 5) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#131418] text-white p-7 sm:p-9 shadow-voxen border border-white/15 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-white uppercase tracking-tight">Phòng Thu U-Podcast A6</h3>
                  <p className="text-xs text-slate-400">Không gian an toàn • Thấu hiểu • Đồng cảm</p>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300 leading-relaxed font-sans">
                    <strong className="block text-white font-semibold">Địa chỉ phòng thu:</strong>
                    Tầng 3 - Tòa nhà A6, Trường Đại học Ngoại ngữ - ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300 leading-relaxed font-sans">
                    <strong className="block text-white font-semibold">Khung giờ hoạt động:</strong>
                    Ca sáng: 09:00 - 11:00 | Ca chiều: 14:00 - 16:00 (Thứ 3, Thứ 5 & Thứ 7 hàng tuần).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-300 leading-relaxed font-sans">
                    <strong className="block text-white font-semibold">Bảo mật & Quyền riêng tư:</strong>
                    Tất cả nội dung chia sẻ đều tuân thủ nguyên tắc bảo mật thông tin theo tiêu chuẩn của Trung tâm UPC.
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <p className="text-xs font-mono font-bold text-pink-300 uppercase">Quy trình đón tiếp tại Tòa A6:</p>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  1. Xuất trình thẻ sinh viên hoặc mã vé điện tử tại phòng trực Tòa A6.<br />
                  2. Ekip Nhóm 14 đón tiếp, hướng dẫn sử dụng tai nghe và micro.<br />
                  3. Thưởng thức trà nhẹ và bắt đầu buổi ghi âm / trò chuyện.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Đề án CNTT&TT • Nhóm 14</span>
              <span className="text-pink-400">100% Miễn phí</span>
            </div>
          </div>

          {/* Right Form / Pass Generator (Col 7) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#131418] border border-white/15 p-7 sm:p-9 shadow-voxen">
            
            {!bookingPass ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-heading font-bold text-lg text-white uppercase tracking-tight">
                    Điền Thông Tin Đăng Ký
                  </h3>
                  <span className="text-[11px] font-mono text-pink-400 bg-pink-500/10 border border-pink-500/20 px-2.5 py-0.5 rounded-full">
                    MẪU TRỰC TUYẾN
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Họ và tên sinh viên *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Mã số sinh viên (MSSV) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="2404xxxx"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Khoa / Ngành học
                    </label>
                    <select
                      value={formData.major}
                      onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1B20] border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none"
                    >
                      <option value="Khoa NN&VH Anh">Khoa NN&VH Anh</option>
                      <option value="Khoa NN&VH Trung Quốc">Khoa NN&VH Trung Quốc</option>
                      <option value="Khoa NN&VH Nhật Bản">Khoa NN&VH Nhật Bản</option>
                      <option value="Khoa NN&VH Hàn Quốc">Khoa NN&VH Hàn Quốc</option>
                      <option value="Khoa NN&VH Đức">Khoa NN&VH Đức</option>
                      <option value="Khoa NN&VH Pháp">Khoa NN&VH Pháp</option>
                      <option value="Khoa NN&VH Nga">Khoa NN&VH Nga</option>
                      <option value="Bộ môn NN&VH Ả Rập">Bộ môn NN&VH Ả Rập</option>
                      <option value="Bộ môn NN&VH Đông Nam Á">Bộ môn NN&VH Đông Nam Á</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Số điện thoại liên hệ *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="09xxxxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Ngày muốn tham gia *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.bookingDate}
                      onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1B20] border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Khung giờ đăng ký
                    </label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A1B20] border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none"
                    >
                      <option value="Ca sáng: 09:00 - 11:00">Ca sáng: 09:00 - 11:00</option>
                      <option value="Ca chiều: 14:00 - 16:00">Ca chiều: 14:00 - 16:00</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-300 mb-1">
                    Ghi chú hoặc chủ đề bạn muốn trò chuyện
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ví dụ: Em muốn chia sẻ về áp lực học tập năm nhất và trải nghiệm phòng thu cách âm..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-pink-300 via-rose-300 to-white hover:from-white hover:to-pink-200 transition-all shadow-pink-glow uppercase tracking-wider"
                >
                  Xác nhận đăng ký & Xuất vé điện tử
                </button>
              </form>
            ) : (
              /* Electronic Boarding Pass Ticket */
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                      Đăng Ký Thành Công!
                    </h3>
                  </div>
                  <button
                    onClick={handleReset}
                    className="text-xs font-mono text-pink-400 hover:text-white underline"
                  >
                    + Đăng ký lượt khác
                  </button>
                </div>

                {/* Aesthetic Boarding Pass Ticket Card */}
                <div className="relative rounded-2xl bg-gradient-to-br from-[#1B1C24] via-[#16171D] to-[#22101E] border border-pink-500/30 p-6 sm:p-7 shadow-voxen overflow-hidden">
                  
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <img src="/assets/logo.svg" alt="ULIS" className="w-8 h-8 object-contain" />
                      <div>
                        <p className="font-heading font-bold text-sm text-white uppercase tracking-wider">ULIS STUDIO PASS</p>
                        <p className="text-[10px] text-pink-300 font-mono">TÒA A6 • ĐẠI HỌC NGOẠI NGỮ</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-slate-400 block">MÃ VÉ</span>
                      <span className="text-sm font-mono font-bold text-pink-400">{bookingPass.ticketCode}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 text-xs">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Người tham gia</span>
                      <span className="font-semibold text-white">{bookingPass.name}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">MSSV</span>
                      <span className="font-mono text-slate-200">{bookingPass.studentId}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Khoa / Ngành</span>
                      <span className="text-slate-200">{bookingPass.major}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Ngày ghi âm</span>
                      <span className="font-mono text-pink-300 font-semibold">{bookingPass.bookingDate}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Khung giờ</span>
                      <span className="text-slate-200">{bookingPass.timeSlot}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase">Vị trí</span>
                      <span className="text-white font-mono">PHÒNG A6-301</span>
                    </div>
                  </div>

                  {/* Simulated Barcode */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div className="flex gap-1 h-7 items-center">
                      {[2, 4, 1, 3, 2, 5, 1, 2, 4, 2, 3, 1, 4, 2, 3, 1, 5, 2].map((w, idx) => (
                        <span key={idx} className="bg-white/70 h-full rounded-xs" style={{ width: `${w * 1.5}px` }} />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">ELECTRONIC PASS VERIFIED</span>
                  </div>

                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-3 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-center gap-2"
                  >
                    <Printer className="w-4 h-4 text-pink-400" />
                    <span>In vé / Lưu PDF</span>
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
