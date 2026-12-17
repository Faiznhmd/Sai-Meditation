'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Lotus } from './Brand';
import { ArrowUpRight, ChevronDown, Close, InstagramIcon, LinkedInIcon, Menu, XLogoIcon } from './Icons';
const socials = [{ name: 'LinkedIn', Icon: LinkedInIcon }, { name: 'Instagram', Icon: InstagramIcon }, { name: 'X', Icon: XLogoIcon }];
export function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const path = usePathname();
  const close = () => { setOpen(false); setDropdown(false); };
  return <><div className="announcement">Ancient wisdom. Growing minds. Limitless possibilities. <span>Discover the VDK approach <ArrowUpRight/></span></div><header className="site-header"><Link href="/" className="brand" onClick={close} aria-label="Welcome to Sai Meditation home"><Lotus/><span><small>WELCOME TO</small><strong>Sai Meditation</strong></span></Link><button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <Close/> : <Menu/>}</button><nav id="main-navigation" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation" onKeyDown={e => { if (e.key === 'Escape') {setDropdown(false);setOpen(false);} }}><Link href="/" aria-current={path === '/' ? 'page' : undefined} onClick={close}>Home</Link><Link href="/about" aria-current={path === '/about' ? 'page' : undefined} onClick={close}>About</Link><div className="dropdown" onMouseEnter={() => setDropdown(true)} onMouseLeave={() => setDropdown(false)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(false); }}><button aria-expanded={dropdown} aria-controls="program-menu" onClick={() => setDropdown(!dropdown)}>Brain Jam <ChevronDown className="chevron"/></button><div id="program-menu" className="dropdown-menu" hidden={!dropdown}><Link href="/brain-jam/little-warriors" onClick={close}>Little Warriors <ArrowUpRight/></Link><Link href="/brain-jam/young-champions" onClick={close}>Young Champions <ArrowUpRight/></Link></div></div><Link href="/franchise" onClick={close}>Franchise</Link><Link href="/gallery" onClick={close}>Gallery</Link>  <Link href="/contact" onClick={close}>Contact</Link><Link href="/login" onClick={close}>Login</Link></nav><div className="socials" aria-label="Social profiles pending verification">{socials.map(({ name, Icon }) => <button key={name} disabled title={`${name} profile has not been supplied`} aria-label={`${name}: profile not yet available`}><Icon/></button>)}</div></header></>;
}
