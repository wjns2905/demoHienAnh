import React, { useState } from 'react';
import { projectInfo, projectMilestones } from '../data/projectData';
import { Users, GraduationCap, Award, Phone, Mail, CheckCircle2, ChevronRight, Building, Heart, Sparkles } from 'lucide-react';

export default function ProjectAbout() {
  const [showFullTimeline, setShowFullTimeline] = useState(false);

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="w-3.5 h-3.5 text-teal-600" />
            <span>Đơn vị tổ chức & Đội ngũ thực hiện</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Về Dự Án & Nhóm 14 - U-Podcast
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Dự án được khởi xướng và triển khai bởi các bạn sinh viên năng động đến từ nhiều khoa ngôn ngữ khác nhau của Trường Đại học Ngoại ngữ - ĐHQGHN, chung một khát khao lắng nghe và sẻ chia.
          </p>
        </div>

        {/* Team Leader & Organization Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-brand-dark via-[#0f445e] to-brand-teal text-white p-7 sm:p-10 shadow-xl mb-14 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="md:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-teal-200">
                  Lớp: Công nghệ thông tin và truyền thông
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-900 text-xs font-bold">
                  Nhóm 14 - U-Podcast
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {projectInfo.fullName}
              </h3>

              <p className="text-sm text-teal-100 leading-relaxed max-w-2xl">
                Dưới sự bảo trợ của Ban Giám hiệu Trường ĐH Ngoại ngữ - ĐHQGHN, Trung tâm UPC và Khoa Tâm lý - Giáo dục khai phóng, dự án kiến tạo nhịp cầu sẻ chia bền vững cho hàng nghìn sinh viên trường U.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs text-teal-200">
                <span className="flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-teal-300" />
                  Đại học Ngoại ngữ - ĐHQGHN
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-teal-300" />
                  Địa điểm: Tầng 3 - Tòa A6
                </span>
              </div>
            </div>

            {/* Team Leader Spotlight Card */}
            <div className="md:col-span-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-center space-y-3">
              <div className="w-20 h-20 rounded-full bg-teal-400 text-slate-900 font-extrabold text-2xl flex items-center justify-center mx-auto shadow-md">
                HA
              </div>
              <div>
                <span className="text-[11px] font-semibold text-teal-300 uppercase tracking-wider block">
                  Trưởng nhóm - Quản lý dự án
                </span>
                <h4 className="text-xl font-bold text-white">Phùng Lê Hiền Anh</h4>
                <p className="text-xs text-teal-100">Khoa Ngôn ngữ & Văn hóa Anh</p>
              </div>

              <div className="pt-2 border-t border-white/15 space-y-1 text-xs text-teal-200">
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

        {/* 7 Team Members Grid */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
            <div>
              <h3 className="text-xl font-extrabold text-brand-dark">
                Các Thành Viên Thực Hiện (Nhóm 14)
              </h3>
              <p className="text-xs text-slate-500">7 thành viên phối hợp liên khoa CNTT-TT & các chuyên ngành Ngoại ngữ</p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-teal-50 text-brand-teal border border-teal-200">
              07 Thành viên
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {projectInfo.members.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-teal-300 p-5 shadow-sm hover:shadow-md transition-all space-y-3 group"
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-brand-light text-brand-teal font-bold flex items-center justify-center text-sm group-hover:bg-brand-dark group-hover:text-white transition-colors">
                    0{member.stt}
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-slate-400 group-hover:text-teal-600 transition-colors">
                    MSV: {member.id}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-brand-dark transition-colors">
                    {member.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">{member.major}</p>
                </div>

                <div className="pt-2 border-t border-slate-200/80">
                  <span className="text-[11px] font-semibold text-brand-teal block">
                    {member.role}
                  </span>
                  <a
                    href={`tel:${member.phone}`}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-700 mt-1"
                  >
                    <Phone className="w-3 h-3" />
                    <span>{member.phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cooperating & Supporting Units */}
        <div className="rounded-3xl bg-[#F8FBFC] border border-slate-200 p-7 sm:p-9 shadow-md mb-16">
          <h3 className="text-lg font-bold text-brand-dark mb-6 text-center">
            Mạng Lưới Đơn Vị Phối Hợp & Bảo Trợ Chuyên Môn
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Unit 1 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <strong className="text-xs font-bold text-brand-dark uppercase tracking-wider block">
                Đơn vị Chủ quản & Pháp lý
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trường Đại học Ngoại ngữ - ĐHQGHN, Phòng Quản trị Nguồn lực (QTNL), Phòng Thanh tra & Pháp chế.
              </p>
            </div>

            {/* Unit 2 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <strong className="text-xs font-bold text-brand-teal uppercase tracking-wider block">
                Cố vấn Tâm lý & Đào tạo
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Trung tâm Tư vấn & Phát triển cá nhân (UPC), Khoa Tâm lý - Giáo dục khai phóng, Phòng Đào tạo & Người học (ĐT&NH).
              </p>
            </div>

            {/* Unit 3 */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <strong className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                Truyền thông & Đồng hành
              </strong>
              <p className="text-xs text-slate-600 leading-relaxed">
                Đoàn TNCS HCM - Hội Sinh viên ULIS, ULIS TV, CLB Bồ câu trường U, CLB Chăm sóc sức khỏe tâm lý UHC.
              </p>
            </div>

          </div>
        </div>

        {/* 16-Step Project Implementation Timeline */}
        <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-md">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
            <div>
              <h3 className="text-lg font-bold text-brand-dark">
                Lộ Trình Triển Khai 16 Bước Chi Tiết (Kế hoạch hành động)
              </h3>
              <p className="text-xs text-slate-500">Từ giai đoạn khảo sát, sản xuất đến bàn giao chính thức (20/9 - 20/11)</p>
            </div>
            <button
              onClick={() => setShowFullTimeline(!showFullTimeline)}
              className="text-xs font-semibold text-brand-teal hover:underline flex items-center gap-1"
            >
              <span>{showFullTimeline ? 'Thu gọn' : 'Xem toàn bộ 16 bước'}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showFullTimeline ? 'rotate-90' : ''}`} />
            </button>
          </div>

          <div className="space-y-3">
            {(showFullTimeline ? projectMilestones : projectMilestones.slice(0, 6)).map((m, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-teal-50/50 border border-slate-200/80 transition-colors text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-teal-100 text-teal-800 font-bold flex items-center justify-center text-[11px] shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">{m.task}</strong>
                    <span className="text-[11px] text-slate-500">{m.phase} • Đơn vị: {m.unit}</span>
                  </div>
                </div>

                <span className="font-mono text-[11px] text-teal-700 font-semibold shrink-0 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200">
                  {m.date}
                </span>
              </div>
            ))}
          </div>

          {!showFullTimeline && (
            <div className="text-center pt-4">
              <button
                onClick={() => setShowFullTimeline(true)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-brand-teal bg-teal-50 hover:bg-teal-100 transition-colors"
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
