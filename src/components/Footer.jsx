import React, { useState } from 'react';
import { projectInfo } from '../data/projectData';
import { MapPin, Mail, Phone, ArrowUp, Send, Check } from 'lucide-react';

export default function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
        setSubscribed(false);
      }, 4000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#120710] text-slate-400 text-xs border-t border-rose-900/40">
      
      {/* Top Banner: Never Miss an Episode (VOXEN style) */}
      <div className="border-b border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Không Bỏ Lỡ Số Phát Sóng Nào Của ULIS Connect
              </h3>
              <p className="text-xs text-slate-400">
                Nhận thông báo khi có tập Podcast mới, lịch phòng thu A6 và các buổi tư vấn tâm lý học đường.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md w-full">
              <input
                type="text"
                placeholder="Nhập email sinh viên (@vnu.edu.vn)..."
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-400 transition-colors font-mono"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 hover:opacity-95 text-white font-bold text-xs shrink-0 transition-transform active:scale-95 flex items-center gap-1.5 shadow-xs"
              >
                {subscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Đã nhận!</span>
                  </>
                ) : (
                  <>
                    <span>Đăng ký</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info (Col 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.svg"
                alt="ULIS Connect"
                className="w-10 h-10 rounded-xl p-1.5 bg-white/95 object-contain shadow-sm border border-white/20"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <div>
                <span className="font-agbalumo text-xl text-rose-300 block">ULIS Connect</span>
                <span className="text-slate-400 text-[11px] font-mono">U-PODCAST STUDIO & SAFE SPACE</span>
              </div>
            </div>

            <blockquote className="text-xs font-semibold text-rose-200/90 italic border-l-2 border-brand-pink pl-3">
              “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
            </blockquote>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Dự án phòng thu podcast và không gian kết nối tâm lý, hỗ trợ sức khỏe tinh thần và lắng nghe tiếng lòng của sinh viên Trường Đại học Ngoại ngữ - Đại học Quốc gia Hà Nội.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <img
                src="/assets/ulis_logo.png"
                alt="ULIS Logo"
                className="w-9 h-9 object-contain rounded-lg bg-white/5 p-1"
              />
              <div className="text-[11px] text-slate-400">
                <strong className="text-white block font-semibold">Trường Đại học Ngoại ngữ - ĐHQGHN</strong>
                <span>ULIS - VNU University of Languages and International Studies</span>
              </div>
            </div>
          </div>

          {/* Contact (Col 4) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              THÔNG TIN LIÊN HỆ & ĐỊA ĐIỂM
            </h4>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong className="text-white block">Phòng thu trực tiếp:</strong>
                  Tầng 3 - Tòa A6, Trường Đại học Ngoại ngữ - ĐHQGHN (Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội).
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Email liên lạc:</strong>
                  <a href={`mailto:${projectInfo.leader.email}`} className="text-rose-300 hover:underline font-mono">
                    {projectInfo.leader.email}
                  </a>
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white block">Hotline nhóm trưởng:</strong>
                  <a href={`tel:${projectInfo.leader.phone}`} className="text-rose-300 hover:underline font-mono">
                    {projectInfo.leader.phone} ({projectInfo.leader.name})
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Navigation (Col 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              ĐIỀU HƯỚNG NHANH
            </h4>

            <ul className="space-y-2 pt-1 text-xs">
              <li>
                <a href="#studio" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Mô phỏng phòng thu ảo
                </a>
              </li>
              <li>
                <a href="#podcast" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Kho 4 tập Podcast chính thức
                </a>
              </li>
              <li>
                <a href="#confession" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Hòm thư chia sẻ ẩn danh
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Đăng ký phòng thu Tòa A6
                </a>
              </li>
              <li>
                <a href="#survey" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Báo cáo khảo sát thực nghiệm
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Danh sách thành viên & Tài liệu
                </a>
              </li>
              <li>
                <a href="#budget" className="hover:text-rose-300 transition-colors flex items-center gap-1.5">
                  <span className="text-rose-500">•</span> Bảng dự toán kinh phí 10.000.000đ
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© 2026 ULIS Connect. Đề án môn học Công nghệ thông tin và truyền thông – Nhóm 14.</p>
          
          <div className="flex items-center gap-4">
            <span className="text-rose-400 font-medium">Thiết kế theo chuẩn VOXEN & Modern Pink Gradient</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
              title="Cuộn lên đầu trang"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
