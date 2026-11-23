import React, { useState } from 'react';
import { surveyData } from '../data/projectData';
import { BarChart3, PieChart, Users, AlertCircle, ArrowUpRight, CheckCircle2, ZoomIn, X } from 'lucide-react';

export default function SurveySection() {
  const [activeImageModal, setActiveImageModal] = useState(null);

  const charts = [
    {
      title: "Mức độ thường xuyên gặp áp lực",
      stat: "65.7%",
      desc: "Sinh viên đồng ý hoặc hoàn toàn đồng ý rằng họ thường xuyên đối mặt với áp lực trong cuộc sống đại học.",
      image: "/assets/survey_pressure.png",
      tag: "Thực trạng nổi cộm"
    },
    {
      title: "Các nguyên nhân gây áp lực hàng đầu",
      stat: "91.4%",
      desc: "Học tập chiếm tới 91.4%, tiếp theo là lo lắng tương lai (85.7%), áp lực bản thân (58.6%), tài chính (55.7%).",
      image: "/assets/survey_causes.png",
      tag: "Nguyên nhân gốc rễ"
    },
    {
      title: "Nhu cầu được lắng nghe & chia sẻ cảm xúc",
      stat: "67.2%",
      desc: "Đại đa số sinh viên mong muốn có một không gian an toàn, đáng tin cậy để bộc bạch và nhận sự đồng cảm.",
      image: "/assets/survey_listening_need.png",
      tag: "Nhu cầu kết nối"
    },
    {
      title: "Mức độ sẵn sàng đón nhận Podcast",
      stat: "97.1%",
      desc: "47.1% sẵn sàng dành thời gian lắng nghe, 50% hào hứng tham gia tùy theo chất lượng chủ đề.",
      image: "/assets/survey_podcast_readiness.png",
      tag: "Cơ hội cho ULIS Connect"
    }
  ];

  return (
    <section id="survey" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
            <span>Căn cứ thực tiễn (Evidence-Based Research)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Số Liệu Khảo Sát Thực Tế Tại ULIS
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Dự án ULIS Connect được xây dựng dựa trên kết quả khảo sát khoa học thực hiện trực tiếp trên sinh viên các khóa của trường Đại học Ngoại ngữ - ĐHQGHN.
          </p>
        </div>

        {/* 4 Interactive Survey Metric Cards with Extracted Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {charts.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col justify-between group"
            >
              {/* Card Header & Highlight */}
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-light text-brand-dark border border-teal-200">
                    {c.tag}
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-brand-teal font-mono">
                    {c.stat}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-dark transition-colors">
                  {c.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {c.desc}
                </p>
              </div>

              {/* Chart Image Container with Zoom Trigger */}
              <div 
                className="relative bg-slate-100 border-t border-slate-200 p-4 cursor-pointer overflow-hidden group/img"
                onClick={() => setActiveImageModal(c)}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-56 object-contain rounded-xl bg-white p-2 shadow-inner transition-transform duration-300 group-hover/img:scale-105"
                />
                
                <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold">
                  <ZoomIn className="w-5 h-5" />
                  <span>Nhấn để xem biểu đồ gốc kích thước lớn</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Analytical Insights Breakdown */}
        <div className="rounded-3xl bg-white border border-teal-100 p-7 sm:p-9 shadow-lg">
          <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-brand-teal" />
            <span>Phân tích chiều sâu từ Nhóm 14 - U-Podcast:</span>
          </h3>

          <div className="grid sm:grid-cols-3 gap-6 text-xs text-slate-700 leading-relaxed">
            <div className="p-4 rounded-2xl bg-[#F8FBFC] border border-slate-200">
              <strong className="block text-brand-dark font-bold mb-1.5 text-sm">
                1. Tính phổ biến của áp lực
              </strong>
              Gần 2/3 sinh viên ULIS (65.7%) thường xuyên cảm thấy căng thẳng. Khối lượng kiến thức ngoại ngữ lớn, yêu cầu thành thạo 4 kỹ năng và môi trường tự chủ học tập khiến nhiều bạn rơi vào khủng hoảng.
            </div>

            <div className="p-4 rounded-2xl bg-[#F8FBFC] border border-slate-200">
              <strong className="block text-brand-dark font-bold mb-1.5 text-sm">
                2. Khoảng trống trong việc giải tỏa
              </strong>
              Dù 67.2% có nhu cầu được giãi bày, nhưng nhiều sinh viên e ngại chia sẻ với gia đình hay thầy cô vì sợ bị phán xét hoặc tăng thêm gánh nặng cho người thân.
            </div>

            <div className="p-4 rounded-2xl bg-[#F8FBFC] border border-slate-200">
              <strong className="block text-brand-dark font-bold mb-1.5 text-sm">
                3. Tính khả thi của ULIS Connect
              </strong>
              97.1% sinh viên ủng hộ hình thức podcast. Đây là phương thức truyền thông gần gũi, kín đáo, người nghe có thể thưởng thức mọi lúc mọi nơi trên đường đi bus hoặc lúc nghỉ ngơi.
            </div>
          </div>
        </div>

      </div>

      {/* Modal for Chart Zoom */}
      {activeImageModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveImageModal(null)}
        >
          <div 
            className="relative max-w-4xl w-full bg-white rounded-3xl p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-base font-bold text-brand-dark">{activeImageModal.title}</h3>
                <p className="text-xs text-slate-500">Biểu đồ nghiên cứu thực nghiệm trong đề xuất dự án ULIS Connect</p>
              </div>
              <button
                onClick={() => setActiveImageModal(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-auto flex items-center justify-center p-2 bg-slate-50 rounded-2xl">
              <img
                src={activeImageModal.image}
                alt={activeImageModal.title}
                className="max-h-[65vh] w-auto object-contain rounded-lg"
              />
            </div>

            <div className="text-xs text-slate-600 bg-teal-50 p-3.5 rounded-xl border border-teal-200">
              <strong>Ý nghĩa dữ liệu:</strong> {activeImageModal.desc}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
