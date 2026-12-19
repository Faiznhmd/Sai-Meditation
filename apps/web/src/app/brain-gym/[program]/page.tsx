import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Certificate } from '@/components/Certificate';
import { CTA } from '@/components/Content';
import { ArrowRight, ArrowUpRight } from '@/components/Icons';
import { programDetail, programSlugs, type ProgramSlug } from '@/data/content';

const isProgram = (slug: string): slug is ProgramSlug => (programSlugs as readonly string[]).includes(slug);

export function generateStaticParams() { return programSlugs.map(program => ({ program })); }
export async function generateMetadata({ params }: { params: Promise<{ program: string }> }) {
  const { program } = await params;
  return { title: isProgram(program) ? programDetail(program).name : 'Program' };
}

export default async function Program({ params }: { params: Promise<{ program: string }> }) {
  const { program } = await params;
  if (!isProgram(program)) notFound();
  const detail = programDetail(program);
  const other = programDetail(programSlugs.find(slug => slug !== program)!);

  return <div className={`program program-${program}`}>
    <section className="program-hero">
      <div className="program-hero-copy">
        <p className="eyebrow">VDKS BRAIN GYM · AGES {detail.ages}</p>
        <h1>{detail.name}</h1>
        <p className="program-tagline">{detail.tagline}</p>
        <p className="program-endorsement">{detail.subtitle}. {detail.endorsement}.</p>
        <div className="actions">
          <Link className="button saffron" href="/contact#discovery">Book a free discovery session <ArrowUpRight/></Link>
          <Link className="text-link" href="#curriculum">See the curriculum <ArrowRight/></Link>
        </div>
      </div>
      <figure className="program-hero-photo">
        <Image src={detail.photo.src} alt={detail.photo.alt} fill preload sizes="(max-width: 900px) 100vw, 54vw" style={{ objectPosition: detail.photo.position }}/>
        <figcaption>Illustrative photography · not program participants</figcaption>
      </figure>
    </section>

    <dl className="program-facts">{detail.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>

    <section className="section-wrap program-aims" aria-labelledby="aims">
      <div><p className="eyebrow">WHAT WE WORK TOWARDS</p><h2 id="aims">{detail.aimsIntro}</h2></div>
      <ul>{detail.aims.map(aim => <li key={aim}>{aim}</li>)}</ul>
    </section>

    <section id="curriculum" className="section-wrap program-curriculum" aria-labelledby="curriculum-title">
      <div className="program-heading"><p className="eyebrow">THE CURRICULUM</p><h2 id="curriculum-title">{detail.weeks.length} {detail.unit.toLowerCase()}s, four streams.</h2><p>Every {detail.unit.toLowerCase()} has one theme, explored through attention, flow, practice and the brain.</p></div>
      <div className="stream-head" aria-hidden="true"><span>{detail.unit}</span>{detail.streams.map(stream => <span key={stream.name} className={`stream stream-${stream.name.toLowerCase()}`}><strong>{stream.name}</strong>{stream.focus}</span>)}</div>
      <ol className="week-list">{detail.weeks.map(week => <li key={week.number}>
        <h3><span><span className="sr-only">{detail.unit} </span>{week.number}</span>{week.theme}</h3>
        <dl>{week.cells.map(cell => <div key={cell.stream}><dt className={`stream stream-${cell.stream.toLowerCase()}`}>{cell.stream}</dt><dd>{cell.text}</dd></div>)}</dl>
      </li>)}</ol>
    </section>

    <section className="section-wrap program-levels" aria-labelledby="levels">
      <div className="program-heading"><p className="eyebrow">CERTIFICATION</p><h2 id="levels">Four levels to grow through.</h2><p>Recognition reflects attendance, home practice and the skills each {detail.learner} demonstrates.</p></div>
      <ol className="level-steps">{detail.levels.map(level => <li key={level.name}><p className="level-range">{level.completion}</p><h3>{level.name}</h3><ul>{level.requirements.map(item => <li key={item}>{item}</li>)}</ul></li>)}</ol>
      <dl className="program-awards">{detail.awards.map(award => <div key={award.name}><dt>{award.name}</dt><dd>{award.who}</dd></div>)}</dl>
      <p className="fine-print">Program statements follow the framework document. Final management approval is required for delivery, certification and outcome language.</p>
    </section>

    <Certificate program={detail.slug} name={detail.name} endorsement={detail.endorsement} levels={detail.levels}/>

    <section className="section-wrap program-family" aria-labelledby="family">
      <div className="program-heading"><p className="eyebrow">{detail.involvement.toUpperCase()}</p><h2 id="family">You are part of the practice.</h2></div>
      <ol className="journey">{detail.touchpoints.map(point => <li key={point.title}><span className="journey-step">{point.when}</span><h3>{point.title}</h3><p>{point.purpose}</p></li>)}</ol>
    </section>

    <Link className="program-switch section-wrap" href={`/brain-gym/${other.slug}`}><span><small>For ages {other.ages}</small>{other.name}</span><ArrowRight/></Link>
    <CTA/>
  </div>;
}
