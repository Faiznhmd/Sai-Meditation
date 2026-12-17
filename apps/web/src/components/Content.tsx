import Link from 'next/link';
import { section, programs, plain, type Block } from '@/data/content';
import { ArrowUpRight, Compass, Info, Mountain, Puzzle, Sprout } from './Icons';
const programIcons = [Sprout, Compass, Puzzle, Mountain];
export function SourceContent({ title }: { title: string }) {
  return <div className="source-content">{section(title).map((b,i) => <ContentBlock key={i} block={b.text ? { ...b, text: plain(b.text) } : b}/>)}</div>;
}
export function ContentBlock({ block }: { block: Block }) {
  if (block.type === 'table' && block.rows) return <div className="table-scroll" tabIndex={0} role="region" aria-label={`${block.rows[0].join(' and ')} table`}><table><thead><tr>{block.rows[0].map((cell,i) => <th key={i} scope="col">{cell}</th>)}</tr></thead><tbody>{block.rows.slice(1).map((row,i) => <tr key={i}>{row.map((cell,j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
  return <p>{block.text}</p>;
}
export function SectionTitle({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id?: string }) { return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2>{text && <p className="section-description">{text}</p>}</div>; }
export function ProgramCards() { return <div className="program-grid">{programs.map((p,i) => { const Symbol = programIcons[i]; return <article className="program-card" key={p.title}><div className="program-top"><span className="program-symbol"><Symbol/></span><span className="age">AGES {p.age}</span></div><h3>{p.title}</h3><p>{p.description}</p><ul>{p.skills.map(s => <li key={s}>{s}</li>)}</ul><Link href="/contact#discovery" className="text-link">Explore your child’s pathway <ArrowUpRight/></Link></article>; })}</div>; }
export function ClaimNote({ children }: { children?: React.ReactNode }) { return <aside className="claim-note"><Info/><p>{children || <>The following statements are supplied by the program provider and have not been independently verified. Outcomes vary; these are not guarantees. <Link href="/content-notes">Read the content review.</Link></>}</p></aside>; }
export function CTA() { return <section className="cta section-wrap"><div className="mandala" aria-hidden="true"/><p className="eyebrow light">THE FIRST STEP STARTS WITH CURIOSITY</p><h2>Invest in skills that<br/>last a <em>lifetime.</em></h2><p>Enrol in VDK Science Brain Gym, where we don&apos;t just teach subjects—we build minds that excel.</p><div className="cta-actions"><Link href="/enrolment" className="button saffron">Enrol now <ArrowUpRight/></Link><Link href="/contact#discovery" className="button maroon">Book a free discovery session <ArrowUpRight/></Link></div><small>Availability and cohort placement require confirmation. No scarcity or guaranteed-outcome claim is shown.</small></section>; }
