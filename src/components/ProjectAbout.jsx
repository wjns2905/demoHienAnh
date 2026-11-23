import React, { useState } from 'react';
import { projectInfo, projectMilestones } from '../data/projectData';
import { Users, GraduationCap, Phone, Mail, ChevronRight, Building, FileText, Presentation, Download, FolderGit2 } from 'lucide-react';

export default function ProjectAbout() {
  const [showFullTimeline, setShowFullTimeline] = useState(false);

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-200/80">
            <Users className="w-3.5 h-3.5 text-brand-rose" />
            <span>Đơn vị tổ chức & Đội ngũ thực hiện</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Về Dự Án & Nhóm 14 - U-Podcast
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Dự án được khởi xướng và triển khai bởi các bạn sinh viên liên khoa Trường Đại học Ngoại ngữ - ĐHQGHN, chung một khát khao lắng nghe và sẻ chia.
          </p>
        </div>

        {/* Executive Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#180914] via-[#2A0E20] to-[#4D1236] text-white p-7 sm:p-10 shadow-elevated mb-14 relative overflow-hidden border border-rose-500/20">
          <div className="absolute right-0 top-0 w-80 h-80 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-rose-200">
                  Lớp: Công nghệ thông tin và truyền thông
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-slate-950 text-xs font-bold">
                  Nhóm 14 - U-Podcast
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight">
                {projectInfo.fullName}
              </h3>

              <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed max-w-2xl">
                Dưới sự bảo trợ của Ban Giám hiệu Trường ĐH Ngoại ngữ - ĐHQGHN, Trung tâm UPC và Khoa Tâm lý - Giáo dục khai phóng, dự án kiến tạo nhịp cầu sẻ chia bền vững cho cộng đồng sinh viên trường U.
              </p>

              <div className="pt-1 flex flex-wrap gap-4 text-xs text-rose-200">
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-rose-400" />
                  Đại học Ngoại ngữ - ĐHQGHN
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-rose-400" />
                  Địa điểm: Tầng 3 - Tòa A6
                </span>
              </div>
            </div>

            {/* Team Leader Card */}
            <div className="md:col-span-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-rose to-brand-pink text-white font-black text-xl flex items-center justify-center mx-auto shadow-clean">
                HA
              </div>
              <div>
                <span className="text-[10px] font-bold text-rose-300 uppercase tracking-widest block font-mono">
                  TRƯỞNG NHÓM • QUẢN LÝ DỰ ÁN
                </span>
                <h4 className="text-lg font-bold text-white">Phùng Lê Hiền Anh</h4>
                <p className="text-xs text-rose-100">Khoa Ngôn ngữ & Văn hóa Anh</p>
              </div>

              <div className="pt-2 border-t border-white/15 space-y-1 text-xs text-rose-200 font-mono">
                <a href={`mailto:${projectInfo.leader.email}`} className="flex items-center justify-center gap-1.5 hover:text-white">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{projectInfo.leader.email}</span>
                </a>
                <a href={`tel:${projectInfo.leader.phone}`} className="flex items-center justify-center gap-1.5 hover:text-white">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{projectInfo.leader.phone}</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Dedicated Document Archive Section (2 Official Project Files) */}
        <div className="mb-16 p-7 sm:p-9 rounded-3xl bg-gradient-to-r from-[#FFF5F8] via-white to-[#FFF0F5] border border-rose-200/90 shadow-clean">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-rose-100">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-brand-pink" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-rose font-mono">
                  HỒ SƠ & TÀI LIỆU DỰ ÁN (THƯ MỤC "TÀI LIỆU")
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Tài Liệu Gốc Đề Án & Bộ Nhận Diện Thương Hiệu
              </h3>
              <p className="text-xs text-slate-500">
                Lưu trữ nguyên vẹn 2 tài liệu chuẩn bị sẵn của Nhóm 14 trong thư mục <code className="bg-rose-100/70 text-brand-rose px-2 py-0.5 rounded font-mono text-[11px]">Tài liệu/</code>
              </p>
            </div>
            <span className="text-[11px] font-semibold text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 self-start md:self-auto font-mono">
              2 TẬP TIN CHÍNH THỨC
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            
            {/* File 1: De Xuat Y Tuong PDF */}
            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-minimal hover:shadow-clean transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-brand-rose flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      [Nhóm 14] Đề xuất Ý tưởng .pdf
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">874 KB • Định dạng Adobe PDF</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 uppercase">
                  Bản Đề Án
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Văn bản đề xuất toàn diện: căn cứ thực tiễn, phân tích 140+ mẫu khảo sát, nội dung 4 tập podcast, quy trình bảo trợ của UPC & Khoa Tâm lý, và bảng dự toán 10.000.000đ.
              </p>

              <div className="pt-2 border-t border-rose-100/70 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">Vị trí: /Tài liệu/</span>
                <a
                  href="/documents/[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  download="[Nhóm 14] Đề xuất Ý tưởng .pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-brand-rose to-brand-pink hover:opacity-95 shadow-minimal transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PDF</span>
                </a>
              </div>
            </div>

            {/* File 2: Logo va Bo Nhan Dien PPTX */}
            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-minimal hover:shadow-clean transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-brand-pink flex items-center justify-center shrink-0">
                    <Presentation className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      Logo và bộ nhận diện.pptx
                    </h4>
                    <span className="text-[10px] text-slate-400 font-mono">420 KB • MS PowerPoint Presentation</span>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 uppercase">
                  Brand Kit
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Bộ nhận diện thương hiệu hoàn chỉnh: triết lý logo ULIS Connect, hệ thống font Agbalumo & Be Vietnam Pro, bảng màu, mockups không gian phòng thu và slogan chính thức.
              </p>

              <div className="pt-2 border-t border-rose-100/70 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">Vị trí: /Tài liệu/</span>
                <a
                  href="/documents/Logo và bộ nhận diện.pptx"
                  download="Logo và bộ nhận diện.pptx"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-brand-rose to-brand-pink hover:opacity-95 shadow-minimal transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Tải bản PPTX</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* 7 Team Members */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-rose-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Các Thành Viên Thực Hiện (Nhóm 14)
              </h3>
              <p className="text-xs text-slate-500">7 thành viên phối hợp liên khoa CNTT-TT & các chuyên ngành Ngoại ngữ</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-50 text-rose-800 font-mono border border-rose-200/70">
              07 THÀNH VIÊN
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectInfo.members.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-white border border-rose-100 hover:border-brand-pink/60 p-5 shadow-minimal hover:shadow-clean transition-all duration-200 space-y-3 group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-brand-rose font-mono font-bold flex items-center justify-center text-xs group-hover:bg-brand-rose group-hover:text-white transition-colors">
                    0{member.stt}
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-slate-400">
                    MSV: {member.id}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-rose transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{member.major}</p>
                </div>

                <div className="pt-2 border-t border-rose-100/70">
                  <span className="text-[11px] font-semibold text-brand-pink block">
                    {member.role}
                  </span>
                  <a
                    href={`tel:${member.phone}`}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-700 mt-1 font-mono"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cooperating Units */}
        <div className="rounded-3xl bg-rose-50/40 border border-rose-100/90 p-7 sm:p-9 shadow-minimal mb-16">
          <h3 className="text-base font-bold text-slate-900 mb-6 text-center">
            Mạng Lưới Đơn Vị Phối Hợp & Bảo Trợ Chuyên Môn
          </h3>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-brand-rose uppercase tracking-wider block font-mono">
                Chủ Quản & Pháp Lý
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trường Đại học Ngoại ngữ - ĐHQGHN, Phòng Quản trị Nguồn lực (QTNL), Phòng Thanh tra & Pháp chế.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-brand-pink uppercase tracking-wider block font-mono">
                Cố Vấn Tâm Lý & Đào Tạo
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trung tâm Tư vấn & Phát triển cá nhân (UPC), Khoa Tâm lý - Giáo dục khai phóng, Phòng ĐT&NH.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-rose-100 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-rose-700 uppercase tracking-wider block font-mono">
                Truyền Thông & Cộng Đồng
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Đoàn TNCS HCM - Hội Sinh viên ULIS, ULIS TV, CLB Bồ câu trường U, CLB Chăm sóc sức khỏe tâm lý UHC.
              </p>
            </div>
          </div>
        </div>

        {/* 16-Step Timeline */}
        <div className="rounded-3xl bg-white border border-rose-100/90 p-7 sm:p-9 shadow-clean">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-rose-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Lộ Trình Triển Khai 16 Bước Chi Tiết (Action Roadmap)
              </h3>
              <p className="text-xs text-slate-500">Kế hoạch triển khai từ khảo sát đến hoàn thiện (20/9 - 20/11)</p>
            </div>
            <button
              onClick={() => setShowFullTimeline(!showFullTimeline)}
              className="text-xs font-semibold text-brand-pink hover:underline flex items-center gap-1"
            >
              <span>{showFullTimeline ? 'Thu gọn' : 'Xem toàn bộ 16 bước'}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showFullTimeline ? 'rotate-90' : ''}`} />
            </button>
          </div>

          <div className="space-y-2.5">
            {(showFullTimeline ? projectMilestones : projectMilestones.slice(0, 6)).map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-rose-50/40 hover:bg-rose-50/80 border border-rose-100 transition-colors text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-rose-100 text-brand-rose font-mono font-bold flex items-center justify-center text-[10px] shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{m.task}</strong>
                    <span className="text-[11px] text-slate-500">{m.phase} • Đơn vị: {m.unit}</span>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-rose-800 font-semibold shrink-0 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                  {m.date}
                </span>
              </div>
            ))}
          </div>

          {!showFullTimeline && (
            <div className="text-center pt-4">
              <button
                onClick={() => setShowFullTimeline(true)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-brand-pink bg-rose-50 hover:bg-rose-100 transition-colors border border-rose-200"
              >
                Hiển thị tiếp 10 bước tiếp theo →
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
