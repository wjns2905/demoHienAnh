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
        ? 'bg-white/85 backdrop-blur-xl border-b border-rose-100/80 shadow-clean py-2.5' 
        : 'bg-white/95 backdrop-blur-md border-b border-rose-100/60 py-3.5'
    }`}>
      {/* Slogan Topbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-rose-50 via-white to-pink-50 p-1.5 border border-rose-200/80 shadow-xs transition-all duration-300 group-hover:border-rose-300 group-hover:shadow-md">
              <img 
                src="/assets/logo.svg" 
                alt="ULIS Connect Logo" 
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500 ring-2 ring-white"></span>
              </span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-agbalumo text-xl sm:text-2xl gradient-text-brand tracking-wide">
                  ULIS Connect
                </span>
                <span className="hidden sm:inline-block text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80">
                  U-Podcast
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium tracking-tight line-clamp-1">
                Lắng nghe để thấu hiểu, kết nối để sẻ chia
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-rose-50/60 p-1 rounded-full border border-rose-100/80 backdrop-blur-sm">
            {navLinks.map((link) => {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-brand-rose hover:bg-white rounded-full transition-all duration-200"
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
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-rose-50/50 border border-rose-200/80 rounded-full transition-all shadow-minimal hover:shadow-sm active:scale-98"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-brand-pink" />
              <span>Gửi tâm sự</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush hover:opacity-95 rounded-full transition-all shadow-clean hover:shadow-elevated active:scale-98"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Đặt phòng A6</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:text-rose-700 hover:bg-rose-50 focus:outline-none transition-colors active:scale-95"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-rose-100 bg-white/95 backdrop-blur-xl px-5 pt-4 pb-6 space-y-2 shadow-clean animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-slate-700 hover:text-brand-rose hover:bg-rose-50/60 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-brand-pink" />
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </a>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t border-rose-100">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConfession(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-700 bg-rose-50 hover:bg-rose-100/70 rounded-full transition-colors flex items-center justify-center gap-2 border border-rose-200/60"
            >
              <HeartHandshake className="w-4 h-4 text-brand-pink" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush rounded-full shadow-clean flex items-center justify-center gap-2"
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
