import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CTA } from '@/components/Content';
import { ArrowRight } from '@/components/Icons';
import { aboutDetail } from '@/data/content';

export const metadata: Metadata = { title: 'Our approach', description: 'Explore the VDK Science Brain Gym mission and the Four-Stream Method.' };

const streamPhotos: Record<string, { src: string; alt: string }> = {
  Veda: { src: '/images/hero-india.jpg', alt: 'A row of lit clay oil lamps' },
  Dao: { src: '/images/hero-china.jpg', alt: 'A round moon gate opening onto a green garden' },
  Kami: { src: '/images/hero-japan.jpg', alt: 'A stone lantern in a moss garden' },
  Science: { src: '/images/hero-brain.jpg', alt: 'A glowing outline of a brain above an open hand' },
};
const dot = (name: string) => `stream stream-${name.toLowerCase()}`;

export default function About() {
  const about = aboutDetail();
  const longest = Math.max(...about.rule.ages.map(a => a.to));
  return <div className="about">
    <section className="about-hero">
      <div className="about-hero-copy">
        <p className="eyebrow">VEDA DAO KAMI SCIENCE</p>
        <h1>Four streams. <em>One learning journey.</em></h1>
        <p>VDKS Brain Gym is the education division of Veda Dao Kami Science. It brings together Indian, Chinese and Japanese wisdom with modern brain science.</p>
        <Link className="text-link" href="#streams">Meet the four streams <ArrowRight/></Link>
      </div>
      <div className="about-arches">{about.streams.map(stream => <figure key={stream.name}>
        <Image src={streamPhotos[stream.name].src} alt={streamPhotos[stream.name].alt} fill preload sizes="(max-width: 900px) 25vw, 13vw"/>
        <figcaption><strong>{stream.name}</strong>{stream.civilization}</figcaption>
      </figure>)}</div>
    </section>

    <section className="section-wrap about-who" aria-labelledby="who">
      <div><h2 id="who" className="eyebrow">WHO WE ARE</h2><p className="about-statement">{about.intro}</p></div>
      <div className="about-pledges">{about.statements.map(s => <figure key={s.label}><figcaption>{s.label}</figcaption><blockquote>{s.text}</blockquote></figure>)}
        <p className="fine-print">These statements are supplied by the program provider and have not been independently verified. Outcomes vary and are not guaranteed.</p>
      </div>
    </section>

    <section className="section-wrap about-family" aria-labelledby="family">
      <div className="program-heading"><p className="eyebrow">WHERE WE FIT</p><h2 id="family">One family of programs.</h2></div>
      <ol className="family-tree">
        <li className="family-root"><strong>Veda Dao Kami Science</strong><span>Parent brand</span></li>
        <li><strong>SAI Meditation</strong><span>Flagship methodology for adults</span></li>
        <li><strong>VDKS Brain Gym</strong><span>Education division</span>
          <ol><li><Link href="/brain-gym/little-warriors"><strong>Little Warriors</strong><span>Ages 6–11 · 9 weekends</span></Link></li><li><Link href="/brain-gym/young-champions"><strong>Young Champions</strong><span>Ages 12–17 · 12 weeks</span></Link></li></ol>
        </li>
      </ol>
    </section>

    <section id="streams" className="section-wrap about-streams" aria-labelledby="streams-title">
      <div className="program-heading"><p className="eyebrow">THE FOUR-STREAM METHOD</p><h2 id="streams-title">Four ways of learning, woven together.</h2></div>
      <ol className="stream-cards">{about.streams.map(stream => <li key={stream.name}>
        <p className={dot(stream.name)}>{stream.civilization}</p>
        <h3>{stream.name}</h3>
        <p className="stream-principle">{stream.principle}</p>
        <p className="stream-practice"><span>For children</span>{stream.practice}</p>
      </li>)}</ol>
    </section>

    <section className="section-wrap about-skills" aria-labelledby="skills">
      <div className="program-heading"><p className="eyebrow">THE FIVE SUPER SKILLS</p><h2 id="skills">Five skills every session builds.</h2><p>Each skill draws mainly on one stream, with support from others.</p></div>
      <ol className="skill-list">{about.skills.map(skill => <li key={skill.name}>
        <h3>{skill.name}</h3>
        <dl><div><dt>Led by</dt><dd><span className={dot(skill.primary)}>{skill.primary}</span></dd></div><div><dt>Supported by</dt><dd>{skill.secondary.map(s => <span key={s} className={dot(s)}>{s}</span>)}</dd></div></dl>
      </li>)}</ol>
    </section>

    <section className="section-wrap about-rule" aria-labelledby="rule">
      <div><p className="eyebrow">CHILD ADAPTATION</p><h2 id="rule">The seven-second rule.</h2><p>{about.rule.intro}</p><p className="about-principle">{about.rule.principle}</p></div>
      <div className="hold-chart">
        {about.rule.ages.map(age => <div key={age.ages} className="hold-row">
          <p><strong>{age.ages}</strong>{age.method}</p>
          <div className="hold-track" role="img" aria-label={`${age.ages}: hold for ${age.hold}`} style={{ '--from': age.from / longest, '--to': age.to / longest } as CSSProperties}><span/></div>
          <p className="hold-value">{age.hold}</p>
        </div>)}
        <div className="hold-scale" aria-hidden="true">{Array.from({ length: longest + 1 }, (_, i) => <span key={i}>{i}s</span>)}</div>
      </div>
    </section>

    <section className="section-wrap about-heart" aria-labelledby="heart">
      <p className="eyebrow light">THE HEART-FIRST PRINCIPLE</p>
      <h2 id="heart">“{about.heart.quote}”</h2>
      <p className="about-heart-line">{about.heart.line}</p>
      <p className="about-heart-note">{about.heart.intro.replace(/:$/, '.')} {about.heart.note} The Seven-Second and Heart-First principles are child adaptations of the SAI Meditation methodology, not medical or therapeutic claims.</p>
    </section>
    <CTA/>
  </div>;
}
