import React, { useState } from 'react';
import {
  Headphones,
  MessageCircle,
  Users,
  ArrowRight,
  Sparkles,
  BarChart3,
  X,
  Quote,
} from 'lucide-react';
import { projectInfo, coreValues } from '../data/projectData';

function MemberAvatar({ member }) {
  // Custom cozy editorial SVG portrait badge with headphones per team member
  const initials = member.name
    .split(' ')
    .slice(-2)
    .map((w) => w[0])
    .join('');

  return (
    <div
      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl mx-auto flex items-center justify-center overflow-hidden border border-[#DDD2C0] shadow-sm transition-transform duration-300 group-hover:scale-105"
      style={{ backgroundColor: member.bg }}
    >
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
        {/* Soft background arch */}
        <circle cx="40" cy="40" r="34" fill="rgba(255,255,255,0.45)" />
        {/* Headphone band */}
        <path
          d="M19 42 C19 24, 61 24, 61 42"
          fill="none"
          stroke={member.accent}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Shoulders */}
        <path
          d="M18 76 C18 60, 62 60, 62 76"
          fill={member.accent}
          opacity="0.88"
        />
        {/* Head */}
        <circle cx="40" cy="41" r="14" fill="#FAF7F1" stroke={member.accent} strokeWidth="2.2" />
        {/* Earcups */}
        <rect x="14" y="37" width="6.5" height="13" rx="3" fill={member.accent} />
        <rect x="59.5" y="37" width="6.5" height="13" rx="3" fill={member.accent} />
        {/* Initials inside warm circle */}
        <text
          x="40"
          y="45"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
          fill={member.accent}
        >
          {initials}
        </text>
      </svg>
      {member.isLeader && (
        <span
          className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 text-[9px] font-mono font-bold bg-[#C46036] text-white rounded-bl-lg"
          title="Nhóm trưởng"
        >
          ★
        </span>
      )}
    </div>
  );
}

export default function AboutSection() {
  const [showSurveyModal, setShowSurveyModal] = useState(false);

  const valueIcons = {
    LISTEN: Headphones,
    SHARE: MessageCircle,
    CONNECT: Users,
  };

  const surveyCharts = [
    {
      title: 'Tỷ lệ sinh viên gặp áp lực tâm lý (91.4% từ học tập)',
      img: './assets/survey_causes.png',
    },
    {
      title: 'Nhu cầu được lắng nghe & sẻ chia cảm xúc (67.2%)',
      img: './assets/survey_listening_need.png',
    },
    {
      title: 'Mức độ sẵn sàng đón nhận mô hình U-Podcast (97.1%)',
      img: './assets/survey_podcast_readiness.png',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-[#F4EFE6] text-[#1F2421] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial 3-Part Grid matching Template Band 2 */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center mb-16">
          {/* Left: About Copy & Quote (Col 4) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#5C5852]">
              <span className="w-2 h-2 rounded-full bg-[#C46036]" />
              <span>ABOUT ULIS CONNECT</span>
            </div>

            <h2 className="font-modern font-bold tracking-[-0.025em] text-3xl sm:text-4xl lg:text-[40px] leading-[1.15] text-[#1F2421]">
              A Little Space,
              <br />
              A Big Connection.
            </h2>

            <p className="text-sm text-[#4A4640] leading-relaxed">
              <strong className="font-semibold text-[#1F2421]">ULIS CONNECT</strong> được xây dựng với mong muốn tạo ra một không gian kết nối an toàn, bảo mật, nơi sinh viên ULIS có thể chia sẻ những vấn đề trong cuộc sống, được lắng nghe, nhận những lời khuyên phù hợp và tìm thấy sự đồng cảm từ cộng đồng.
            </p>

            {/* Quote highlight */}
            <blockquote className="border-l-2 border-[#C46036] pl-3.5 py-0.5 text-sm italic font-modern text-[#2B3730]">
              “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”
            </blockquote>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#team"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#FAF7F1] bg-[#18271F] hover:bg-[#C46036] transition-all shadow-sm"
              >
                <span>Tìm hiểu thêm</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Center: Tilted Polaroid Photo Card (Col 4) */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative group max-w-xs sm:max-w-sm w-full">
              {/* Top masking tape */}
              <div className="w-20 h-6 washi-tape absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 z-20 rounded-xs" />
              <div className="bg-[#FAF7F1] p-3.5 sm:p-4 pb-6 rounded-sm shadow-polaroid border border-[#E5DEC9] -rotate-2 group-hover:rotate-0 transition-transform duration-500">
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE2D4]">
                  <img
                    src="./assets/ulis_about.jpg"
                    alt="Sinh viên Trường Đại học Ngoại ngữ - ĐHQGHN tại khuôn viên trường"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="font-minimal text-center text-sm sm:text-base font-medium text-[#3E3A35] mt-3.5 tracking-[0.04em]">
                  Listen. Share. Connect ♡
                </p>
              </div>
            </div>
          </div>

          {/* Right: WHY WE NEED TO LISTEN? Stats (Col 4) */}
          <div className="lg:col-span-4 bg-[#FAF7F1]/75 border border-[#DDD2C0] rounded-3xl p-6 sm:p-7 space-y-6 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E4DAC9] pb-3">
              <h3 className="font-modern font-bold text-xs sm:text-sm uppercase tracking-[0.14em] text-[#3E3A35]">
                WHY WE NEED TO LISTEN?
              </h3>
              <Sparkles className="w-4 h-4 text-[#C46036]" />
            </div>

            <div className="space-y-5">
              <div>
                <p className="font-modern font-bold text-4xl sm:text-5xl text-[#8E4B2D] tracking-tight">
                  91,4%
                </p>
                <p className="text-xs sm:text-sm text-[#4A4640] mt-1 leading-relaxed">
                  Sinh viên cho biết học tập là một trong những nguồn gây áp lực.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6DDD0]">
                <p className="font-modern font-bold text-4xl sm:text-5xl text-[#8E4B2D] tracking-tight">
                  67,2%
                </p>
                <p className="text-xs sm:text-sm text-[#4A4640] mt-1 leading-relaxed">
                  Sinh viên thường xuyên hoặc rất thường xuyên có nhu cầu được lắng nghe, chia sẻ cảm xúc khi chịu áp lực.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B655D]">
              <span className="italic">Nguồn: Khảo sát 70 sinh viên ULIS của dự án.</span>
              <button
                onClick={() => setShowSurveyModal(true)}
                className="inline-flex items-center gap-1 font-semibold text-[#C46036] hover:underline"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Xem biểu đồ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Middle: 3 Core Value Cards (LISTEN | SHARE | CONNECT) matching template */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-5 mb-20">
          {coreValues.map((val) => {
            const Icon = valueIcons[val.key];
            return (
              <div
                key={val.key}
                className="bg-[#EFE8DB] hover:bg-[#FAF7F1] border border-[#DDD2C0] rounded-2xl p-6 text-center transition-all duration-300 hover:shadow-editorial group"
              >
                <div className="w-11 h-11 rounded-full bg-[#18271F] text-[#F4EFE6] group-hover:bg-[#C46036] transition-colors mx-auto flex items-center justify-center mb-3.5 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-modern font-bold text-sm tracking-[0.16em] uppercase text-[#1F2421]">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm font-medium text-[#4A4640] mt-1">
                  {val.subtitle}
                </p>
                <p className="text-xs text-[#6B655D] mt-2 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom: Team 14 (7 Members) per Section 2 Spec */}
        <div id="team" className="pt-12 border-t border-[#DDD2C0]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C46036] font-semibold block mb-1.5">
                ĐỘI NGŨ PHÁT TRIỂN DỰ ÁN • NHÓM 14
              </span>
              <h3 className="font-modern font-semibold text-2xl sm:text-3xl text-[#1F2421]">
                7 Thành Viên Đồng Hành Cùng ULIS Connect
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5C5852] max-w-md">
              Những sinh viên ULIS cùng chung tâm huyết kiến tạo một góc phòng thu ấm áp và an toàn cho cộng đồng Ngoại ngữ.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5 sm:gap-4">
            {projectInfo.members.map((member) => (
              <div
                key={member.id}
                className="group bg-[#FAF7F1] border border-[#DDD2C0] hover:border-[#C46036]/50 rounded-2xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <MemberAvatar member={member} />
                  <h4 className="font-modern font-bold text-xs sm:text-[13px] text-[#1F2421] mt-3 leading-snug">
                    {member.name}
                  </h4>
                  <p className="text-[11px] font-medium text-[#C46036] mt-1 leading-tight">
                    {member.role}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#EAE2D4] text-[10px] font-mono text-[#6B655D] space-y-0.5">
                  <p className="truncate">{member.major}</p>
                  <p className="opacity-80">MSSV: {member.id}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Survey Charts Modal */}
      {showSurveyModal && (
        <div
          onClick={() => setShowSurveyModal(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF7F1] border border-[#DDD2C0] rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#DDD2C0] pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C46036] font-bold">
                  DỮ LIỆU KHẢO SÁT THỰC TẾ TẠI ULIS
                </span>
                <h4 className="font-modern font-semibold text-xl sm:text-2xl text-[#1F2421]">
                  Tại sao sinh viên ULIS cần được lắng nghe?
                </h4>
              </div>
              <button
                onClick={() => setShowSurveyModal(false)}
                className="p-2 rounded-full text-[#5C5852] hover:text-[#1F2421] hover:bg-[#EAE2D4] transition-colors"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {surveyCharts.map((c, idx) => (
                <div
                  key={idx}
                  className={`bg-white border border-[#DDD2C0] rounded-2xl p-4 space-y-2.5 ${
                    idx === 2 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <p className="text-xs font-semibold text-[#1F2421]">{c.title}</p>
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full max-h-60 object-contain rounded-xl bg-[#FAF7F1]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
