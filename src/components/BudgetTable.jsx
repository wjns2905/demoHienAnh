import React, { useState } from 'react';
import { budgetPlan, budgetSummary } from '../data/projectData';
import { DollarSign, FileCheck, CheckCircle2 } from 'lucide-react';

export default function BudgetTable() {
  const [filterStage, setFilterStage] = useState('all');

  const filteredItems = filterStage === 'all'
    ? budgetPlan
    : budgetPlan.filter(item => item.stage.toLowerCase().includes(filterStage.toLowerCase()));

  const formatVND = (num) => {
    return new Intl.NumberFormat('vi-VN').format(num) + ' đ';
  };

  return (
    <section id="budget" className="py-24 bg-[#FFF9FB] relative overflow-hidden border-t border-rose-100/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (VOXEN Style) */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200/60 text-rose-600 text-xs font-mono font-medium uppercase tracking-widest mb-3">
            <DollarSign className="w-3.5 h-3.5" />
            <span>BUDGET FEASIBILITY PLAN</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase">
            DỰ TOÁN KINH PHÍ 4 TẬP PODCAST
          </h2>
          <p className="mt-3 text-slate-500 text-xs sm:text-sm font-sans leading-relaxed">
            Bảng dự toán chi tiết từng hạng mục thiết bị, phòng thu, chuyên gia và hậu cần cho 4 tập podcast được trình duyệt lên Ban Giám hiệu và các phòng ban liên quan.
          </p>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="voxen-card p-5 border border-rose-100 bg-white shadow-sm">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">DỰ TOÁN / 1 TẬP</span>
            <p className="text-xl sm:text-2xl font-heading font-bold text-slate-900 tracking-tight">
              {formatVND(budgetSummary.perEpisode)}
            </p>
            <p className="text-[10px] text-slate-400 font-mono mt-1">Định mức tiêu chuẩn</p>
          </div>

          <div className="voxen-card p-5 border border-rose-100 bg-white shadow-sm">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">TỔNG 4 TẬP PODCAST</span>
            <p className="text-xl sm:text-2xl font-heading font-bold text-rose-600 tracking-tight">
              {formatVND(budgetSummary.fourEpisodesSubtotal)}
            </p>
            <p className="text-[10px] text-slate-400 font-mono mt-1">10 hạng mục thực tế</p>
          </div>

          <div className="voxen-card p-5 border border-rose-100 bg-white shadow-sm">
            <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">DỰ PHÒNG PHÁT SINH ({budgetSummary.contingencyRate})</span>
            <p className="text-xl sm:text-2xl font-heading font-bold text-slate-700 tracking-tight">
              {formatVND(budgetSummary.contingencyAmount)}
            </p>
            <p className="text-[10px] text-slate-400 font-mono mt-1">Chi phí rủi ro</p>
          </div>

          <div className="voxen-card p-5 border border-rose-300 bg-gradient-to-br from-[#FFF0F5] to-[#FFE4EE] shadow-sm">
            <span className="text-[10px] font-mono uppercase text-rose-700 block mb-1 font-bold">MỨC ĐỀ XUẤT XIN DUYỆT</span>
            <p className="text-xl sm:text-2xl font-heading font-bold text-rose-600 tracking-tight">
              {formatVND(budgetSummary.requestedGrant)}
            </p>
            <p className="text-[10px] text-rose-700/80 font-mono mt-1">Ngân sách dự kiến</p>
          </div>
        </div>

        {/* Detailed Table Card */}
        <div className="voxen-card p-6 sm:p-8 border border-rose-100 bg-white shadow-sm mb-12">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-rose-100 gap-4 mb-6">
            <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-tight">
              Chi Tiết 10 Hạng Mục Kinh Phí Thực Tế
            </h3>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
              {[
                { id: 'all', label: 'Tất cả' },
                { id: 'trước', label: 'Trước thu âm' },
                { id: 'trong', label: 'Trong buổi ghi' },
                { id: 'sau', label: 'Hậu kỳ & Khác' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterStage(tab.id)}
                  className={`px-3 py-1 rounded-full uppercase transition-all ${
                    filterStage === tab.id
                      ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold shadow-sm'
                      : 'bg-rose-50 text-rose-800 hover:bg-rose-100 hover:text-rose-950 border border-rose-200/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-rose-100 text-rose-900/80 font-mono uppercase text-[10px] tracking-wider bg-rose-50/50">
                  <th className="py-3 px-3">STT</th>
                  <th className="py-3 px-2">Giai đoạn</th>
                  <th className="py-3 px-3">Nội dung chi phí</th>
                  <th className="py-3 px-2">Hạn mức</th>
                  <th className="py-3 px-2 text-right">Đơn giá / tập</th>
                  <th className="py-3 px-3 text-right">Tổng (4 tập)</th>
                  <th className="py-3 px-3">Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100/70 text-slate-700">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-rose-50/30 transition-colors">
                    <td className="py-3.5 px-3 font-mono text-slate-400">{item.id}</td>
                    <td className="py-3.5 px-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200/60">
                        {item.stage}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-medium text-slate-900">{item.item}</td>
                    <td className="py-3.5 px-2 font-mono text-slate-500">{item.limit}</td>
                    <td className="py-3.5 px-2 font-mono text-right text-slate-600">{formatVND(item.unitPrice)}</td>
                    <td className="py-3.5 px-3 font-mono font-bold text-right text-rose-600">{formatVND(item.total4Eps)}</td>
                    <td className="py-3.5 px-3 text-slate-500 text-[11px]">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-rose-100 flex flex-wrap items-center justify-between text-xs font-mono text-slate-500 gap-2">
            <span>TỔNG 4 TẬP DỰ KIẾN:</span>
            <span className="text-sm font-bold text-rose-600">{formatVND(budgetSummary.fourEpisodesSubtotal)}</span>
          </div>

        </div>

        {/* Sign-off Block */}
        <div className="voxen-card p-6 sm:p-8 border border-rose-100 bg-white shadow-sm grid sm:grid-cols-2 gap-8 items-center">
          <div className="space-y-2 text-xs font-sans">
            <span className="font-mono text-rose-600 uppercase tracking-widest text-[10px] block font-bold">
              NƠI NHẬN TỜ TRÌNH PHÊ DUYỆT ĐỀ XUẤT:
            </span>
            <ul className="space-y-1.5 text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
                <span>Ban Giám hiệu Trường Đại học Ngoại ngữ - ĐHQGHN</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
                <span>Phòng Quản trị Nguồn lực (QTNL)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
                <span>Phòng Kế hoạch Tài chính (KHTC)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-rose-500" />
                <span>Phòng Đào tạo và Người học (ĐT&NH)</span>
              </li>
            </ul>
          </div>

          <div className="text-right space-y-2">
            <p className="text-xs font-mono text-slate-400">Hà Nội, ngày 20 tháng 11 năm 2026</p>
            <p className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">NGƯỜI LẬP ĐỀ XUẤT</p>
            <div className="py-2 flex justify-end">
              <img src="/assets/signature.png" alt="Chữ ký" className="h-10 object-contain opacity-90" />
            </div>
            <p className="font-heading font-bold text-slate-900 text-sm">Phùng Lê Hiền Anh</p>
            <p className="text-xs text-slate-500 font-mono">Nhóm trưởng Nhóm 14 - U-Podcast</p>
          </div>
        </div>

      </div>
    </section>
  );
}
