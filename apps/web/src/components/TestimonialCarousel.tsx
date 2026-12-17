'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from './Icons';

const testimonials = [
  {
    quote: "After just one month, my daughter's memory improved so much she could recall entire chapters. Her confidence has soared!",
    name: 'Mrs. Ketaki Sharma',
    detail: 'Parent of 12-year-old daughter',
  },
  {
    quote: 'The focus techniques helped my son reduce homework time by 2 hours daily while scoring higher marks. This program is life-changing!',
    name: 'Mr. Raviraj Patel',
    detail: 'Parent of 14-year-old son',
  },
  {
    quote: 'My child went from hitting mental blocks during exams to winning a national memory competition. The transformation is unbelievable.',
    name: 'Mrs. Rajamma Reddy',
    detail: 'Parent of 16-year-old son',
  },
];

export function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const item = testimonials[active];

  return (
    <div className="testimonial-carousel" role="region" aria-roledescription="carousel" aria-label="Parent testimonials">
      <blockquote key={active}>
        <span aria-hidden="true">“</span>
        <p>{item.quote}</p>
        <footer><strong>{item.name}</strong><small>{item.detail}</small></footer>
      </blockquote>
      <div className="testimonial-controls">
        <button type="button" aria-label="Previous testimonial" onClick={() => setActive((active + testimonials.length - 1) % testimonials.length)}><ArrowLeft/></button>
        <div>{testimonials.map((_, index) => <button key={index} type="button" aria-label={`Show testimonial ${index + 1}`} aria-pressed={active === index} className={active === index ? 'selected' : ''} onClick={() => setActive(index)} />)}</div>
        <button type="button" aria-label="Next testimonial" onClick={() => setActive((active + 1) % testimonials.length)}><ArrowRight/></button>
      </div>
    </div>
  );
}
