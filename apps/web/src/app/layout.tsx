import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'), title: { default:'Sai Meditation | VDK Science Brain Gym', template:'%s | Sai Meditation' }, description:'Explore VDK Science Brain Gym: a structured approach to memory, focus, creativity and lifelong learning, inspired by Indian, Japanese and Chinese wisdom.', openGraph:{type:'website',locale:'en_IN',siteName:'Sai Meditation'}, robots:{index:true,follow:true} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><a href="#main-content" className="skip-link">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/></body></html>; }
