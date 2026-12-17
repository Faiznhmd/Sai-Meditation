import type { SVGProps } from 'react';

/*
 * Single icon entry point for the site.
 * - Interface icons come from lucide-react (tree-shaken; only what is imported ships).
 * - Brand marks and cultural symbols are not in Lucide, so they are drawn here in the
 *   same 24px grid / round-stroke style so they sit naturally beside Lucide icons.
 * Size and stroke weight are set globally in globals.css (.lucide, .icon).
 */
export {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Compass,
  Info,
  Menu,
  Mountain,
  Pause,
  Play,
  Plus,
  Puzzle,
  Sparkle,
  Sprout,
  X as Close,
} from 'lucide-react';

type IconProps = SVGProps<SVGSVGElement>;

function Outline({ children, className = '', ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`icon ${className}`} {...props}>{children}</svg>;
}

/* Brand marks. LinkedIn and Instagram are outline renditions in the Lucide style
 * (LinkedIn no longer licenses its logo through Simple Icons). X uses the official
 * glyph from Simple Icons (CC0). */
export function LinkedInIcon(props: IconProps) {
  return <Outline {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></Outline>;
}
export function InstagramIcon(props: IconProps) {
  return <Outline {...props}><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></Outline>;
}
export function XLogoIcon({ className = '', ...props }: IconProps) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" className={`icon icon-solid ${className}`} {...props}><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>;
}

/* Cultural symbols for the three wisdom pillars. */
/** Indian Mind — a diya (oil lamp): inner light, attention, knowledge. */
export function DiyaIcon(props: IconProps) {
  return <Outline {...props}><path d="M12 3c2.2 2.6 3.2 4.6 3.2 6.1a3.2 3.2 0 0 1-6.4 0C8.8 7.6 9.8 5.6 12 3Z"/><path d="M3 13.5h18c-.9 3.9-4.3 6-9 6s-8.1-2.1-9-6Z"/><path d="M9 21.5h6"/></Outline>;
}
/** Japanese Craft — an ensō: the open brush circle of discipline and flow. */
export function EnsoIcon(props: IconProps) {
  return <Outline {...props}><path d="M17.8 5.2A8.6 8.6 0 1 0 20.6 12.6"/><path d="M17.8 5.2c.5.7.8 1.4 1 2.1" strokeWidth="2.6"/></Outline>;
}
/** Chinese Strategy — the Li trigram (☲) from the I Ching: clarity and foresight. */
export function TrigramIcon(props: IconProps) {
  return <Outline {...props}><path d="M4 6.5h16M4 12h6.5M13.5 12H20M4 17.5h16"/></Outline>;
}
