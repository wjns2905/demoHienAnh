import React, { useState } from 'react';
import { projectInfo, projectMilestones } from '../data/projectData';
import { Users, FileText, Download, CheckCircle, ExternalLink, Calendar, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export default function ProjectAbout() {
  const [showAllMilestones, setShowAllMilestones] = useState(false);

  const displayedMilestones = showAllMilestones 
    ? projectMilestones 
    : projectMilestones.slice(0, 6);

  return (
    <section id="about" className="py-24 bg-[#0B0C0E] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (VOXEN Style) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-400 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>PROJECT & TEAM 14 U-PODCAST</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            VỀ ĐỀ ÁN & ĐỘI NGŨ THỰC HIỆN
          </h2>
          <p className="mt-3 text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
            Dự án do sinh viên liên khoa Trường Đại học Ngoại ngữ – ĐHQGHN khởi xướng dưới sự bảo trợ chuyên môn của Trung tâm UPC và Khoa Tâm lý – GD Khai phóng.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* DEDICATED PROJECT DOCUMENT ARCHIVE (THƯ MỤC "TÀI LIỆU")                   */}
        {/* ========================================================================= */}
        <div className="voxen-card p-6 sm:p-9 border border-pink-500/30 bg-gradient-to-r from-[#171822] to-[#1F1320] shadow-voxen mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold text-pink-400 uppercase tracking-widest block">
                ✦ HỒ SƠ & TÀI LIỆU DỰ ÁN (THƯ MỤC "TÀI LIỆU")
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-white uppercase tracking-tight mt-1">
                Tài Liệu Gốc Đề Án & Bộ Nhận Diện Thương Hiệu
              </h3>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                Lưu trữ nguyên vẹn 2 tài liệu chuẩn bị sẵn của Nhóm 14 trong thư mục <code className="text-pink-300 font-mono">Tài liệu/</code>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                2 TẬP TIN CHÍNH THỨC
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            
            {/* Document 1: Proposal PDF */}
            <div className="p-5 rounded-2xl bg-[#0F1014] border border-white/10 flex flex-col justify-between space-y-4 hover:border-pink-500/40 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-rose-400" />
                  <span className="font-heading font-bold text-sm text-white uppercase tracking-tight">
                    [Nhóm 14] Đề xuất Ý tưởng .pdf
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Văn bản đề xuất toàn diện: căn cứ thực tiễn, phân tích 140+ mẫu khảo sát, nội dung 4 tập podcast, quy trình bảo trợ của UPC & Khoa Tâm lý, và bảng dự toán 10.000.000đ.
                </p>
                <p className="text-[11px] font-mono text-slate-500">
                  Vị trí: <span className="text-slate-300">/Tài liệu/[Nhóm 14] Đề xuất Ý tưởng .pdf</span> (874 KB)
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 flex gap-2">
                <a
                  href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  download
                  className="flex-1 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-pink-300 to-rose-300 hover:from-white hover:to-pink-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PDF</span>
                </a>
                <a
                  href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Document 2: Brand Identity PPTX */}
            <div className="p-5 rounded-2xl bg-[#0F1014] border border-white/10 flex flex-col justify-between space-y-4 hover:border-pink-500/40 transition-colors">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-pink-400" />
                  <span className="font-heading font-bold text-sm text-white uppercase tracking-tight">
                    Logo và bộ nhận diện.pptx
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Bộ nhận diện thương hiệu hoàn chỉnh: triết lý logo ULIS Connect, hệ thống font Agbalumo & Be Vietnam Pro, bảng màu, mockups không gian phòng thu và slogan chính thức.
                </p>
                <p className="text-[11px] font-mono text-slate-500">
                  Vị trí: <span className="text-slate-300">/Tài liệu/Logo và bộ nhận diện.pptx</span> (421 KB)
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 flex gap-2">
                <a
                  href="/documents/Logo và bộ nhận diện.pptx"
                  download
                  className="flex-1 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-pink-300 to-rose-300 hover:from-white hover:to-pink-200 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PPTX</span>
                </a>
                <a
                  href="/documents/Logo và bộ nhận diện.pptx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Team 14 Roster */}
        <div className="mb-16">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-8">
            <div>
              <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest block">ROSTER</span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white uppercase tracking-tight">
                CÁC THÀNH VIÊN THỰC HIỆN (NHÓM 14)
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400">07 THÀNH VIÊN</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectInfo.members.map((m) => (
              <div 
                key={m.stt} 
                className={`p-5 rounded-2xl border transition-all ${
                  m.role.includes('Trưởng nhóm') 
                    ? 'bg-gradient-to-br from-[#1E1F2A] to-[#261020] border-pink-500/40 shadow-voxen' 
                    : 'bg-[#131418] border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-pink-400 font-bold">0{m.stt}</span>
                  <span className="text-slate-500">{m.id}</span>
                </div>
                <h4 className="font-heading font-bold text-sm sm:text-base text-white uppercase tracking-tight">
                  {m.name}
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">{m.major}</p>
                <div className="pt-3 mt-3 border-t border-white/5">
                  <span className="text-[11px] font-mono text-pink-300 block font-semibold">{m.role}</span>
                  <span className="text-[10px] font-mono text-slate-500">{m.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Units */}
        <div className="mb-16 voxen-card p-6 sm:p-8 border border-white/10 bg-[#131418]">
          <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight pb-3 border-b border-white/10 mb-4">
            Mạng Lưới Đơn Vị Phối Hợp & Bảo Trợ Chuyên Môn
          </h4>
          <div className="grid sm:grid-cols-3 gap-6 text-xs font-sans">
            <div>
              <strong className="block text-pink-400 font-mono uppercase mb-1">Chủ Quản & Pháp Lý:</strong>
              <p className="text-slate-300 leading-relaxed">
                Trường Đại học Ngoại ngữ - ĐHQGHN, Phòng Quản trị Nguồn lực (QTNL), Phòng Thanh tra & Pháp chế.
              </p>
            </div>
            <div>
              <strong className="block text-pink-400 font-mono uppercase mb-1">Cố Vấn Tâm Lý & Đào Tạo:</strong>
              <p className="text-slate-300 leading-relaxed">
                Trung tâm Tư vấn & Phát triển cá nhân (UPC), Khoa Tâm lý - Giáo dục khai phóng, Phòng ĐT&NH.
              </p>
            </div>
            <div>
              <strong className="block text-pink-400 font-mono uppercase mb-1">Truyền Thông & Cộng Đồng:</strong>
              <p className="text-slate-300 leading-relaxed">
                Đoàn TNCS HCM - Hội Sinh viên ULIS, ULIS TV, CLB Bồ câu trường U, CLB Chăm sóc sức khỏe tâm lý UHC.
              </p>
            </div>
          </div>
        </div>

        {/* 16-Step Action Roadmap */}
        <div className="voxen-card p-6 sm:p-8 border border-white/10 bg-[#131418]">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <div>
              <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                Lộ Trình Triển Khai 16 Bước Chi Tiết (Action Roadmap)
              </h4>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Kế hoạch thực hiện từ khảo sát đến hoàn thiện (20/09 - 20/11)
              </p>
            </div>
            <button
              onClick={() => setShowAllMilestones(!showAllMilestones)}
              className="text-xs font-mono text-pink-400 hover:text-white underline"
            >
              {showAllMilestones ? 'Thu gọn' : 'Xem toàn bộ 16 bước →'}
            </button>
          </div>

          <div className="space-y-2.5">
            {displayedMilestones.map((m, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 text-xs gap-2">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-pink-500/15 text-pink-300 font-mono text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="font-medium text-white">{m.task}</span>
                    <span className="text-[11px] text-slate-400 block font-mono">{m.phase} • {m.unit}</span>
                  </div>
                </div>
                <span className="font-mono text-slate-400 sm:text-right shrink-0">{m.date}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
