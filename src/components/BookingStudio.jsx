import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, Ticket, X, Sparkles, User, Mail, Phone, ShieldCheck, Building } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BookingStudio({ isOpen, onClose }) {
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

    // Save to local storage for persistence
    const savedBookings = JSON.parse(localStorage.getItem('ulis_studio_bookings') || '[]');
    savedBookings.unshift(pass);
    localStorage.setItem('ulis_studio_bookings', JSON.stringify(savedBookings));

    try {
      confetti({
        particleCount: 100,
        spread: 70,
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
    <section id="booking" className="py-20 bg-gradient-to-b from-teal-50/40 via-white to-[#F8FBFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building className="w-3.5 h-3.5 text-teal-600" />
            <span>Đăng ký tham gia thực tế (Offline Studio Booking)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Đăng Ký Trải Nghiệm Phòng Thu Tòa A6
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Phòng thu đặt tại <strong className="text-brand-teal">Tầng 3 - Tòa A6 - Trường ĐH Ngoại ngữ - ĐHQGHN</strong>. Dành cho sinh viên muốn trải nghiệm không gian thu âm chuyên nghiệp, trò chuyện cùng chuyên gia hoặc giãi bày câu chuyện của chính mình.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Info: Studio guidelines & perks (Col 5) */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-brand-dark to-[#0f3d54] text-white p-7 sm:p-9 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-400/20 border border-teal-300/30 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-teal-300" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Phòng Thu U-Podcast A6</h3>
                  <p className="text-xs text-teal-200">Không gian an toàn • Thấu hiểu • Đồng cảm</p>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <strong className="block text-white font-semibold">Địa chỉ phòng thu:</strong>
                    Tầng 3 - Tòa nhà A6, Trường Đại học Ngoại ngữ - ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <strong className="block text-white font-semibold">Thời lượng mỗi ca:</strong>
                    2 giờ/ca (Tối đa 4 người/ca theo đúng đề xuất kinh phí dự án).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-teal-300 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <strong className="block text-white font-semibold">Quyền riêng tư tuyệt đối:</strong>
                    Mọi buổi trò chuyện cá nhân hoặc ghi âm đều được tôn trọng bản quyền hình ảnh và bảo mật danh tính.
                  </div>
                </div>
              </div>

              {/* Tea & snacks perk */}
              <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs text-teal-100 space-y-1.5">
                <strong className="text-white block font-semibold">☕ Tiệc trà nhẹ & Quà lưu niệm:</strong>
                <p>Khách mời và người tham gia được phục vụ bánh ngọt, nước uống và nhận huy hiệu kỉ niệm của ULIS Connect.</p>
              </div>

            </div>

            {/* Direct contact footer */}
            <div className="pt-6 mt-6 border-t border-white/15 text-xs text-teal-200/90 space-y-1">
              <p>Trưởng nhóm phụ trách: <strong>Phùng Lê Hiền Anh</strong></p>
              <p>Hotline hỗ trợ: <strong className="text-white">0826464068</strong> | Email: <strong className="text-white">hienanhphungle@gmail.com</strong></p>
            </div>

          </div>

          {/* Right Form or Booking Pass (Col 7) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-9 shadow-lg flex flex-col justify-center">
            
            {bookingPass ? (
              /* Success Booking Pass Modal/Card */
              <div className="text-center space-y-6 py-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8" />
                </div>

                <div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    Đăng Ký Thành Công
                  </span>
                  <h3 className="text-2xl font-bold text-brand-dark mt-2">
                    Vé Trải Nghiệm Phòng Thu ULIS Connect
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Mã xác nhận đặt chỗ điện tử đã được kích hoạt
                  </p>
                </div>

                {/* Ticket Pass Preview */}
                <div className="max-w-md mx-auto p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-teal-500/30 text-left space-y-4 shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="font-agbalumo text-teal-300 text-lg">ULIS Connect Pass</span>
                    <span className="font-mono text-xs text-amber-300 font-bold px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40">
                      {bookingPass.ticketCode}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Người đăng ký:</span>
                      <strong className="text-white">{bookingPass.name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Mã sinh viên:</span>
                      <strong className="text-teal-300 font-mono">{bookingPass.studentId}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Ngày hẹn:</span>
                      <strong className="text-white">{bookingPass.bookingDate}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Khung giờ:</span>
                      <strong className="text-white">{bookingPass.timeSlot}</strong>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800 text-[11px] text-teal-200">
                    <span>Vai trò: <strong>{bookingPass.roleType}</strong></span>
                  </div>

                  <div className="text-[10px] text-slate-400 italic text-center pt-1">
                    Địa điểm: Tầng 3 - Tòa A6 Trường Đại học Ngoại ngữ - ĐHQGHN
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200"
                  >
                    Đăng ký ca khác
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-dark hover:bg-brand-teal shadow"
                  >
                    In thẻ / Lưu PDF
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Họ và tên của bạn:</label>
                    <input
                      type="text"
                      required
                      placeholder="VD: Phùng Lê Hiền Anh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mã sinh viên ULIS:</label>
                    <input
                      type="text"
                      required
                      placeholder="VD: 25040456"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Số điện thoại liên hệ:</label>
                    <input
                      type="tel"
                      required
                      placeholder="VD: 0826464068"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email nhận thư xác nhận:</label>
                    <input
                      type="email"
                      required
                      placeholder="VD: uliser@vnu.edu.vn"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Ngành học / Khoa:</label>
                    <select
                      value={formData.major}
                      onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    >
                      <option value="Khoa NN&VH Anh">Khoa NN&VH Anh</option>
                      <option value="Khoa NN&VH Đức">Khoa NN&VH Đức</option>
                      <option value="Khoa NN&VH Nhật Bản">Khoa NN&VH Nhật Bản</option>
                      <option value="Khoa NN&VH Trung">Khoa NN&VH Trung</option>
                      <option value="Khoa NN&VH Hàn Quốc">Khoa NN&VH Hàn Quốc</option>
                      <option value="Khoa NN&VH Pháp">Khoa NN&VH Pháp</option>
                      <option value="Lớp CNTT-TT">Lớp CNTT và Truyền thông</option>
                      <option value="Khoa khác">Khác</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mục đích tham gia:</label>
                    <select
                      value={formData.roleType}
                      onChange={(e) => setFormData({ ...formData, roleType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    >
                      <option value="Khách mời trò chuyện trực tiếp">Khách mời trò chuyện thu âm trực tiếp</option>
                      <option value="Trải nghiệm phòng thu & thư giãn">Trải nghiệm không gian & nghe thử phòng thu</option>
                      <option value="Tư vấn tâm lý 1-1 kín đáo">Tư vấn tâm lý 1-1 cùng chuyên gia UPC</option>
                      <option value="Hỗ trợ kỹ thuật / hậu cần">Đăng ký tham gia hỗ trợ ekip Nhóm 14</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Ngày mong muốn ghé Tòa A6:</label>
                    <input
                      type="date"
                      required
                      value={formData.bookingDate}
                      onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Khung giờ trải nghiệm (2 giờ):</label>
                    <select
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                    >
                      <option value="Ca sáng: 09:00 - 11:00">Ca sáng: 09:00 - 11:00</option>
                      <option value="Ca chiều: 14:00 - 16:00">Ca chiều: 14:00 - 16:00</option>
                      <option value="Ca tối: 17:30 - 19:30">Ca tối: 17:30 - 19:30</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Ghi chú hoặc mong muốn đặc biệt (nếu có):</label>
                  <textarea
                    rows={2}
                    placeholder="VD: Mình muốn chia sẻ về kinh nghiệm vượt qua kỳ thi B1 hoặc cần một không gian thật yên tĩnh..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-dark to-brand-teal hover:opacity-95 shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all"
                >
                  <Ticket className="w-4 h-4" />
                  <span>Xác nhận đăng ký và xuất vé điện tử</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
