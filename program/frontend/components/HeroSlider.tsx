'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { SLIDES } from '@/lib/constants';

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const total = SLIDES.length;
  const paused = hovered || focused || userPaused;
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [paused, next]);

  return (
    <section
      className="relative h-[320px] w-full overflow-hidden bg-primary sm:h-[420px] lg:h-[520px]"
      aria-roledescription="carousel"
      aria-label="Sorotan layanan RS Husada"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
      }}
      onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        setTouchX(null);
      }}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-hidden={i !== index}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary to-brand" />
          {!failed[s.id] && (
            <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover"
              onError={() => setFailed((f) => ({ ...f, [s.id]: true }))} />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-6 sm:px-10">
            <h2 className="max-w-xl text-2xl font-bold text-white sm:text-4xl lg:text-5xl">{s.title}</h2>
            <p className="mt-3 max-w-lg text-sm text-white/90 sm:text-lg">{s.text}</p>
            <Button asChild size="lg" className="mt-6 w-fit rounded-full bg-brand hover:bg-brand/90">
              <Link href={s.cta.href} tabIndex={i === index ? 0 : -1}>{s.cta.label}</Link>
            </Button>
          </div>
        </div>
      ))}

      <button onClick={prev} aria-label="Slide sebelumnya" className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-1 text-2xl text-primary shadow hover:bg-white">‹</button>
      <button onClick={next} aria-label="Slide berikutnya" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 px-3 py-1 text-2xl text-primary shadow hover:bg-white">›</button>

      <button
        onClick={() => setUserPaused((p) => !p)}
        aria-label={userPaused ? 'Putar slide otomatis' : 'Jeda slide otomatis'}
        className="absolute right-3 top-3 rounded-full bg-white/80 px-3 py-1 text-sm text-primary shadow hover:bg-white"
      >
        {userPaused ? '▶' : '❚❚'}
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

      <div className="sr-only" aria-live={paused ? 'polite' : 'off'}>
        Slide {index + 1} dari {total}: {SLIDES[index].title}
      </div>
    </section>
  );
}