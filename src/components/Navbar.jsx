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
    { label: "Episodes", href: "#episodes", icon: Radio },
    { label: "Chuyên mục", href: "#genres", icon: Radio },
    { label: "Hòm thư", href: "#confession", icon: HeartHandshake },
    { label: "Đặt phòng A6", href: "#booking", icon: Calendar },
    { label: "Khảo sát", href: "#survey", icon: BarChart3 },
    { label: "Về đề án", href: "#about", icon: Users },
    { label: "Dự toán", href: "#budget", icon: DollarSign },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#0B0C0E]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl' 
        : 'bg-[#0B0C0E]/70 backdrop-blur-md border-b border-white/5 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Identity (VOXEN Minimalist Style) */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/5 p-1.5 border border-white/15 shadow-sm transition-all duration-300 group-hover:border-pink-500/50 group-hover:scale-105">
              <img 
                src="/assets/logo.svg" 
                alt="ULIS Connect Logo" 
                className="w-full h-full object-contain"
                onError={(e) => { e.target.src = "/assets/logo.png"; }}
              />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
            </div>
            
            <div className="flex items-center gap-2.5">
              <span className="font-heading font-bold text-xl tracking-tight text-white group-hover:text-pink-300 transition-colors uppercase">
                ULIS CONNECT
              </span>
              <span className="hidden md:inline-block text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-full bg-white/5 text-pink-400 border border-white/10">
                U-PODCAST
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* VOXEN Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenConfession}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 hover:text-white border border-white/15 rounded-full transition-all active:scale-98"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-pink-400" />
              <span>Gửi tâm sự</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-pink-300 via-rose-300 to-white hover:from-white hover:to-pink-200 rounded-full transition-all shadow-pink-glow active:scale-98"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Đặt phòng A6</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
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
        <div className="lg:hidden border-t border-white/10 bg-[#121316]/95 backdrop-blur-2xl px-5 pt-4 pb-6 space-y-2 shadow-2xl animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-pink-400" />
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
              </a>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t border-white/10">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConfession(); }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center gap-2 border border-white/15"
            >
              <HeartHandshake className="w-4 h-4 text-pink-400" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-950 bg-gradient-to-r from-pink-300 via-rose-300 to-white rounded-full shadow-pink-glow flex items-center justify-center gap-2"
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
