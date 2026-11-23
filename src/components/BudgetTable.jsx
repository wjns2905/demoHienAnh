import React, { useState } from 'react';
import { budgetPlan, budgetSummary } from '../data/projectData';
import { DollarSign, FileSpreadsheet, ShieldCheck, CheckCircle2, Download, Printer, Calculator } from 'lucide-react';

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
    <section id="budget" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kinh phí minh bạch (Budget Feasibility Plan)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Dự Toán Kinh Phí 4 Tập Podcast
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Bảng dự toán chi tiết từng hạng mục thiết bị, phòng thu, chuyên gia và hậu cần cho 4 tập podcast được trình duyệt lên Ban Giám hiệu và các phòng ban liên quan.
          </p>
        </div>

        {/* 4 Summary Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
              Dự toán 1 Tập
            </span>
            <strong className="text-xl sm:text-2xl font-black text-brand-dark font-mono mt-1 block">
              {formatVND(budgetSummary.perEpisode)}
            </strong>
            <span className="text-[11px] text-teal-600 font-medium">Bao gồm 10 hạng mục</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
              Tổng 4 Tập Podcast
            </span>
            <strong className="text-xl sm:text-2xl font-black text-blue-700 font-mono mt-1 block">
              {formatVND(budgetSummary.fourEpisodesSubtotal)}
            </strong>
            <span className="text-[11px] text-slate-500 font-medium">Quy mô 4 người/tập</span>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
              Dự phòng phát sinh (20%)
            </span>
            <strong className="text-xl sm:text-2xl font-black text-amber-600 font-mono mt-1 block">
              {formatVND(budgetSummary.contingencyAmount)}
            </strong>
            <span className="text-[11px] text-slate-500 font-medium">Đảm bảo an toàn dự án</span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-dark to-brand-teal text-white border border-teal-500/30 shadow-md">
            <span className="text-[11px] font-semibold text-teal-200 uppercase tracking-wider block">
              Mức Đề Xuất Xin Duyệt
            </span>
            <strong className="text-xl sm:text-2xl font-black text-white font-mono mt-1 block">
              {formatVND(budgetSummary.requestedGrant)}
            </strong>
            <span className="text-[11px] text-teal-300 font-medium">Tài trợ từ Quỹ ULIS</span>
          </div>
        </div>

        {/* Main Budget Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-12">
          
          {/* Table Header controls */}
          <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-brand-teal" />
              <h3 className="font-bold text-slate-900 text-base">
                Chi tiết 10 hạng mục kinh phí thực tế
              </h3>
            </div>

            {/* Stage filter */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-medium">
              <button
                onClick={() => setFilterStage('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterStage === 'all' ? 'bg-brand-dark text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả
              </button>
              <button
                onClick={() => setFilterStage('before')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterStage === 'before' ? 'bg-brand-dark text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trước thu âm
              </button>
              <button
                onClick={() => setFilterStage('during')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterStage === 'during' ? 'bg-brand-dark text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trong buổi ghi
              </button>
              <button
                onClick={() => setFilterStage('after')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterStage === 'after' ? 'bg-brand-dark text-white font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Hậu kỳ & Phát sinh
              </button>
            </div>
          </div>

          {/* Table Element */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider border-b border-slate-200 font-semibold">
                <tr>
                  <th className="py-3.5 px-4 w-12 text-center">STT</th>
                  <th className="py-3.5 px-4">Giai đoạn</th>
                  <th className="py-3.5 px-4">Nội dung chi phí</th>
                  <th className="py-3.5 px-4">Hạn mức / SL</th>
                  <th className="py-3.5 px-4 text-right">Đơn giá / 1 tập</th>
                  <th className="py-3.5 px-4 text-right font-bold text-brand-dark">Tổng (4 tập)</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlan.map((row) => (
                  <tr key={row.id} className="hover:bg-teal-50/40 transition-colors">
                    <td className="py-3.5 px-4 text-center font-bold text-slate-400">
                      {row.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {row.stage}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {row.item}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 font-mono text-xs">
                      {row.limit}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-slate-700">
                      {formatVND(row.unitPrice)}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-bold text-brand-teal">
                      {formatVND(row.total4Eps)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 text-xs hidden md:table-cell">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 font-bold border-t-2 border-slate-300">
                <tr>
                  <td colSpan={4} className="py-3.5 px-4 text-slate-800 text-right uppercase tracking-wider text-xs">
                    Tổng cộng 4 tập:
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-800">
                    {formatVND(budgetSummary.perEpisode)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-base text-brand-dark">
                    {formatVND(budgetSummary.fourEpisodesSubtotal)}
                  </td>
                  <td className="hidden md:table-cell"></td>
                </tr>
              </tfoot>
            </table>
          </div>

        </div>

        {/* Official Approval & Submission Signature Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-7 sm:p-9 shadow-md">
          <div className="grid md:grid-cols-2 gap-8 items-end">
            
            {/* Left: Recipient Departments */}
            <div className="space-y-3">
              <strong className="text-xs font-bold text-brand-dark uppercase tracking-wider block">
                Nơi nhận tờ trình phê duyệt đề xuất:
              </strong>
              <ul className="space-y-1.5 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Ban Giám hiệu Trường Đại học Ngoại ngữ - ĐHQGHN</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Phòng Quản trị Nguồn lực (QTNL)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Phòng Kế hoạch Tài chính (KHTC)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal" />
                  <span>Phòng Đào tạo và Người học (ĐT&NH)</span>
                </li>
              </ul>
            </div>

            {/* Right: Signature of Project Proposer Phùng Lê Hiền Anh */}
            <div className="text-center md:text-right space-y-2 pt-4 md:pt-0">
              <p className="text-xs text-slate-500 italic">
                Hà Nội, ngày 20 tháng 11 năm 2026
              </p>
              <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                NGƯỜI LẬP ĐỀ XUẤT
              </p>
              
              <div className="flex justify-center md:justify-end my-2">
                <img
                  src="/assets/signature.png"
                  alt="Chữ ký Phùng Lê Hiền Anh"
                  className="h-14 w-auto object-contain opacity-90"
                />
              </div>

              <p className="text-sm font-bold text-brand-dark">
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
