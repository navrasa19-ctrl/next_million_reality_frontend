'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from './BrandLogo';
import { useApp } from '@/lib/context/AppContext';
import {
  Sun,
  Moon,
  Menu,
  X,
  UserCircle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { theme, toggleTheme, openRequestModal } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  const onHome = pathname === '/';

  // EXACT original navigation fields as requested
  const navLinks = [
    { label: 'About us', href: onHome ? '#about' : '/#about' },
    { label: 'Intelligence', href: onHome ? '#score' : '/#score' },
    { label: 'Market Data', href: onHome ? '#markets' : '/#markets' },
    { label: 'Tools', href: onHome ? '#tools' : '/#tools' },
    { label: 'Why Us?', href: onHome ? '#why-us' : '/#why-us' },
    { label: 'Magazine', href: onHome ? '#magazine' : '/#magazine' },
    { label: 'Contact us', href: onHome ? '#contact' : '/#contact' },
  ];

  return (
    <header className={`header ${isScrolled ? 'shadow-lg' : ''}`}>
      <div className="wrap nav">
        {/* Brand Lockup */}
        <BrandLogo size="md" />

        {/* Desktop Navigation Links styled with Emergent theme */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 navlinks" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#A1A5B0] hover:text-[#D9B878] transition-colors duration-200 py-1 font-mono text-[11px] tracking-[0.16em] uppercase whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}

          {/* Highlighted Listings Button at the Last Position */}
          <Link
            href="/listings"
            className="nav-listings-btn ml-1"
            title="Explore All Monitored Projects"
          >
            <span>Listings</span>
            <span className="live-dot" />
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Account link */}
          <Link
            href="/account"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#A1A5B0] hover:text-[#D9B878] transition-colors p-2 rounded-full hover:bg-white/5"
            title="User Dashboard & Reports"
          >
            <UserCircle className="w-4 h-4" />
            <span className="hidden xl:inline font-mono text-[11px] tracking-wider uppercase">Account</span>
          </Link>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="iconbtn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#D9B878]" />
            ) : (
              <Moon className="w-4 h-4 text-[#A8823F]" />
            )}
          </button>

          {/* Primary CTA with original text */}
          <button
            onClick={() => openRequestModal()}
            className="nav-cta-btn"
          >
            <span>Get free report</span>
            <span aria-hidden="true">↗</span>
          </button>

          {/* Mobile Menu Button - STRICTLY phone/mobile only */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="iconbtn menu-toggle-btn"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4 text-[#D9B878]" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="wrap mobilelinks open lg:hidden border-t border-white/10 py-4 bg-[#0A0B0E]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1.5 text-sm text-[#A1A5B0] hover:text-[#D9B878]"
            >
              {link.label}
            </a>
          ))}

          {/* Highlighted Listings Button for Mobile */}
          <div className="pt-2">
            <Link
              href="/listings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="nav-listings-btn justify-center text-center w-full py-2.5"
            >
              <span>Explore Project Listings</span>
              <span className="live-dot" />
            </Link>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xs text-[#A1A5B0] hover:text-[#D9B878] flex items-center gap-2 py-1"
            >
              <UserCircle className="w-4 h-4 text-[#D9B878]" />
              <span>User Dashboard & Past Reports</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
