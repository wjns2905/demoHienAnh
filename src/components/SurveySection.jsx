import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, ZoomIn, X } from 'lucide-react';

export default function SurveySection() {
  const [activeImageModal, setActiveImageModal] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveImageModal(null);
      }
    };
    if (activeImageModal) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeImageModal]);

  const charts = [
    {
      title: "Mức độ thường xuyên gặp áp lực",
      stat: "65.7%",
      desc: "Sinh viên đồng ý hoặc hoàn toàn đồng ý rằng họ thường xuyên đối mặt với áp lực trong cuộc sống đại học.",
      image: "/assets/survey_pressure.png",
      tag: "Thực trạng"
    },
    {
      title: "Các nguyên nhân gây áp lực hàng đầu",
      stat: "91.4%",
      desc: "Học tập chiếm tới 91.4%, tiếp theo là lo lắng tương lai (85.7%), áp lực bản thân (58.6%), tài chính (55.7%).",
      image: "/assets/survey_causes.png",
      tag: "Nguyên nhân"
    },
    {
      title: "Nhu cầu được lắng nghe & chia sẻ cảm xúc",
      stat: "67.2%",
      desc: "Đại đa số sinh viên mong muốn có một không gian an toàn, đáng tin cậy để bộc bạch và nhận sự đồng cảm.",
      image: "/assets/survey_listening_need.png",
      tag: "Nhu cầu"
    },
    {
      title: "Mức độ sẵn sàng đón nhận Podcast",
      stat: "97.1%",
      desc: "47.1% sẵn sàng dành thời gian lắng nghe, 50% hào hứng tham gia tùy theo chất lượng chủ đề.",
      image: "/assets/survey_podcast_readiness.png",
      tag: "Cơ hội dự án"
    }
  ];

  return (
    <section id="survey" className="py-24 bg-rose-50/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-200/80">
            <BarChart3 className="w-3.5 h-3.5 text-brand-rose" />
            <span>Dữ liệu thực nghiệm (Empirical Research)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Số Liệu Khảo Sát Thực Tế Tại ULIS
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Dự án ULIS Connect được xây dựng dựa trên kết quả khảo sát khoa học thực hiện trực tiếp trên 140+ sinh viên các khóa của trường Đại học Ngoại ngữ - ĐHQGHN.
          </p>
        </div>

        {/* 4 Minimalist Survey Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {charts.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-rose-100/90 shadow-minimal hover:shadow-clean transition-all duration-200 overflow-hidden flex flex-col justify-between group"
            >
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 font-mono border border-rose-100">
                    {c.tag}
                  </span>
                  <span className="text-3xl font-black text-brand-rose font-mono">
                    {c.stat}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-rose transition-colors">
                  {c.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {c.desc}
                </p>
              </div>

              {/* Chart Image Container */}
              <div 
                className="relative bg-rose-50/30 border-t border-rose-100/60 p-4 cursor-pointer overflow-hidden group/img"
                onClick={() => setActiveImageModal(c)}
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-52 object-contain rounded-xl bg-white p-2 shadow-minimal transition-transform duration-300 group-hover/img:scale-102"
                />
                
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-semibold backdrop-blur-xs">
                  <ZoomIn className="w-4 h-4" />
                  <span>Xem biểu đồ gốc</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Analytical Insights */}
        <div className="rounded-3xl bg-white border border-rose-100/90 p-7 sm:p-9 shadow-clean">
          <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
            <PieChart className="w-4 h-4 text-brand-pink" />
            <span>Phân tích chiều sâu từ Nhóm 14 - U-Podcast:</span>
          </h3>

          <div className="grid sm:grid-cols-3 gap-6 text-xs text-slate-600 leading-relaxed">
            <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100">
              <strong className="block text-slate-900 font-bold mb-1 text-xs">
                1. Tính phổ biến của áp lực
              </strong>
              Gần 2/3 sinh viên ULIS (65.7%) thường xuyên cảm thấy căng thẳng. Khối lượng kiến thức ngoại ngữ lớn và tính cạnh tranh cao khiến sinh viên dễ rơi vào tình trạng quá tải.
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100">
              <strong className="block text-slate-900 font-bold mb-1 text-xs">
                2. Khoảng trống trong việc giải tỏa
              </strong>
              Dù 67.2% có nhu cầu được giãi bày, nhưng nhiều sinh viên e ngại chia sẻ với người thân vì sợ bị phán xét hoặc tăng thêm gánh nặng cho gia đình.
            </div>

            <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100">
              <strong className="block text-slate-900 font-bold mb-1 text-xs">
                3. Tính khả thi của ULIS Connect
              </strong>
              97.1% sinh viên ủng hộ hình thức podcast. Đây là phương thức truyền thông gần gũi, kín đáo, người nghe có thể thưởng thức mọi lúc mọi nơi.
            </div>
          </div>
        </div>

      </div>

      {/* Modal for Chart Zoom */}
      {activeImageModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveImageModal(null)}
        >
          <div 
            className="relative max-w-3xl w-full bg-white rounded-3xl p-6 shadow-elevated space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{activeImageModal.title}</h3>
                <p className="text-[11px] text-slate-500 font-mono">BIỂU ĐỒ KHẢO SÁT GỐC TỪ ĐỀ ÁN ULIS CONNECT</p>
              </div>
              <button
                onClick={() => setActiveImageModal(null)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-auto flex items-center justify-center p-2 bg-slate-50 rounded-2xl">
              <img
                src={activeImageModal.image}
                alt={activeImageModal.title}
                className="max-h-[60vh] w-auto object-contain rounded-lg"
              />
            </div>

            <div className="text-xs text-slate-600 bg-rose-50/80 p-3 rounded-xl border border-rose-200/60">
              <strong className="text-brand-rose">Ý nghĩa dữ liệu:</strong> {activeImageModal.desc}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
