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

  const planeX = useTransform(scrollYProgress, [0, 1], ['0vw', '-61vw']);
  const planeY = useTransform(scrollYProgress, [0, 1], ['0vh', '100vh']);
  const planeScale = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.82, 0.72]);
  const planeRotate = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <div ref={journeyRef} className="flight-journey">
      <Hero />

      <section id="discover" className="flight-arrival" aria-label="The journey continues">
        <div className="arrival-grid" aria-hidden="true" />
        <div className="arrival-glow" aria-hidden="true" />
        <div className="arrival-route" aria-hidden="true" />
      </section>

      <motion.div
        className="journey-plane"
        style={
          reduceMotion
            ? undefined
            : { x: planeX, y: planeY, scale: planeScale, rotate: planeRotate }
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
