'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SLIDES } from '@/lib/constants';
import Link from 'next/link';

export default function HeroSlider() {
  const [index, setIndex] = useState(0); // slide ke berapa yang sedang tampil
  const total = SLIDES.length;
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false
);

useEffect(() => {
  if (hovered || paused || prefersReducedMotion) return;
  const timer = setInterval(next, 5000);
  return () => clearInterval(timer);
}, [hovered, paused, prefersReducedMotion, next]);

useEffect(() => {
  if (hovered || paused) return;
  const timer = setInterval(next, 5000);
  return () => clearInterval(timer);
}, [hovered, paused, next]);

  return (
    <section
      className="relative h-[320px] w-full overflow-hidden bg-primary sm:h-[420px] lg:h-[520px]"
      aria-roledescription="carousel"
      aria-label="Sorotan layanan RS Husada"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}

      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prev();
        } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                next();
            }
        }}
        onTouchStart={(e) => {
  touchStartX.current = e.touches[0]?.clientX ?? null;
}}
onTouchEnd={(e) => {
  if (touchStartX.current === null) return;
  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
  const diffX = endX - touchStartX.current;
  touchStartX.current = null;

  if (Math.abs(diffX) < 50) return;
  if (diffX < 0) {
    next();
  } else {
    prev();
  }
}}
      
    >
      {SLIDES.map((s, i) => (
        
        <div
          key={s.id}
          className={`absolute inset-0 ${prefersReducedMotion ? 'transition-none' : 'transition-opacity duration-700'} ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-hidden={i !== index}
        >
          <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10">
            <h2 className="max-w-xl text-2xl font-bold text-white sm:text-4xl lg:text-5xl">{s.title}</h2>
            <p className="mt-3 max-w-lg text-sm text-white/90 sm:text-lg">{s.text}</p>
            {s.cta && (
          <Link
           href={s.cta.href}
            className="mt-5 inline-flex w-fit items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow transition hover:bg-white/90 sm:text-base"
  >
             {s.cta.label}
            </Link>
             )}
          </div>
        </div>

      ))}
      <button onClick={prev} aria-label="Slide sebelumnya" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-1 text-2xl text-primary shadow hover:bg-white">‹</button>
<button onClick={next} aria-label="Slide berikutnya" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-1 text-2xl text-primary shadow hover:bg-white">›</button>

<button
  type="button"
  onClick={() => setPaused((p) => !p)}
  aria-label={paused ? 'Putar otomatis slide' : 'Jeda otomatis slide'}
  aria-pressed={paused}
  className="absolute right-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/70"
>
  {paused ? 'Putar' : 'Jeda'}
</button>

<div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2" role="tablist" aria-label="Pilih slide">
  {SLIDES.map((s, i) => (

    
    <button
      key={s.id}
      role="tab"
      aria-selected={i === index}
      aria-label={`Slide ${i + 1}`}
      onClick={() => setIndex(i)}
      className={`h-2.5 rounded-full transition-all ${i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/50'}`}
    />
  ))}
</div>

<div className="sr-only" aria-live="polite" aria-atomic="true">
  Slide {index + 1} dari {total}: {SLIDES[index]?.title}
</div>
    </section>
    
  );
}