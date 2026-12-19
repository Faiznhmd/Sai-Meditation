'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { heroPhotos } from '@/data/content';
import { Lotus } from './Brand';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from './Icons';

const slides = [
  {
    kicker: 'VDK SCIENCE BRAIN GYM',
    title: <>The World&apos;s First <em>Complete</em> Brain Development Program.</>,
    text: 'Where Ancient Wisdom Meets Modern Neuroscience. A 360-degree cognitive development program that trains nine brain regions.',
    note: '“World’s First” is the provider’s own description and has not been independently verified.',
    photos: heroPhotos.neuroscience,
  },
  {
    kicker: 'MORE THAN LEARNING. A WAY OF THINKING.',
    title: <>Small discoveries. <em>Extraordinary</em> minds.</>,
    text: 'Memory, focus, logic and creativity. Explore age-specific practice designed around every stage of learning.',
    photos: heroPhotos.learning,
  },
  {
    kicker: 'THREE CIVILIZATIONS. ONE CURRICULUM.',
    title: <>Rooted in wisdom. Ready for <em>life.</em></>,
    text: 'Indian inner mastery, Japanese discipline and Chinese strategic thinking come together in one structured pathway.',
    photos: heroPhotos.civilizations,
  },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { const media = matchMedia('(prefers-reduced-motion: reduce)'); const update = () => setReduced(media.matches); update(); media.addEventListener('change',update); return () => media.removeEventListener('change',update); }, []);
  useEffect(() => { if (paused || reduced) return; const timer = setInterval(() => setActive(i => (i + 1) % slides.length), 5000); return () => clearInterval(timer); }, [paused, reduced]);
  const stopped = paused || reduced;

  return <section className="hero" aria-label="Discover Sai Meditation" aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)}>
    <h1 className="sr-only">Sai Meditation &amp; VDK Science Brain Gym</h1>
    {slides.map((slide,i) => <div key={slide.kicker} className={`hero-slide ${active === i ? 'active' : ''}`} aria-hidden={active !== i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
      <div className="hero-copy">
        <p className="eyebrow">{slide.kicker}</p>
        <h2>{slide.title}</h2>
        <p className="hero-description">{slide.text}</p>
        <div className="actions">
          <Link className="button maroon" href="/contact#discovery" tabIndex={active === i ? 0 : -1}>Book a free discovery session <ArrowUpRight/></Link>
          <Link className="text-link" href="#programs" tabIndex={active === i ? 0 : -1}>Explore programs <ArrowRight/></Link>
        </div>
        {slide.note && <p className="hero-note">{slide.note}</p>}
      </div>
      <div className="hero-media">
        {slide.photos.map(photo => <figure key={photo.src}>
          <Image src={photo.src} alt={photo.alt} fill preload={i === 0} sizes="(max-width: 900px) 33vw, 18vw"/>
          <figcaption><strong>{photo.label}</strong>{photo.caption}</figcaption>
        </figure>)}
      </div>
    </div>)}
    <div className="hero-bar">
      <p className="hero-motto"><Lotus className="tiny-lotus"/> Where spirituality meets achievement</p>
      <div className="slider-controls">
        <button aria-label="Previous slide" onClick={() => setActive((active + slides.length - 1) % slides.length)}><ArrowLeft/></button>
        <div className="dots">{slides.map((slide,i) => <button key={slide.kicker} className={active === i ? 'selected' : ''} aria-label={`Show slide ${i+1}`} aria-pressed={active === i} onClick={() => setActive(i)}/>)}</div>
        <button aria-label="Next slide" onClick={() => setActive((active + 1) % slides.length)}><ArrowRight/></button>
        <button className="pause" aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'} onClick={() => {setPaused(!stopped);setReduced(false);}}>{stopped ? <Play/> : <Pause/>}</button>
        <span className="photo-note">Illustrative photography</span>
      </div>
    </div>
  </section>;
}
