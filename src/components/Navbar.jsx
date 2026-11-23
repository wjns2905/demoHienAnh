import React, { useState } from 'react';
import { Radio, Mic, HeartHandshake, Calendar, BarChart3, Users, DollarSign, Menu, X, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenBooking, onOpenConfession }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Phòng thu ảo", href: "#studio", icon: Mic },
    { label: "Nghe Podcast", href: "#podcast", icon: Radio },
    { label: "Hòm thư tâm sự", href: "#confession", icon: HeartHandshake },
    { label: "Đặt phòng A6", href: "#booking", icon: Calendar },
    { label: "Khảo sát thực tế", href: "#survey", icon: BarChart3 },
    { label: "Về dự án", href: "#about", icon: Users },
    { label: "Dự toán kinh phí", href: "#budget", icon: DollarSign },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-teal-100 shadow-sm transition-all">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-brand-dark via-brand-teal to-brand-dark text-white text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </span>
        <span>Dự án sinh viên ULIS: “Lắng nghe để thấu hiểu, kết nối để sẻ chia.”</span>
        <span className="hidden md:inline text-teal-200">| Phòng thu Tầng 3 - Tòa A6 - Trường ĐH Ngoại ngữ - ĐHQGHN</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative">
              <img 
                src="/assets/logo.svg" 
                alt="ULIS Connect Logo" 
                className="h-12 w-12 object-contain rounded-xl p-1 bg-brand-light shadow-sm transition-transform duration-300 group-hover:scale-105"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
              </span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-agbalumo text-2xl text-brand-dark tracking-wide">ULIS Connect</span>
                <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200">
                  U-Podcast
                </span>
              </div>
              <span className="text-xs text-brand-teal font-medium tracking-tight">
                Không gian kết nối tâm lý & sẻ chia
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-700 hover:text-brand-teal hover:bg-brand-pale rounded-lg transition-colors"
                >
                  <Icon className="w-4 h-4 text-brand-teal" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Quick Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={onOpenConfession}
              className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-brand-dark bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-all shadow-sm hover:shadow"
            >
              <HeartHandshake className="w-4 h-4 text-brand-teal" />
              <span>Gửi tâm sự</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-dark to-brand-teal hover:opacity-95 rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Đặt phòng A6</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-brand-dark hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-2 shadow-xl animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-base font-medium text-slate-700 hover:text-brand-teal hover:bg-brand-pale rounded-xl transition-colors"
              >
                <Icon className="w-5 h-5 text-brand-teal" />
                <span>{link.label}</span>
              </a>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t border-slate-100">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConfession(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-brand-dark bg-teal-50 border border-teal-200 rounded-xl"
            >
              <HeartHandshake className="w-4 h-4 text-brand-teal" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-gradient-to-r from-brand-dark to-brand-teal rounded-xl shadow"
            >
              <Calendar className="w-4 h-4" />
              <span>Đăng ký phòng thu Tòa A6</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
