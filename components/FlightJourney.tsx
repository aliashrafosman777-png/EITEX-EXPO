'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Hero from '@/components/Hero';

const flightPath = 'M 730 555 C 865 720 770 945 515 1045 C 310 1125 260 1325 150 1500';

export default function FlightJourney() {
  const journeyRef = useRef<HTMLDivElement>(null);
  const [planeTravel, setPlaneTravel] = useState(['0vw', '-8vw', '-32vw', '-61vw']);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const updatePlaneTravel = () => {
      if (window.innerWidth <= 640) {
        setPlaneTravel(['0vw', '-2vw', '-8vw', '-15vw']);
      } else if (window.innerWidth <= 1023) {
        setPlaneTravel(['0vw', '-4vw', '-13vw', '-24vw']);
      } else {
        setPlaneTravel(['0vw', '-8vw', '-32vw', '-61vw']);
      }
    };

    updatePlaneTravel();
    window.addEventListener('resize', updatePlaneTravel);
    return () => window.removeEventListener('resize', updatePlaneTravel);
  }, []);

  const planeX = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], planeTravel);
  const planeY = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], ['0vh', '18vh', '53vh', '100vh']);
  const planeScale = useTransform(
    scrollYProgress,
    [0, 0.12, 0.8, 0.86, 0.92, 1],
    [1, 0.9, 0.5, 1.18, 0.97, 1],
  );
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
              d={flightPath}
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
            d={flightPath}
            className="trail-dots trail-dots-glow"
            filter="url(#trail-glow)"
          />
          <path
            d={flightPath}
            className="trail-dots trail-dots-core"
          />
        </motion.g>
      </svg>

      <motion.div
        className="journey-plane"
        style={
          reduceMotion
            ? undefined
            : { x: planeX, y: planeY, scale: planeScale, opacity: planeOpacity }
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
