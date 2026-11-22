'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const artY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const pathOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section ref={heroRef} className="hero-section" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-haze" aria-hidden="true" />

      <div className="site-container relative z-10 grid min-h-screen items-center gap-10 pb-16 pt-32 lg:grid-cols-[0.86fr_1.14fr] lg:pb-20 lg:pt-36">
        <div className="relative z-20 max-w-2xl">
          <motion.h1
            id="hero-title"
            className="hero-title"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22 }}
          >
            <span className="text-gold">All destinations.</span>
            <span className="block text-white">
              <em>One</em> departure.
            </span>
          </motion.h1>
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
          >
            <a href="#discover" className="button-primary">
              Explore the exhibition
            </a>
            <a href="#programme" className="button-secondary">
              View programme
            </a>
          </motion.div>
        </div>

        <motion.div className="hero-art" style={reduceMotion ? undefined : { y: artY }}>
          <Image
            src="/assets/world-map.png"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-contain opacity-45"
            aria-hidden="true"
          />
          <motion.div
            className="absolute inset-0"
            style={reduceMotion ? undefined : { opacity: pathOpacity }}
            aria-hidden="true"
          >
            <Image src="/assets/light-trails.png" alt="" fill priority className="object-contain opacity-65" />
          </motion.div>

          <motion.div
            className="exhibition-ticket"
            initial={reduceMotion ? false : { opacity: 0, y: 30, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 1, delay: 0.45 }}
          >
            <div className="ticket-main">
              <div className="ticket-brand">EITEX EXPO</div>
              <p className="ticket-kicker">Tourism exhibition pass</p>
              <p className="ticket-title">Exhibition ticket</p>
              <p className="ticket-subtitle">All destinations</p>
              <div className="ticket-meta">
                <span>Passenger<strong>Explorer</strong></span>
                <span>Gate<strong>Anywhere</strong></span>
                <span>Boarding<strong>Now</strong></span>
              </div>
            </div>
            <div className="ticket-stub">
              <div className="barcode" aria-hidden="true" />
              <strong>EITEX</strong>
              <span>008927</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <a href="#discover" className="scroll-cue" aria-label="Scroll to discover">
        <span aria-hidden="true" />
        Scroll to discover
      </a>
    </section>
  );
}
