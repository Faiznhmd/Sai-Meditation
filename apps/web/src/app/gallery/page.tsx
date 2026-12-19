import type { Metadata } from 'next';
import Image from 'next/image';
import { galleryChapters } from '@/data/content';

export const metadata: Metadata = { title: 'Gallery' };

export default function Gallery() {
  return <>
    <section className="page-hero"><p className="eyebrow">A LITTLE SPACE FOR INSPIRATION</p><h1>Learning. Stillness. Discovery.</h1><p>A visual moodboard of the spirit behind the program.</p></section>
    <div className="section-wrap gallery">
      {galleryChapters.map((chapter,i) => <section key={chapter.title} className="gallery-chapter" aria-labelledby={`chapter-${i+1}`}>
        <div className="gallery-heading"><h2 id={`chapter-${i+1}`}>{chapter.title}</h2><p>{chapter.text}</p></div>
        <div className="gallery-mosaic">{chapter.photos.map((photo,j) => <figure key={photo.src}>
          <Image src={photo.src} alt={photo.alt} fill preload={i === 0 && j === 0} sizes={j === 0 ? '(max-width: 800px) 100vw, 45vw' : '(max-width: 800px) 50vw, 23vw'}/>
          <figcaption>{photo.label}</figcaption>
        </figure>)}</div>
      </section>)}
      <p className="gallery-note">Illustrative stock photography from Unsplash, not photographs of Sai Meditation facilities, students or classes. An authentic program gallery awaits approved photographs and participant consent.</p>
    </div>
  </>;
}
