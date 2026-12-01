'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/lib/context/AppContext';
import { getPricingPulse } from '@/lib/api/services';
import { MICRO_MARKETS } from '@/lib/data/markets';
const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const Navigation=createContext({open:false,toggle:()=>{},close:()=>{}});
function HomeNavigationProvider({children}:{children:React.ReactNode}){const [open,setOpen]=useState(false);return <Navigation.Provider value={{open,toggle:()=>setOpen(v=>!v),close:()=>setOpen(false)}}>{children}</Navigation.Provider>}
function MenuButton(){const {open,toggle}=useContext(Navigation);return <button className="icon-btn menu" type="button" aria-label="Open menu" aria-expanded={open} onClick={toggle}><svg viewBox="0 0 18 18"><path d="M2 5h14M2 9h14M2 13h14"/></svg></button>}
function MobileNav({children}:{children:React.ReactNode}){const {open,close}=useContext(Navigation);return <nav className={'mobile'+(open?' open':'')} aria-label="Mobile" onClick={close}>{children}<Link href="/account">Sign in</Link></nav>}
function ThemeButton(){const {theme,toggleTheme}=useApp();return <button className="icon-btn" type="button" onClick={toggleTheme} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'}><svg viewBox="0 0 18 18">{theme==='dark'?<><circle cx="9" cy="9" r="3.5"/><path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M3.7 14.3l1.4-1.4M12.9 5.1l1.4-1.4"/></>:<path d="M15 11.2A6.5 6.5 0 0 1 6.8 3a6.5 6.5 0 1 0 8.2 8.2Z"/>}</svg></button>}
function AccountLink(){return <Link className="acct-btn" href="/account"><span className="av"><svg viewBox="0 0 16 16"><circle cx="8" cy="5.5" r="3"/><path d="M2.5 14.5c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5"/></svg></span><span className="lbl">Sign in</span></Link>}
function PulseTrack(){const [items,setItems]=useState(MICRO_MARKETS.map(m=>({market:m.name,price:m.currentAvgPrice,change1y:m.priceChange1Y})));useEffect(()=>{let active=true;getPricingPulse().then(v=>{if(active&&v.length)setItems(v)}).catch(()=>{});return()=>{active=false}},[]);return <div className="pulse-track">{[...items,...items].map((p,i)=><span className="pulse-item" key={i}>{p.market}<b>{inr(p.price)}/sq ft</b><span className={p.change1y>=0?'up':'down'}>{p.change1y>=0?'▲':'▼'} {Math.abs(p.change1y)}%</span></span>)}</div>}

export function DemoHeader({ home = false }: { home?: boolean }) {
  const links = [
    { label: 'Intelligence', href: home ? '#score' : '/#score' },
    { label: 'Markets', href: home ? '#markets' : '/markets' },
    { label: 'Listings', href: home ? '#listings' : '/listings' },
    { label: 'Tools', href: home ? '#tools' : '/#tools' },
    { label: 'Why us', href: home ? '#why' : '/#why' },
    { label: 'Magazine', href: home ? '#magazine' : '/#magazine' },
    { label: 'Contact', href: home ? '#request' : '/#request' },
  ];
  const report = home ? '#request' : '/#request';
  return (
    <HomeNavigationProvider>
      <div className="pulse" aria-label="Pricing Pulse">
        <div className="pulse-tag"><i />PRICING PULSE</div>
        <div className="pulse-run"><PulseTrack /></div>
        <div className="pulse-note">Market pricing · indicative values</div>
      </div>
      <header className="demo-navbar">
        <div className="wrap">
          <div className="nav">
            <Link className="brand" href="/" aria-label="NextMillion Realty home">
              <Image className="logo-img" src="/images/nextmillion-mark.png" alt="" width={34} height={40} />
              <span className="brand-word"><span className="metal">NextMillion</span><small>REALTY</small></span>
            </Link>
            <nav className="links" aria-label="Main">{links.map(link => <Link key={link.label} href={link.href}>{link.label}</Link>)}</nav>
            <div className="acts">
              <ThemeButton />
              <AccountLink />
              <Link className="btn btn-gold" href={report}>Get free report <span className="arr">↗</span></Link>
              <MenuButton />
            </div>
          </div>
          <MobileNav>
            {links.map(link => <Link key={link.label} href={link.href}>{link.label}</Link>)}
            <Link href={report} style={{color:'var(--gold-hi)'}}>Get free report ↗</Link>
          </MobileNav>
        </div>
      </header>
    </HomeNavigationProvider>
  );
}