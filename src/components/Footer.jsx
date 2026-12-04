import React from 'react';
import { MapPin, Phone, Mail, User, ArrowUp, FileText, Download, Disc3 } from 'lucide-react';
import { projectInfo } from '../data/projectData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="bg-[#111A15] text-[#C5BEAF] pt-16 pb-10 relative overflow-hidden border-t border-[#2E4337]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3 Clear Columns per Ý kiến.docx Section 7 + Template Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Identity & Supporting Units (Col 5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="./assets/logo.svg"
                alt="ULIS Connect Logo"
                className="h-11 w-auto object-contain brightness-0 invert"
                onError={(e) => {
                  e.target.src = './assets/logo.png';
                }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-lg text-[#FBF7EE] uppercase tracking-wider">
                    ULIS CONNECT
                  </span>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#C46036]/25 text-[#E58A5E] border border-[#C46036]/40">
                    U-Podcast
                  </span>
                </div>
                <p className="font-serif italic text-xs text-[#E8C59E]">
                  Your Voice, Our Connection.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-xs leading-relaxed">
              <p>
                <strong className="text-[#FAF7F1]">Đơn vị thực hiện:</strong> {projectInfo.group}.
              </p>
              <div>
                <strong className="text-[#FAF7F1] block mb-1">
                  Đơn vị phối hợp & bảo trợ chuyên môn:
                </strong>
                <ul className="space-y-1 text-[#B7B0A1] pl-3 border-l border-[#C46036]/50">
                  {projectInfo.supportUnits.partners.map((unit, idx) => (
                    <li key={idx}>{unit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Column 2: Direct Contact Details (Col 4) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-[#FAF7F1]">
              THÔNG TIN LIÊN LẠC TRỰC TIẾP
            </h4>
            <ul className="space-y-3 text-xs leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E58A5E] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FAF7F1] block">Phòng thu trực tiếp:</strong>
                  {projectInfo.location.offline}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-[#E58A5E] shrink-0" />
                <span>
                  <strong className="text-[#FAF7F1]">Người phụ trách (Nhóm trưởng):</strong>{' '}
                  {projectInfo.leader.name}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E58A5E] shrink-0" />
                <a
                  href="tel:0826464068"
                  className="hover:text-white transition-colors font-mono"
                >
                  Hotline / Zalo: <strong className="text-[#FAF7F1]">0826 464 068</strong>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E58A5E] shrink-0" />
                <a
                  href="mailto:hienanhphungle@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  Email: <strong className="text-[#FAF7F1]">hienanhphungle@gmail.com</strong>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Channels & Official Docs (Col 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-[#FAF7F1]">
              KẾT NỐI CÙNG CHÚNG MÌNH
            </h4>

            {/* Social Links: Facebook, TikTok, Spotify */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#podcast"
                aria-label="Fanpage Facebook ULIS Connect"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#C46036] text-[#F4EFE6] text-xs font-medium transition-colors border border-white/10"
              >
                <span className="font-bold">f</span>
                <span>Fanpage FB</span>
              </a>
              <a
                href="#podcast"
                aria-label="Kênh TikTok U-Podcast"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#C46036] text-[#F4EFE6] text-xs font-medium transition-colors border border-white/10"
              >
                <span className="font-bold">♪</span>
                <span>TikTok U-Podcast</span>
              </a>
              <a
                href="#podcast"
                aria-label="Kênh Spotify U-Podcast"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#1DB954] hover:text-black text-[#F4EFE6] text-xs font-medium transition-colors border border-white/10"
              >
                <Disc3 className="w-3.5 h-3.5" />
                <span>Spotify</span>
              </a>
            </div>

            {/* Original Project Documents quick download */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#E58A5E] block">
                HỒ SƠ ĐỀ ÁN NHÓM 14
              </span>
              <div className="flex flex-col gap-1.5 text-xs">
                <a
                  href="./documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  download
                  className="inline-flex items-center gap-2 text-[#D2C8B8] hover:text-white transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#E58A5E]" />
                  <span>Tải Đề xuất Ý tưởng (PDF)</span>
                </a>
                <a
                  href="./documents/Logo và bộ nhận diện.pptx"
                  download
                  className="inline-flex items-center gap-2 text-[#D2C8B8] hover:text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#E58A5E]" />
                  <span>Tải Bộ nhận diện (PPTX)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Giant Watermark + Scroll To Top matching Template */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-serif italic text-2xl sm:text-4xl lg:text-5xl tracking-[0.06em] text-white/15 select-none uppercase text-center sm:text-left">
            EVERY VOICE MATTERS.
          </p>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-[11px] font-mono text-[#8A8377]">
              © 2026 ULIS Connect • Nhóm 14 CNTT&TT
            </span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C46036] text-[#F4EFE6] border border-white/15 flex items-center justify-center transition-colors"
              aria-label="Lên đầu trang"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
