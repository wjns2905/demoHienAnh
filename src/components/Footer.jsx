import React, { useState } from 'react';
import { Mic, Radio, HeartHandshake, Calendar, Mail, Phone, MapPin, Send, Disc3, Headphones, ArrowUp } from 'lucide-react';

export default function Footer({ onOpenBooking, onOpenConfession }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07080A] text-slate-400 border-t border-white/10 pt-16 pb-12 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Newsletter Row (VOXEN Style) */}
        <div className="pb-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-white uppercase tracking-tight">
              Never Miss an Episode
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Đăng ký nhận thông báo khi có số podcast mới và lịch hoạt động phòng thu Tòa A6.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md w-full">
            <input
              type="email"
              required
              placeholder="nhap.email.sinhvien@vnu.edu.vn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-xs focus:border-pink-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full text-xs font-bold text-slate-950 bg-gradient-to-r from-pink-300 via-rose-300 to-white hover:from-white hover:to-pink-200 transition-all shrink-0"
            >
              {subscribed ? 'Đã đăng ký!' : 'Subscribe'}
            </button>
          </form>
        </div>

        {/* Middle Multi-column Links */}
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 border-b border-white/10">
          
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 p-1.5 border border-white/15 flex items-center justify-center">
                <img src="/assets/logo.svg" alt="ULIS Connect" className="w-full h-full object-contain" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-white uppercase tracking-tight">ULIS CONNECT</span>
                <p className="text-[10px] text-pink-400 font-mono">U-PODCAST • ĐỀ ÁN NHÓM 14</p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Ứng dụng mô hình phòng thu Podcast trong xây dựng không gian kết nối tâm lý, lắng nghe ý kiến và chia sẻ tâm sự cho sinh viên Trường Đại học Ngoại ngữ – ĐHQGHN.
            </p>

            <blockquote className="text-xs italic text-pink-300 font-medium">
              “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
            </blockquote>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-3">
              ĐIỀU HƯỚNG
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#studio" className="hover:text-pink-400 transition-colors">Phòng thu A6</a></li>
              <li><a href="#episodes" className="hover:text-pink-400 transition-colors">4 Số Podcast</a></li>
              <li><a href="#genres" className="hover:text-pink-400 transition-colors">Chuyên mục</a></li>
              <li><a href="#confession" className="hover:text-pink-400 transition-colors">Hòm thư tâm sự</a></li>
              <li><a href="#booking" className="hover:text-pink-400 transition-colors">Đăng ký phòng thu</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-3">
              HỒ SƠ ĐỀ ÁN
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-pink-400 transition-colors">Đội ngũ Nhóm 14</a></li>
              <li><a href="#survey" className="hover:text-pink-400 transition-colors">Khảo sát 140+ SV</a></li>
              <li><a href="#budget" className="hover:text-pink-400 transition-colors">Dự toán 10.000.000đ</a></li>
              <li><a href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf" download className="hover:text-pink-400 transition-colors">Tải bản Đề án PDF</a></li>
              <li><a href="/documents/Logo và bộ nhận diện.pptx" download className="hover:text-pink-400 transition-colors">Tải Bộ nhận diện PPTX</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white mb-3">
              ĐỊA CHỈ PHÒNG THU
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-pink-400 shrink-0 mt-0.5" />
                <span>Tầng 3 - Tòa A6, ĐH Ngoại ngữ - ĐHQGHN</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <span>hienanhphungle@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <span>0826464068</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            © 2026 ULIS Connect. Nhóm 14 – Lớp Công nghệ thông tin và truyền thông.
          </div>

          <div className="flex items-center gap-4">
            <span>Bảo trợ: UPC & Khoa Tâm lý ULIS</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              title="Lên đầu trang"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
