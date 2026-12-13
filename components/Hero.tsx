'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/components/LanguageProvider';

export default function Hero() {
  const { copy } = useLanguage();
  const { event, home } = copy;
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const pathOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={heroRef} className="hero-section" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-haze" aria-hidden="true" />

      <div className="site-container hero-layout">
        <div className="hero-copy">
          <motion.p className="eyebrow mb-6" initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }}>
            {event.dates} · {event.city}
          </motion.p>
          <motion.h1 id="hero-title" className="hero-title" initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.22 }}>
            <span className="text-gold">{event.name}</span>
            <span className="hero-heading-line">{home.heroTitle}</span>
            <span className="hero-heading-line"><em>{home.heroTravel}</em></span>
            {home.heroExpo && <span className="hero-heading-line"><em>{home.heroExpo}</em></span>}
          </motion.h1>
          <motion.div className="mt-9 flex flex-wrap gap-4" initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.5 }}>
            <Link href="/exhibition-halls" className="button-primary">{home.explore}</Link>
            <Link href="/workshops" className="button-secondary">{home.viewProgramme}</Link>
          </motion.div>
          <motion.div className="event-facts mt-9" initial={false} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.62 }}>
            <div><span>{home.date}</span><strong>{event.dates}</strong></div>
            <div><span>{home.venue}</span><strong>{event.venue}</strong></div>
          </motion.div>
        </div>

        <div className="hero-art">
          <Image src="/assets/world-map.png" alt="" fill priority sizes="(max-width: 1024px) 100vw, 58vw" className="object-contain opacity-40" aria-hidden="true" />
          <motion.div className="absolute inset-0" style={reduceMotion ? undefined : { opacity: pathOpacity }} aria-hidden="true">
            <Image src="/assets/light-trails.png" alt="" fill priority className="object-contain opacity-55" />
          </motion.div>

          <div className="hero-plane-anchor" aria-hidden="true">
            <Image src="/assets/plane.png" alt="" width={1664} height={945} priority className="hero-plane-fallback" />
          </div>

          <motion.div className="exhibition-ticket" initial={false} animate={{ opacity: 1, y: 0, rotate: 4 }} transition={{ duration: 1, delay: 0.45 }}>
            <div className="ticket-main">
              <div className="ticket-brand">{event.name}</div>
              <p className="ticket-kicker">{home.heroTitle}</p>
              <p className="ticket-title">{event.fullName}</p>
              <p className="ticket-subtitle">{event.dates}</p>
              <div className="ticket-meta">
                <span>{home.location}<strong>{event.district}</strong></span>
                <span>{home.venue}<strong>{home.triumph}</strong></span>
                <span>{home.hall}<strong>{home.monaco}</strong></span>
              </div>
            </div>
            <div className="ticket-stub">
              <div className="barcode" aria-hidden="true" />
              <strong>{event.name}</strong>
              <span dir="ltr">{event.ticketCode}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <a href="#about-eitex" className="scroll-cue" aria-label={home.scrollLabel}>
        <span aria-hidden="true" />
        {home.scroll}
      </a>
    </section>
  );
}
