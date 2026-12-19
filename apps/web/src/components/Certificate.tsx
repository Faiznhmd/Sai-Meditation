'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { ProgramSlug } from '@/data/content';
import { Lotus } from './Brand';
import { ArrowUpRight } from './Icons';

type Level = { name: string; completion: string; certificateId: string };

/** Four-star ring from the framework's certificate design: gold Veda, orange Dao, purple Kami, white Science. */
function StreamRing() {
  const star = 'M0-11 2.9-2.9 11 0 2.9 2.9 0 11-2.9 2.9-11 0-2.9-2.9Z';
  return <svg className="cert-ring" viewBox="-50 -50 100 100" aria-hidden="true">
    <circle r="31" fill="none" stroke="currentColor" strokeWidth=".8"/><circle r="26" fill="none" stroke="currentColor" strokeWidth=".4" strokeDasharray="1 2.4"/>
    {([['#d9a520',0,-31],['#dd6f1e',31,0],['#7a4b94',0,31],['#ffffff',-31,0]] as const).map(([fill,x,y]) => <path key={fill} d={star} transform={`translate(${x} ${y})`} fill={fill} stroke="currentColor" strokeWidth=".8"/>)}
  </svg>;
}

function Seal({ label }: { label: string }) {
  return <svg className="cert-seal" viewBox="-60 -60 120 120" aria-hidden="true">
    {Array.from({ length: 24 }, (_,i) => <ellipse key={i} rx="5.5" ry="13" cy="-43" transform={`rotate(${i * 15})`} fill="var(--level)"/>)}
    <circle r="43" fill="var(--level)"/><circle r="37" fill="none" stroke="#fff" strokeWidth=".9" opacity=".75"/>
    <path d="M0-24C7-15 8-6 0 3-8-6-7-15 0-24ZM-5 3C-16 2-21-5-21-14-11-13-5-7-5 3ZM5 3C16 2 21-5 21-14 11-13 5-7 5 3Z" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round"/>
    <text y="20" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600" letterSpacing=".6">{label}</text>
  </svg>;
}

export function Certificate({ program, name, endorsement, levels }: { program: ProgramSlug; name: string; endorsement: string; levels: Level[] }) {
  const [active, setActive] = useState(0);
  const level = levels[active];
  return <section className="section-wrap program-certificate" aria-labelledby="certificate">
    <div className="cert-intro">
      <p className="eyebrow">THE CERTIFICATE</p>
      <h2 id="certificate">Something to be proud of.</h2>
      <p>Each level has its own colour and seal. Choose one to see its certificate.</p>
      <div className="cert-levels">{levels.map((item,i) => <button key={item.name} type="button" className={`cert-level-${i+1}`} aria-pressed={active === i} onClick={() => setActive(i)}><span>{item.name}</span><small>{item.completion}</small></button>)}</div>
      <p className="fine-print">Sample design for illustration. Final wording and design await management approval.</p>
      <Link className="text-link" href="/certificate-verification">Verify an issued certificate <ArrowUpRight/></Link>
    </div>
    <div className="cert-stage">
      <div className={`cert cert-${program} cert-level-${active+1}`} role="img" aria-label={`Sample ${name} certificate at ${level.name} level, with blank spaces for the name, date and signatures`}>
        <div className="cert-frame">
          <div className="cert-head"><Lotus className="cert-lotus"/><p className="cert-brand">Veda Dao Kami Science</p><p className="cert-division">VDKS BRAIN GYM</p><StreamRing/></div>
          <div className="cert-body">
            <p className="cert-kicker">{name} certificate</p>
            <p className="cert-title">{level.name}</p>
            <p className="cert-line">This certificate is presented to</p>
            <p className="cert-name">Participant’s name</p>
            <p className="cert-line">for completing the {name} program at {level.name} level ({level.completion}).</p>
            <p className="cert-endorsement">{endorsement}</p>
          </div>
          <div className="cert-foot">
            <p className="cert-sign">Founder,<br/>Veda Dao Kami Science</p>
            <p className="cert-sign">Certified<br/>Brain Coach</p>
            <Seal label={level.name.split(' ')[0].toUpperCase()}/>
            <p className="cert-qr"><span>QR code</span></p>
          </div>
          <p className="cert-id">Certificate ID {level.certificateId}</p>
          <span className="cert-sample">Sample</span>
        </div>
      </div>
    </div>
  </section>;
}
