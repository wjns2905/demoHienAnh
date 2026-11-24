import React, { useState, useEffect } from 'react';
import { Radio, HeartHandshake, Calendar, BarChart3, Users, DollarSign, Menu, X, ArrowUpRight } from 'lucide-react';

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
    { label: "Trang chủ", href: "#", icon: Radio },
    { label: "Về chúng tôi", href: "#about", icon: Users },
    { label: "Các tập Podcast", href: "#episodes", icon: Radio },
    { label: "Chuyên mục", href: "#genres", icon: Radio },
    { label: "Hòm thư tâm sự", href: "#confession", icon: HeartHandshake },
    { label: "Liên hệ", href: "#footer", icon: HeartHandshake },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-xl border-b border-rose-200/80 shadow-clean py-2.5' 
        : 'bg-[#FCD9E7]/75 backdrop-blur-md border-b border-rose-200/60 py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between flex-nowrap gap-2 sm:gap-4">
          
          {/* Logo & Brand Identity (Original Transparent Logo, No Frame) */}
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0 whitespace-nowrap">
            <img 
              src="/assets/logo.svg" 
              alt="ULIS Connect Logo" 
              className="h-9 sm:h-10 xl:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
              onError={(e) => { e.target.src = "/assets/logo.png"; }}
            />
            
            <div className="flex flex-col shrink-0 whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-bold text-sm sm:text-base xl:text-lg tracking-tight text-slate-900 group-hover:text-rose-600 transition-colors uppercase whitespace-nowrap leading-none">
                  ULIS CONNECT
                </span>
                <span className="hidden md:inline-block text-[9px] xl:text-[10px] font-mono tracking-wider uppercase px-1.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/70 whitespace-nowrap leading-none">
                  PODCAST
                </span>
              </div>
              <span className="hidden xl:inline-block text-[10px] text-rose-500/90 font-medium whitespace-nowrap pt-0.5 leading-none">
                Lắng nghe để thấu hiểu, kết nối để sẻ chia
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links - Strictly 1 single row with flex-nowrap and whitespace-nowrap */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-rose-50/60 p-1 rounded-full border border-rose-100/80 backdrop-blur-sm flex-nowrap shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2.5 xl:px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-white rounded-full transition-all duration-200 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* VOXEN Action Buttons */}
          <div className="hidden sm:flex items-center gap-1.5 xl:gap-2.5 shrink-0 flex-nowrap whitespace-nowrap">
            <button
              onClick={onOpenConfession}
              className="inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 xl:py-2 text-xs font-semibold text-rose-900 bg-white hover:bg-rose-50 hover:text-rose-950 border border-rose-200/80 rounded-full transition-all shadow-minimal active:scale-98 whitespace-nowrap shrink-0"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span>Gửi tâm sự</span>
            </button>
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-3.5 xl:px-4 py-1.5 xl:py-2 text-xs font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 hover:opacity-95 rounded-full transition-all shadow-pink-glow active:scale-98 whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Đặt phòng A6</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-rose-900 hover:text-rose-700 hover:bg-rose-50 focus:outline-none transition-colors shrink-0"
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
        <div className="lg:hidden border-t border-rose-100 bg-white/98 backdrop-blur-2xl px-5 pt-4 pb-6 space-y-2 shadow-clean animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold text-rose-900 hover:text-rose-950 hover:bg-rose-50 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-rose-500" />
                  <span>{link.label}</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-rose-400" />
              </a>
            );
          })}
          <div className="pt-3 flex flex-col gap-2 border-t border-rose-100">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenConfession(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-rose-900 bg-rose-50 hover:bg-rose-100 hover:text-rose-950 rounded-full transition-colors flex items-center justify-center gap-2 border border-rose-200/60"
            >
              <HeartHandshake className="w-4 h-4 text-rose-500" />
              <span>Gửi tâm sự ẩn danh</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
              className="w-full py-2.5 px-4 text-xs font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 rounded-full shadow-pink-glow flex items-center justify-center gap-2"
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
