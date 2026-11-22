'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Hero from '@/components/Hero';

export default function FlightJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  });

  const planeX = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], ['0vw', '-8vw', '-32vw', '-61vw']);
  const planeY = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], ['0vh', '18vh', '53vh', '100vh']);
  const planeScale = useTransform(
    scrollYProgress,
    [0, 0.12, 0.8, 0.86, 0.92, 1],
    [1, 0.9, 0.5, 1.18, 0.97, 1],
  );
  const planeRotate = useTransform(scrollYProgress, [0, 0.15, 0.45, 0.78, 1], [0, 15, 58, 96, 112]);
  const planeOpacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.14, 0.8, 0.86, 1],
    [1, 1, 0, 0, 1, 1],
  );
  const trailLength = useTransform(scrollYProgress, [0, 0.94], [0, 1]);
  const trailOpacity = useTransform(scrollYProgress, [0, 0.06, 1], [0, 1, 1]);

  return (
    <div ref={journeyRef} className="flight-journey">
      <Hero />

      <section id="discover" className="flight-arrival" aria-label="The journey continues">
        <div className="arrival-grid" aria-hidden="true" />
        <div className="arrival-glow" aria-hidden="true" />
      </section>

      <svg
        className="journey-trail"
        viewBox="0 0 1000 2000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="trail-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <mask id="flight-trail-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="2000">
            <motion.path
              d="M 730 555 C 665 735 485 1065 150 1500"
              fill="none"
              stroke="white"
              strokeWidth="42"
              strokeLinecap="round"
              style={reduceMotion ? undefined : { pathLength: trailLength }}
            />
          </mask>
        </defs>

        <motion.g mask="url(#flight-trail-mask)" style={reduceMotion ? undefined : { opacity: trailOpacity }}>
          <path
            d="M 730 555 C 665 735 485 1065 150 1500"
            className="trail-dots trail-dots-glow"
            filter="url(#trail-glow)"
          />
          <path
            d="M 730 555 C 665 735 485 1065 150 1500"
            className="trail-dots trail-dots-core"
          />
        </motion.g>
      </svg>

      <motion.div
        className="journey-plane"
        style={
          reduceMotion
            ? undefined
            : { x: planeX, y: planeY, scale: planeScale, rotate: planeRotate, opacity: planeOpacity }
        }
      >
        <Image
          src="/assets/plane.png"
          alt="A glowing aircraft continuing into the exhibition journey"
          width={1664}
          height={945}
          priority
          className="h-auto w-full object-contain"
        />
      </motion.div>
    </div>
  );
}
