import React, { useState } from 'react';
import { projectInfo, projectMilestones } from '../data/projectData';
import { Users, GraduationCap, Phone, Mail, ChevronRight, Building } from 'lucide-react';

export default function ProjectAbout() {
  const [showFullTimeline, setShowFullTimeline] = useState(false);

  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-teal-200/80">
            <Users className="w-3.5 h-3.5 text-teal-600" />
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
        <div className="rounded-3xl bg-gradient-to-r from-brand-dark via-brand-navy to-brand-teal text-white p-7 sm:p-10 shadow-elevated mb-14 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold text-teal-200">
                  Lớp: Công nghệ thông tin và truyền thông
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-bold">
                  Nhóm 14 - U-Podcast
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight">
                {projectInfo.fullName}
              </h3>

              <p className="text-xs sm:text-sm text-teal-100/90 leading-relaxed max-w-2xl">
                Dưới sự bảo trợ của Ban Giám hiệu Trường ĐH Ngoại ngữ - ĐHQGHN, Trung tâm UPC và Khoa Tâm lý - Giáo dục khai phóng, dự án kiến tạo nhịp cầu sẻ chia bền vững cho cộng đồng sinh viên trường U.
              </p>

              <div className="pt-1 flex flex-wrap gap-4 text-xs text-teal-200">
                <span className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-teal-300" />
                  Đại học Ngoại ngữ - ĐHQGHN
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-teal-300" />
                  Địa điểm: Tầng 3 - Tòa A6
                </span>
              </div>
            </div>

            {/* Team Leader Card */}
            <div className="md:col-span-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-teal-400 text-slate-950 font-black text-xl flex items-center justify-center mx-auto shadow-clean">
                HA
              </div>
              <div>
                <span className="text-[10px] font-bold text-teal-300 uppercase tracking-widest block font-mono">
                  TRƯỞNG NHÓM • QUẢN LÝ DỰ ÁN
                </span>
                <h4 className="text-lg font-bold text-white">Phùng Lê Hiền Anh</h4>
                <p className="text-xs text-teal-100">Khoa Ngôn ngữ & Văn hóa Anh</p>
              </div>

              <div className="pt-2 border-t border-white/15 space-y-1 text-xs text-teal-200 font-mono">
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

        {/* 7 Team Members */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Các Thành Viên Thực Hiện (Nhóm 14)
              </h3>
              <p className="text-xs text-slate-500">7 thành viên phối hợp liên khoa CNTT-TT & các chuyên ngành Ngoại ngữ</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono">
              07 THÀNH VIÊN
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projectInfo.members.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-white border border-slate-200/80 hover:border-teal-400/60 p-5 shadow-minimal hover:shadow-clean transition-all duration-200 space-y-3 group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 font-mono font-bold flex items-center justify-center text-xs group-hover:bg-brand-navy group-hover:text-white transition-colors">
                    0{member.stt}
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-slate-400">
                    MSV: {member.id}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-navy transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{member.major}</p>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-brand-teal block">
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
        <div className="rounded-3xl bg-slate-50/70 border border-slate-200/80 p-7 sm:p-9 shadow-minimal mb-16">
          <h3 className="text-base font-bold text-slate-900 mb-6 text-center">
            Mạng Lưới Đơn Vị Phối Hợp & Bảo Trợ Chuyên Môn
          </h3>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-brand-navy uppercase tracking-wider block font-mono">
                Chủ Quản & Pháp Lý
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trường Đại học Ngoại ngữ - ĐHQGHN, Phòng Quản trị Nguồn lực (QTNL), Phòng Thanh tra & Pháp chế.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-brand-teal uppercase tracking-wider block font-mono">
                Cố Vấn Tâm Lý & Đào Tạo
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trung tâm Tư vấn & Phát triển cá nhân (UPC), Khoa Tâm lý - Giáo dục khai phóng, Phòng ĐT&NH.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-minimal space-y-1.5">
              <strong className="text-xs font-bold text-sky-700 uppercase tracking-wider block font-mono">
                Truyền Thông & Cộng Đồng
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Đoàn TNCS HCM - Hội Sinh viên ULIS, ULIS TV, CLB Bồ câu trường U, CLB Chăm sóc sức khỏe tâm lý UHC.
              </p>
            </div>
          </div>
        </div>

        {/* 16-Step Timeline */}
        <div className="rounded-3xl bg-white border border-slate-200/80 p-7 sm:p-9 shadow-clean">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Lộ Trình Triển Khai 16 Bước Chi Tiết (Action Roadmap)
              </h3>
              <p className="text-xs text-slate-500">Kế hoạch triển khai từ khảo sát đến hoàn thiện (20/9 - 20/11)</p>
            </div>
            <button
              onClick={() => setShowFullTimeline(!showFullTimeline)}
              className="text-xs font-semibold text-brand-teal hover:underline flex items-center gap-1"
            >
              <span>{showFullTimeline ? 'Thu gọn' : 'Xem toàn bộ 16 bước'}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showFullTimeline ? 'rotate-90' : ''}`} />
            </button>
          </div>

          <div className="space-y-2.5">
            {(showFullTimeline ? projectMilestones : projectMilestones.slice(0, 6)).map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/70 border border-slate-200/60 transition-colors text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-200 text-slate-800 font-mono font-bold flex items-center justify-center text-[10px] shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{m.task}</strong>
                    <span className="text-[11px] text-slate-500">{m.phase} • Đơn vị: {m.unit}</span>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-teal-800 font-semibold shrink-0 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200/60">
                  {m.date}
                </span>
              </div>
            ))}
          </div>

          {!showFullTimeline && (
            <div className="text-center pt-4">
              <button
                onClick={() => setShowFullTimeline(true)}
                className="px-4 py-2 rounded-full text-xs font-semibold text-brand-teal bg-teal-50 hover:bg-teal-100 transition-colors"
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
