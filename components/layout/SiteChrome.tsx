'use client';
import {usePathname} from 'next/navigation';
import {PricingPulse} from './PricingPulse';
import {Navbar} from './Navbar';
import {Footer} from './Footer';
import {DemoHeader} from './DemoHeader';
export function SiteHeader(){const pathname=usePathname();if(pathname==='/')return null;if(pathname==='/markets'||pathname.startsWith('/markets/')||pathname==='/listings'||pathname.startsWith('/listings/'))return <div className='nm-demo nm-directory-chrome'><DemoHeader/></div>;return <><PricingPulse/><Navbar/></>}
export function SiteFooter(){return usePathname()==='/'?null:<Footer/>}