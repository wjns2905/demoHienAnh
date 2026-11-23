import React, { useState, useEffect } from 'react';
import { Mic, Radio, HeartHandshake, Calendar, BarChart3, Users, DollarSign, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onOpenBooking, onOpenConfession }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Phòng thu", href: "#studio", icon: Mic },
    { label: "Podcast", href: "#podcast", icon: Radio },
    { label: "Hòm thư", href: "#confession", icon: HeartHandshake },
    { label: "Đặt phòng A6", href: "#booking", icon: Calendar },
    { label: "Khảo sát", href: "#survey", icon: BarChart3 },
    { label: "Về dự án", href: "#about", icon: Users },
    { label: "Dự toán", href: "#budget", icon: DollarSign },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-clean py-2.5' 
        : 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3.5'
    }`}>
      {/* Slogan Topbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative flex items-center justify-center">
              <img 
                src="/assets/logo.svg" 
                alt="ULIS Connect Logo" 
                className="h-10 w-10 sm:h-11 sm:w-11 object-contain transition-transform duration-300 group-hover:scale-105"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
              </span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-agbalumo text-xl sm:text-2xl gradient-text-brand tracking-wide">
                  ULIS Connect
                </span>
                <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200/70">
                  U-Podcast
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium tracking-tight line-clamp-1">
                Lắng nghe để thấu hiểu, kết nối để sẻ chia
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-100/70 p-1 rounded-full border border-slate-200/50 backdrop-blur-sm">
            {navLinks.map((link) => {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-brand-navy hover:bg-white rounded-full transition-all duration-200"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Quick Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              onClick={onOpenConfession}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 rounded-full transition-all shadow-minimal hover:shadow-sm active:scale-98"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-brand-teal" />
              <span>Gửi tâm sự</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-brand-dark via-brand-navy to-brand-teal hover:opacity-95 rounded-full transition-all shadow-clean hover:shadow-elevated active:scale-98"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Đặt phòng A6</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl px-5 pt-4 pb-6 space-y-2 shadow-clean animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:text-brand-navy hover:bg-brand-pale rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-brand-teal" />
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t border-slate-100">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConfession(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors flex items-center justify-center gap-2"
            >
              <HeartHandshake className="w-4 h-4 text-brand-teal" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-brand-dark to-brand-teal rounded-full shadow-clean flex items-center justify-center gap-2"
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
