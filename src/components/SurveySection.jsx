import React, { useState, useEffect } from 'react';
import { surveyData } from '../data/projectData';
import { BarChart3, TrendingUp, Users, ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export default function SurveySection() {
  const [selectedChart, setSelectedChart] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedChart(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="survey" className="py-24 bg-[#0E0F12] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (VOXEN Style) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-400 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>EMPIRICAL RESEARCH & INSIGHTS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase">
            KHẢO SÁT THỰC NGHIỆM 140+ SINH VIÊN
          </h2>
          <p className="mt-3 text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
            Dữ liệu khảo sát thực chứng được Nhóm 14 thực hiện trực tiếp tại Trường Đại học Ngoại ngữ – ĐHQGHN, làm cơ sở khoa học đề xuất mô hình phòng thu podcast tâm lý.
          </p>
        </div>

        {/* 6 Key Numerical Stat Cards (VOXEN Style) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {surveyData.keyFindings.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedChart(item)}
              className="voxen-card p-6 border border-white/10 bg-[#131418] hover:border-pink-500/40 group cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span className="text-[10px] text-pink-400 font-bold uppercase">CHỈ SỐ THỰC TẾ 0{idx + 1}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-white uppercase tracking-tight group-hover:text-pink-200 transition-colors">
                  {item.label}
                </h3>
              </div>

              <div className="pt-6">
                <p className="text-3xl sm:text-4xl font-heading font-bold gradient-pink-white tracking-tight">
                  {item.value}
                </p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 font-sans">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Chart Zoom */}
        {selectedChart && (
          <div 
            onClick={() => setSelectedChart(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 animate-fadeIn"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#16171D] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h4 className="font-heading font-bold text-base text-white uppercase tracking-tight">
                  {selectedChart.label} ({selectedChart.value})
                </h4>
                <button
                  onClick={() => setSelectedChart(null)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden bg-black/50 p-2 border border-white/10 flex items-center justify-center">
                <img 
                  src={selectedChart.chartImg} 
                  alt={selectedChart.label}
                  className="max-h-[380px] w-auto object-contain rounded-xl"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                {selectedChart.detail}
              </p>

              <div className="text-right pt-2 border-t border-white/10 text-xs font-mono text-slate-400">
                Nhấn ESC hoặc click ngoài để đóng
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
