import React, { useState } from 'react';
import { budgetPlan, budgetSummary } from '../data/projectData';
import { DollarSign, FileSpreadsheet, CheckCircle2 } from 'lucide-react';

export default function BudgetTable() {
  const [filterStage, setFilterStage] = useState('all');

  const formatVND = (num) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num);
  };

  const filteredPlan = filterStage === 'all'
    ? budgetPlan
    : budgetPlan.filter(item => {
        if (filterStage === 'before') return item.stage.includes('Trước');
        if (filterStage === 'during') return item.stage.includes('Trong');
        if (filterStage === 'after') return item.stage.includes('Sau');
        return true;
      });

  return (
    <section id="budget" className="py-24 bg-rose-50/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-200/80">
            <DollarSign className="w-3.5 h-3.5 text-brand-rose" />
            <span>Kinh phí minh bạch (Budget Feasibility Plan)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Dự Toán Kinh Phí 4 Tập Podcast
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Bảng dự toán chi tiết từng hạng mục thiết bị, phòng thu, chuyên gia và hậu cần cho 4 tập podcast được trình duyệt lên Ban Giám hiệu và các phòng ban liên quan.
          </p>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-rose-100/90 shadow-minimal">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
              DỰ TOÁN / 1 TẬP
            </span>
            <strong className="text-xl sm:text-2xl font-black text-slate-900 font-mono mt-1 block">
              {formatVND(budgetSummary.perEpisode)}
            </strong>
            <span className="text-[11px] text-brand-pink font-medium">10 hạng mục tiêu chuẩn</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-rose-100/90 shadow-minimal">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
              TỔNG 4 TẬP PODCAST
            </span>
            <strong className="text-xl sm:text-2xl font-black text-brand-rose font-mono mt-1 block">
              {formatVND(budgetSummary.fourEpisodesSubtotal)}
            </strong>
            <span className="text-[11px] text-slate-500 font-medium">Quy mô 4 người/ca</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-rose-100/90 shadow-minimal">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
              DỰ PHÒNG PHÁT SINH (20%)
            </span>
            <strong className="text-xl sm:text-2xl font-black text-amber-600 font-mono mt-1 block">
              {formatVND(budgetSummary.contingencyAmount)}
            </strong>
            <span className="text-[11px] text-slate-500 font-medium">Đảm bảo an toàn tài chính</span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-rose via-brand-pink to-brand-blush text-white shadow-clean">
            <span className="text-[10px] font-bold text-rose-100 uppercase tracking-wider block font-mono">
              MỨC ĐỀ XUẤT XIN DUYỆT
            </span>
            <strong className="text-xl sm:text-2xl font-black text-white font-mono mt-1 block">
              {formatVND(budgetSummary.requestedGrant)}
            </strong>
            <span className="text-[11px] text-rose-100 font-medium">Tài trợ từ Quỹ ULIS</span>
          </div>
        </div>

        {/* Minimalist Data Table */}
        <div className="bg-white rounded-3xl border border-rose-100/90 shadow-clean overflow-hidden mb-12">
          
          <div className="p-5 sm:p-6 border-b border-rose-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-brand-rose" />
              <h3 className="font-bold text-slate-900 text-sm">
                Chi tiết 10 hạng mục kinh phí thực tế
              </h3>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-rose-50/70 p-1 rounded-full text-xs font-semibold border border-rose-100">
              <button
                onClick={() => setFilterStage('all')}
                className={`px-3 py-1 rounded-full transition-all ${
                  filterStage === 'all' ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal' : 'text-slate-600 hover:text-rose-700'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => setFilterStage('before')}
                className={`px-3 py-1 rounded-full transition-all ${
                  filterStage === 'before' ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal' : 'text-slate-600 hover:text-rose-700'
                }`}
              >
                Trước thu âm
              </button>
              <button
                onClick={() => setFilterStage('during')}
                className={`px-3 py-1 rounded-full transition-all ${
                  filterStage === 'during' ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal' : 'text-slate-600 hover:text-rose-700'
                }`}
              >
                Trong buổi ghi
              </button>
              <button
                onClick={() => setFilterStage('after')}
                className={`px-3 py-1 rounded-full transition-all ${
                  filterStage === 'after' ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal' : 'text-slate-600 hover:text-rose-700'
                }`}
              >
                Hậu kỳ & Khác
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-rose-50/40 text-slate-500 text-[11px] uppercase tracking-wider border-b border-rose-100 font-mono">
                <tr>
                  <th className="py-3 px-4 w-12 text-center">STT</th>
                  <th className="py-3 px-4">Giai đoạn</th>
                  <th className="py-3 px-4">Nội dung chi phí</th>
                  <th className="py-3 px-4">Hạn mức</th>
                  <th className="py-3 px-4 text-right">Đơn giá / tập</th>
                  <th className="py-3 px-4 text-right font-bold text-slate-900">Tổng (4 tập)</th>
                  <th className="py-3 px-4 hidden md:table-cell">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100/60">
                {filteredPlan.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-xs text-slate-500">
                      Không có hạng mục nào thuộc giai đoạn này.
                    </td>
                  </tr>
                ) : (
                  filteredPlan.map((row) => (
                    <tr key={row.id} className="hover:bg-rose-50/30 transition-colors">
                      <td className="py-3 px-4 text-center font-bold text-slate-400 font-mono">
                        {row.id}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-800 border border-rose-100">
                          {row.stage}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {row.item}
                      </td>
                      <td className="py-3 px-4 text-slate-500 font-mono text-xs">
                        {row.limit}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-600">
                        {formatVND(row.unitPrice)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-brand-rose">
                        {formatVND(row.total4Eps)}
                      </td>
                      <td className="py-3 px-4 text-slate-500 text-xs hidden md:table-cell">
                        {row.note}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
              <tfoot className="bg-rose-50/50 font-bold border-t border-rose-200">
                <tr>
                  <td colSpan={4} className="py-3.5 px-4 text-slate-700 text-right uppercase tracking-wider text-xs font-mono">
                    Tổng 4 tập dự kiến:
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                    {formatVND(budgetSummary.perEpisode)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-base text-brand-rose">
                    {formatVND(budgetSummary.fourEpisodesSubtotal)}
                  </td>
                  <td className="hidden md:table-cell"></td>
                </tr>
              </tfoot>
            </table>
          </div>

        </div>

        {/* Approval & Signature Block */}
        <div className="rounded-3xl bg-white border border-rose-100/90 p-7 sm:p-9 shadow-clean">
          <div className="grid md:grid-cols-2 gap-8 items-end">
            
            <div className="space-y-3">
              <strong className="text-xs font-bold text-slate-900 uppercase tracking-wider block font-mono">
                NƠI NHẬN TỜ TRÌNH PHÊ DUYỆT ĐỀ XUẤT:
              </strong>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink" />
                  <span>Ban Giám hiệu Trường Đại học Ngoại ngữ - ĐHQGHN</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink" />
                  <span>Phòng Quản trị Nguồn lực (QTNL)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink" />
                  <span>Phòng Kế hoạch Tài chính (KHTC)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink" />
                  <span>Phòng Đào tạo và Người học (ĐT&NH)</span>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-right space-y-2 pt-4 md:pt-0">
              <p className="text-xs text-slate-500 italic font-mono">
                Hà Nội, ngày 20 tháng 11 năm 2026
              </p>
              <p className="text-xs font-bold text-slate-800 uppercase tracking-widest font-mono">
                NGƯỜI LẬP ĐỀ XUẤT
              </p>
              
              <div className="flex justify-center md:justify-end my-2">
                <img
                  src="/assets/signature.png"
                  alt="Chữ ký Phùng Lê Hiền Anh"
                  className="h-12 w-auto object-contain opacity-90"
                />
              </div>

              <p className="text-sm font-bold text-slate-900">
                Phùng Lê Hiền Anh
              </p>
              <p className="text-xs text-slate-500">
                Nhóm trưởng Nhóm 14 - U-Podcast
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
