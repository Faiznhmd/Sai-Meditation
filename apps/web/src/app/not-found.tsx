import Link from 'next/link';
import { ArrowRight } from '@/components/Icons';
export default function NotFound(){return <section className="page-hero"><p className="eyebrow">404 · A MOMENT TO REORIENT</p><h1>This path isn’t here.</h1><Link href="/" className="button maroon">Return home <ArrowRight/></Link></section>;}
