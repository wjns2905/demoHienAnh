import React, { useState } from 'react';
import { projectInfo, projectMilestones } from '../data/projectData';
import { Users, FileText, Download, CheckCircle, ExternalLink, Calendar, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export default function ProjectAbout() {
  const [showAllMilestones, setShowAllMilestones] = useState(false);

  const displayedMilestones = showAllMilestones 
    ? projectMilestones 
    : projectMilestones.slice(0, 6);

  return (
    <section id="about" className="py-24 bg-[#FFFFFF] relative overflow-hidden border-t border-rose-100/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (VOXEN Style) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200/60 text-rose-600 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>PROJECT & TEAM 14 U-PODCAST</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase">
            VỀ ĐỀ ÁN & ĐỘI NGŨ THỰC HIỆN
          </h2>
          <p className="mt-3 text-slate-500 text-xs sm:text-sm font-sans leading-relaxed">
            Dự án do sinh viên liên khoa Trường Đại học Ngoại ngữ – ĐHQGHN khởi xướng dưới sự bảo trợ chuyên môn của Trung tâm UPC và Khoa Tâm lý – GD Khai phóng.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* DEDICATED PROJECT DOCUMENT ARCHIVE (THƯ MỤC "TÀI LIỆU")                   */}
        {/* ========================================================================= */}
        <div className="voxen-card p-6 sm:p-9 border border-rose-200 bg-gradient-to-r from-[#FFF5F8] to-[#FFF0F5] shadow-sm mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-rose-200/60 gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold text-rose-600 uppercase tracking-widest block">
                ✦ HỒ SƠ & TÀI LIỆU DỰ ÁN (THƯ MỤC "TÀI LIỆU")
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-900 uppercase tracking-tight mt-1">
                Tài Liệu Gốc Đề Án & Bộ Nhận Diện Thương Hiệu
              </h3>
              <p className="text-xs text-slate-600 mt-1 font-sans">
                Lưu trữ nguyên vẹn 2 tài liệu chuẩn bị sẵn của Nhóm 14 trong thư mục <code className="text-rose-600 font-mono font-bold bg-white/80 px-1.5 py-0.5 rounded border border-rose-200">Tài liệu/</code>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                2 TẬP TIN CHÍNH THỨC
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            
            {/* Document 1: Proposal PDF */}
            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col justify-between space-y-4 hover:border-rose-300 hover:shadow-md transition-all">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-rose-500" />
                  </div>
                  <span className="font-heading font-bold text-sm text-slate-900 uppercase tracking-tight">
                    [Nhóm 14] Đề xuất Ý tưởng .pdf
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Văn bản đề xuất toàn diện: căn cứ thực tiễn, phân tích 140+ mẫu khảo sát, nội dung 4 tập podcast, quy trình bảo trợ của UPC & Khoa Tâm lý, và bảng dự toán 10.000.000đ.
                </p>
                <p className="text-[11px] font-mono text-slate-400">
                  Vị trí: <span className="text-slate-700 font-medium">/Tài liệu/[Nhóm 14] Đề xuất Ý tưởng .pdf</span> (874 KB)
                </p>
              </div>

              <div className="pt-3 border-t border-rose-100/60 flex gap-2">
                <a
                  href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  download
                  className="flex-1 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PDF</span>
                </a>
                <a
                  href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 transition-colors flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Document 2: Brand Identity PPTX */}
            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-sm flex flex-col justify-between space-y-4 hover:border-rose-300 hover:shadow-md transition-all">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-pink-50 border border-pink-100 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-pink-500" />
                  </div>
                  <span className="font-heading font-bold text-sm text-slate-900 uppercase tracking-tight">
                    Logo và bộ nhận diện.pptx
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Bộ nhận diện thương hiệu hoàn chỉnh: triết lý logo ULIS Connect, hệ thống font Agbalumo & Be Vietnam Pro, bảng màu, mockups không gian phòng thu và slogan chính thức.
                </p>
                <p className="text-[11px] font-mono text-slate-400">
                  Vị trí: <span className="text-slate-700 font-medium">/Tài liệu/Logo và bộ nhận diện.pptx</span> (421 KB)
                </p>
              </div>

              <div className="pt-3 border-t border-rose-100/60 flex gap-2">
                <a
                  href="/documents/Logo và bộ nhận diện.pptx"
                  download
                  className="flex-1 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PPTX</span>
                </a>
                <a
                  href="/documents/Logo và bộ nhận diện.pptx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 transition-colors flex items-center justify-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Team 14 Roster */}
        <div className="mb-16">
          <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-8">
            <div>
              <span className="text-[10px] font-mono text-rose-600 uppercase tracking-widest block font-bold">ROSTER</span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 uppercase tracking-tight">
                CÁC THÀNH VIÊN THỰC HIỆN (NHÓM 14)
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500">07 THÀNH VIÊN</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectInfo.members.map((m) => (
              <div 
                key={m.stt} 
                className={`p-5 rounded-2xl border transition-all ${
                  m.role.includes('Trưởng nhóm') 
                    ? 'bg-gradient-to-br from-[#FFF0F5] to-[#FFE4EE] border-rose-300 shadow-sm' 
                    : 'bg-white border-rose-100/80 shadow-sm hover:border-rose-200 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="text-rose-600 font-bold">0{m.stt}</span>
                  <span className="text-slate-400">{m.id}</span>
                </div>
                <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 uppercase tracking-tight">
                  {m.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{m.major}</p>
                <div className="pt-3 mt-3 border-t border-rose-100/60">
                  <span className="text-[11px] font-mono text-rose-600 block font-semibold">{m.role}</span>
                  <span className="text-[10px] font-mono text-slate-400">{m.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advisory Units */}
        <div className="mb-16 voxen-card p-6 sm:p-8 border border-rose-100 bg-white shadow-sm">
          <h4 className="font-heading font-bold text-base text-slate-900 uppercase tracking-tight pb-3 border-b border-rose-100 mb-4">
            Mạng Lưới Đơn Vị Phối Hợp & Bảo Trợ Chuyên Môn
          </h4>
          <div className="grid sm:grid-cols-3 gap-6 text-xs font-sans">
            <div>
              <strong className="block text-rose-600 font-mono uppercase mb-1">Chủ Quản & Pháp Lý:</strong>
              <p className="text-slate-600 leading-relaxed">
                Trường Đại học Ngoại ngữ - ĐHQGHN, Phòng Quản trị Nguồn lực (QTNL), Phòng Thanh tra & Pháp chế.
              </p>
            </div>
            <div>
              <strong className="block text-rose-600 font-mono uppercase mb-1">Cố Vấn Tâm Lý & Đào Tạo:</strong>
              <p className="text-slate-600 leading-relaxed">
                Trung tâm Tư vấn & Phát triển cá nhân (UPC), Khoa Tâm lý - Giáo dục khai phóng, Phòng ĐT&NH.
              </p>
            </div>
            <div>
              <strong className="block text-rose-600 font-mono uppercase mb-1">Truyền Thông & Cộng Đồng:</strong>
              <p className="text-slate-600 leading-relaxed">
                Đoàn TNCS HCM - Hội Sinh viên ULIS, ULIS TV, CLB Bồ câu trường U, CLB Chăm sóc sức khỏe tâm lý UHC.
              </p>
            </div>
          </div>
        </div>

        {/* 16-Step Action Roadmap */}
        <div className="voxen-card p-6 sm:p-8 border border-rose-100 bg-white shadow-sm">
          <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-6">
            <div>
              <h4 className="font-heading font-bold text-base text-slate-900 uppercase tracking-tight">
                Lộ Trình Triển Khai 16 Bước Chi Tiết (Action Roadmap)
              </h4>
              <p className="text-xs text-slate-500 font-sans mt-0.5">
                Kế hoạch thực hiện từ khảo sát đến hoàn thiện (20/09 - 20/11)
              </p>
            </div>
            <button
              onClick={() => setShowAllMilestones(!showAllMilestones)}
              className="text-xs font-mono text-rose-600 hover:text-rose-800 underline font-medium"
            >
              {showAllMilestones ? 'Thu gọn' : 'Xem toàn bộ 16 bước →'}
            </button>
          </div>

          <div className="space-y-2.5">
            {displayedMilestones.map((m, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-rose-50/40 border border-rose-100/70 text-xs gap-2 hover:bg-rose-50/80 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 font-mono text-[10px] flex items-center justify-center shrink-0 font-bold">
                    {idx + 1}
                  </span>
                  <div>
                    <span className="font-medium text-slate-900">{m.task}</span>
                    <span className="text-[11px] text-slate-500 block font-mono">{m.phase} • {m.unit}</span>
                  </div>
                </div>
                <span className="font-mono text-slate-500 sm:text-right shrink-0">{m.date}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
