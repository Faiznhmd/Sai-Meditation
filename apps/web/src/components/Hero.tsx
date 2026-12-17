'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { photos } from '@/data/content';
import { Lotus } from './Brand';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from './Icons';
const slides = [
  { image: photos.hero, kicker: 'VDK SCIENCE BRAIN GYM', title: <>The World&apos;s First<br/><em>Complete</em> Brain Development Program.</>, text: 'Where Ancient Wisdom Meets Modern Neuroscience. A 360-degree cognitive development program that trains nine brain regions.' },
  { image: photos.learning, kicker: 'MORE THAN LEARNING. A WAY OF THINKING.', title: <>Small discoveries.<br/><em>Extraordinary</em> minds.</>, text: 'Memory, focus, logic and creativity. Explore age-specific practice designed around every stage of learning.' },
  { image: photos.nature, kicker: 'THREE CIVILIZATIONS. ONE CURRICULUM.', title: <>Rooted in wisdom.<br/>Ready for <em>life.</em></>, text: 'Indian inner mastery, Japanese discipline and Chinese strategic thinking come together in one structured pathway.' },
];
export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReduced(media.matches); update(); media.addEventListener('change',update); return () => media.removeEventListener('change',update); }, []);
  useEffect(() => { if (paused || reduced) return; const timer = setInterval(() => setActive(i => (i + 1) % slides.length), 5000); return () => clearInterval(timer); }, [paused, reduced]);
  return <section className="hero" aria-label="Discover Sai Meditation" aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)}>
    <h1 className="sr-only">Sai Meditation &amp; VDK Science Brain Gym</h1>{slides.map((slide,i) => <div key={i} className={`hero-slide ${active === i ? 'active' : ''}`} aria-hidden={active !== i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of 3`}><div className="hero-photo" style={{backgroundImage:`url('${slide.image}')`}}/><div className="hero-shade"/><div className="hero-content"><p className="eyebrow light"><span/> {slide.kicker}</p><h2>{slide.title}</h2><p className="hero-description">{slide.text}</p><div className="actions"><Link className="button saffron" href="/contact#discovery" tabIndex={active === i ? 0 : -1}>Book a free discovery session <ArrowUpRight/></Link><Link className="text-link light" href="#programs" tabIndex={active === i ? 0 : -1}>Explore programs <ArrowRight/></Link></div><div className="hero-caption"><Lotus className="tiny-lotus"/> Where spirituality meets achievement</div></div></div>)}
    <div className="hero-bottom"><span className="photo-note">Illustrative photography</span><div className="slider-controls"><button aria-label="Previous slide" onClick={() => setActive((active + 2) % 3)}><ArrowLeft/></button><div className="dots">{slides.map((_,i) => <button key={i} className={active === i ? 'selected' : ''} aria-label={`Show slide ${i+1}`} aria-pressed={active === i} onClick={() => setActive(i)}/>)}</div><button aria-label="Next slide" onClick={() => setActive((active + 1) % 3)}><ArrowRight/></button><button className="pause" aria-label={paused || reduced ? 'Play slideshow' : 'Pause slideshow'} onClick={() => {setPaused(!(paused || reduced));setReduced(false);}}>{paused || reduced ? <Play/> : <Pause/>}</button></div><span className="slide-number">0{active+1} <span>/ 03</span></span></div>
  </section>;
}
