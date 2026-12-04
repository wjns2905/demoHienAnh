import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onOpenVoiceModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Trang chủ', href: '#hero' },
    { label: 'Về dự án', href: '#about' },
    { label: 'Lợi ích', href: '#benefits' },
    { label: 'Các số Podcast', href: '#podcast' },
    { label: 'Cảm nhận ULISers', href: '#connection-wall' },
    { label: 'Liên hệ', href: '#footer' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121B16]/95 backdrop-blur-xl border-b border-[#2E4337] shadow-studio-glow py-2.5'
          : 'bg-[#121B16]/90 backdrop-blur-md border-b border-white/10 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Original Logo + ULIS CONNECT | U-Podcast */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0 whitespace-nowrap"
          >
            <img
              src="./assets/logo.svg"
              alt="ULIS Connect Logo"
              className="h-9 sm:h-10 w-auto object-contain brightness-0 invert opacity-95 group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = './assets/logo.png';
              }}
            />
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-bold text-sm sm:text-base tracking-wider text-[#F4EFE6] uppercase">
                  ULIS CONNECT
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#C46036]/20 text-[#F0A482] border border-[#C46036]/40">
                  U-Podcast
                </span>
              </div>
              <span className="hidden md:block text-[10px] text-[#C5BEAF] font-light tracking-wide">
                Mỗi tiếng nói, một kết nối
              </span>
            </div>
          </a>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 px-2 py-1 rounded-full border border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-[#E5DEC9] hover:text-white hover:bg-white/10 rounded-full transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Highlight CTA: Gửi tâm sự */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenVoiceModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-all shadow-terracotta active:scale-95 whitespace-nowrap"
            >
              <span>Gửi tâm sự</span>
              <Mail className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenVoiceModal}
              className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#FAF7F1] bg-[#C46036]"
            >
              <span>Gửi tâm sự</span>
              <Mail className="w-3 h-3" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#F4EFE6] hover:bg-white/10 transition-colors"
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#2E4337] bg-[#121B16] px-5 pt-4 pb-6 space-y-1.5 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-[#E5DEC9] hover:text-white hover:bg-white/5 rounded-xl transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="w-4 h-4 text-[#C46036]" />
            </a>
          ))}
          <div className="pt-3 border-t border-[#2E4337]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVoiceModal();
              }}
              className="w-full py-3 rounded-full text-xs font-semibold text-[#FAF7F1] bg-[#C46036] hover:bg-[#A84D28] transition-colors flex items-center justify-center gap-2 shadow-terracotta"
            >
              <Mail className="w-4 h-4" />
              <span>Gửi tâm sự ẩn danh ngay</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
