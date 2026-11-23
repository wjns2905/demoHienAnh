import React from 'react';
import { projectInfo } from '../data/projectData';
import { MapPin, Mail, Phone, Heart, Sparkles, Radio, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-400 text-xs border-t border-slate-800">
      
      {/* Upper Footer: Brand & Quick links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.svg"
                alt="ULIS Connect"
                className="w-12 h-12 rounded-xl p-1 bg-white/10 object-contain"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <div>
                <span className="font-agbalumo text-2xl text-teal-300 block">ULIS Connect</span>
                <span className="text-slate-400 text-xs">U-Podcast Studio & Safe Space</span>
              </div>
            </div>

            <blockquote className="text-sm font-semibold text-teal-200/90 italic border-l-2 border-teal-400 pl-3">
              “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
            </blockquote>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Dự án phòng thu podcast và không gian kết nối tâm lý, hỗ trợ sức khỏe tinh thần và lắng nghe tiếng lòng của sinh viên Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <img
                src="/assets/ulis_logo.png"
                alt="ULIS Logo"
                className="w-10 h-10 object-contain rounded-lg bg-white/5 p-1"
              />
              <div className="text-[11px] text-slate-400">
                <strong className="text-white block font-semibold">Trường Đại học Ngoại ngữ - ĐHQGHN</strong>
                <span>ULIS - VNU University of Languages and International Studies</span>
              </div>
            </div>
          </div>

          {/* Location & Contact (Col 4) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Thông Tin Liên Hệ & Địa Điểm
            </h4>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Phòng thu trực tiếp:</strong>
                  Tầng 3 - Tòa A6, Trường Đại học Ngoại ngữ - ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội).
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Email liên lạc:</strong>
                  <a href={`mailto:${projectInfo.leader.email}`} className="text-teal-300 hover:underline">
                    {projectInfo.leader.email}
                  </a>
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Hotline nhóm trưởng:</strong>
                  <a href={`tel:${projectInfo.leader.phone}`} className="text-teal-300 hover:underline">
                    {projectInfo.leader.phone} (Phùng Lê Hiền Anh)
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Nav & Partner Units (Col 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Liên Kết Nhanh
            </h4>

            <ul className="space-y-2 text-xs">
              <li>
                <a href="#studio" className="hover:text-teal-300 transition-colors">
                  • Mô phỏng phòng thu ảo
                </a>
              </li>
              <li>
                <a href="#podcast" className="hover:text-teal-300 transition-colors">
                  • Kho 4 tập Podcast chính thức
                </a>
              </li>
              <li>
                <a href="#confession" className="hover:text-teal-300 transition-colors">
                  • Hòm thư chia sẻ ẩn danh
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-teal-300 transition-colors">
                  • Đăng ký phòng thu Tòa A6
                </a>
              </li>
              <li>
                <a href="#survey" className="hover:text-teal-300 transition-colors">
                  • Báo cáo khảo sát thực nghiệm
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-teal-300 transition-colors">
                  • Danh sách thành viên Nhóm 14
                </a>
              </li>
              <li>
                <a href="#budget" className="hover:text-teal-300 transition-colors">
                  • Bảng dự toán kinh phí 10.000.000đ
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800/80 bg-black/60 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © 2026 <strong>ULIS Connect</strong>. Đề án môn học Công nghệ thông tin và truyền thông - Nhóm 14.
          </div>

          <div className="flex items-center gap-4">
            <span>Thiết kế nhận diện theo chuẩn Bộ nhận diện ULIS Connect</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-800 hover:bg-teal-500 hover:text-slate-950 text-slate-300 transition-all"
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
