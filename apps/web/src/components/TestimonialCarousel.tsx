'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from './Icons';

const testimonials = [
  {
    theme: 'On memory and confidence',
    quote: "After just one month, my daughter's memory improved so much she could recall entire chapters. Her confidence has soared!",
    name: 'Mrs. Ketaki Sharma',
    detail: 'Parent of 12-year-old daughter',
  },
  {
    theme: 'On focus and homework',
    quote: 'The focus techniques helped my son reduce homework time by 2 hours daily while scoring higher marks. This program is life-changing!',
    name: 'Mr. Raviraj Patel',
    detail: 'Parent of 14-year-old son',
  },
  {
    theme: 'On exams and competition',
    quote: 'My child went from hitting mental blocks during exams to winning a national memory competition. The transformation is unbelievable.',
    name: 'Mrs. Rajamma Reddy',
    detail: 'Parent of 16-year-old son',
  },
];

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const step = (by: number) => setActive((active + by + testimonials.length) % testimonials.length);

  return (
    <div className="voices" role="region" aria-roledescription="carousel" aria-label="Parent testimonials">
      <div className="voices-stage" aria-live="polite">
        {testimonials.map((item, index) => (
          <blockquote key={item.name} className={active === index ? 'active' : ''} aria-hidden={active !== index}>
            <div><small>{item.theme}</small><p>“{item.quote}”</p></div>
            <footer><strong>{item.name}</strong>{item.detail}</footer>
          </blockquote>
        ))}
      </div>
      <div className="voices-nav">
        <div className="voices-names">
          {testimonials.map((item, index) => <button key={item.name} type="button" aria-label={`Show testimonial ${index + 1}, ${item.name}`} aria-pressed={active === index} onClick={() => setActive(index)}>{item.name}</button>)}
        </div>
        <div className="voices-arrows">
          <button type="button" aria-label="Previous testimonial" onClick={() => step(-1)}><ArrowLeft/></button>
          <button type="button" aria-label="Next testimonial" onClick={() => step(1)}><ArrowRight/></button>
        </div>
      </div>
    </div>
  );
}
