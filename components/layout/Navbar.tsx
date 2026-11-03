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

  const navLinks = [
    { label: 'Listings', href: onHome ? '#listings' : '/#listings' },
    { label: 'Score', href: onHome ? '#score' : '/#score' },
    { label: 'Leaderboard', href: onHome ? '#leaderboard' : '/#leaderboard' },
    { label: 'Tools', href: onHome ? '#tools' : '/#tools' },
    { label: 'Magazine', href: onHome ? '#magazine' : '/#magazine' },
    { label: 'Independence', href: onHome ? '#independence' : '/#independence' },
  ];

  return (
    <header className={`header ${isScrolled ? 'shadow-sm' : ''}`}>
      <div className="wrap nav">
        {/* Brand */}
        <BrandLogo />

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex navlinks" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors py-1 relative text-[13px] tracking-normal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Account link */}
          <Link
            href="/account"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--gold)] transition-colors p-2 rounded hover:bg-[var(--card)] border border-transparent hover:border-[var(--line)]"
            title="User Dashboard & Reports"
          >
            <UserCircle className="w-4 h-4" />
            <span className="hidden md:inline">Account</span>
          </Link>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="iconbtn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#f0cf7a]" />
            ) : (
              <Moon className="w-4 h-4 text-[#8a5f14]" />
            )}
          </button>

          {/* Primary CTA */}
          <button
            onClick={() => openRequestModal()}
            className="btn gold"
          >
            <span>Get free report</span>
            <span aria-hidden="true">↗</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="iconbtn xl:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4 text-[var(--gold)]" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown matching demo .mobilelinks */}
      {isMobileMenuOpen && (
        <div className="wrap mobilelinks open xl:hidden border-t border-[var(--line)]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1"
            >
              {link.label === 'Independence' ? 'Independence policy' : link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[var(--line)] flex flex-col gap-2">
            <Link
              href="/account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xs text-[var(--muted)] hover:text-[var(--gold)] flex items-center gap-2 py-1"
            >
              <UserCircle className="w-3.5 h-3.5 text-[var(--bright)]" />
              <span>User Dashboard & Past Reports</span>
            </Link>
            <Link
              href="/listings"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-xs text-[var(--muted)] hover:text-[var(--gold)] flex items-center gap-2 py-1"
            >
              <span>Full Project Archive & Filter Table →</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
