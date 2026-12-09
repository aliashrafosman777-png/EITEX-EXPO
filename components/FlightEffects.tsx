'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, type RefObject } from 'react';
import { useLanguage } from '@/components/LanguageProvider';

type Point = { x: number; y: number };
type Panel = { top: number; bottom: number; arrival: number; light: boolean };
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// Sample the SVG curve to anchor each aircraft at its section's arrival point.
function sampleRoute(points: Point[], y: number) {
  const index = points.findIndex((point, i) => i > 0 && point.y >= y);
  const end = index < 0 ? points.length - 1 : index;
  const a = points[Math.max(0, end - 1)];
  const b = points[end];
  const t = clamp((y - a.y) / Math.max(1, b.y - a.y));
  const smooth = t * t * (3 - 2 * t);
  return {
    x: a.x + (b.x - a.x) * smooth,
    y: a.y + (b.y - a.y) * t,
  };
}

export default function FlightEffects({ journeyRef }: { journeyRef: RefObject<HTMLDivElement | null> }) {
  const { language } = useLanguage();
  const svgRef = useRef<SVGSVGElement>(null);
  const revealRef = useRef<SVGRectElement>(null);
  const lightClipRef = useRef<SVGClipPathElement>(null);
  const darkClipRef = useRef<SVGClipPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const id = useId().replaceAll(':', '');

  useEffect(() => {
    const root = journeyRef.current;
    const svg = svgRef.current;
    const plane = planeRef.current;
    const pop = popRef.current;
    if (!root || !svg || !plane || !pop) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let points: Point[] = [];
    let panels: Panel[] = [];
    let viewport = window.innerHeight;
    let rootTop = 0;
    let heroWidth = 0;
    let travelWidth = 0;
    let frame = 0;
    let measureFrame = 0;
    let activeScene: string | null = null;
    let heldX = 0;
    let heldWidth = 0;
    let heldY = 0;
    let popAnimation: Animation | undefined;

    const render = () => {
      frame = 0;
      if (!points.length) return;
      if (motionPreference.matches) {
        popAnimation?.cancel();
        activeScene = null;
        delete root.dataset.flightReady;
        plane.style.opacity = '0';
        svg.style.opacity = '0';
        return;
      }
      root.dataset.flightReady = 'true';
      svg.style.opacity = '1';
      const scroll = Math.max(0, window.scrollY - rootTop);
      const start = points[0];
      const firstArrival = panels[0].arrival - viewport * 0.48;
      const departAt = Math.max(0, start.y - viewport * 0.58);
      const departure = clamp((scroll - departAt) / Math.max(1, firstArrival - departAt));
      const y = scroll < firstArrival
        ? start.y + (panels[0].arrival - start.y) * departure
        : Math.min(scroll + viewport * 0.48, points[points.length - 1].y);
      const section = panels.findIndex((panel, index) =>
        y >= panel.arrival && y < (panels[index + 1]?.arrival ?? panel.bottom),
      );
      let scene = scroll < firstArrival && departure < (activeScene === 'hero' ? 0.3 : 0.26)
        ? 'hero' : 'transit';

      if (section >= 0) {
        const panel = panels[section];
        const nextArrival = panels[section + 1]?.arrival ?? panel.bottom;
        const sectionScene = `section-${section + 2}`;
        // A shorter, viewport-capped hold keeps the pop-out visible even in
        // tall sections. The dead band avoids flicker around the threshold.
        const holdDistance = Math.min((nextArrival - panel.arrival) * 0.32, viewport * 0.22);
        const leaveAt = activeScene === sectionScene ? holdDistance : Math.max(0, holdDistance - 20);
        scene = y - panel.arrival < leaveAt ? sectionScene : 'transit';
      }

      if (scene !== activeScene) {
        const previousScene = activeScene;
        const currentStyle = window.getComputedStyle(pop);
        const currentFrame = { transform: currentStyle.transform, opacity: currentStyle.opacity };
        popAnimation?.cancel();
        if (scene === 'transit') {
          if (previousScene) {
            // Time-based exit finishes gently even if scrolling stops midway.
            popAnimation = pop.animate([
              { ...currentFrame, offset: 0 },
              { transform: 'scale(1.06)', opacity: 1, offset: 0.24 },
              { transform: 'scale(0.42)', opacity: 0, offset: 1 },
            ], { duration: 480, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'both' });
          } else {
            pop.style.opacity = '0';
          }
        } else {
          pop.style.opacity = '1';
          if (scene === 'hero') {
            heldX = start.x;
            heldWidth = heroWidth;
          } else {
            heldX = sampleRoute(points, panels[section].arrival).x;
            heldWidth = travelWidth;
          }
          // Same restrained overshoot and settling rhythm as portfolio About.
          if (previousScene !== null || scene !== 'hero') {
            popAnimation = pop.animate([
              { transform: 'scale(0.42)', opacity: 0, offset: 0 },
              { transform: 'scale(1.08)', opacity: 1, offset: 0.42 },
              { transform: 'scale(0.96)', opacity: 1, offset: 0.68 },
              { transform: 'scale(1.02)', opacity: 1, offset: 0.84 },
              { transform: 'scale(1)', opacity: 1, offset: 1 },
            ], { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
          }
        }
        activeScene = scene;
      }
      if (scene === 'hero') {
        heldX = start.x;
        heldWidth = heroWidth;
        heldY = start.y;
      } else if (scene !== 'transit') {
        heldX = sampleRoute(points, panels[section].arrival).x;
        heldWidth = travelWidth;
        heldY = panels[section].arrival;
      }
      // Anchor to the section, not the viewport, including during the pop-out.
      // Only the trail advances along the curved route during the hidden leg.
      plane.dataset.flightState = scene;
      plane.style.width = `${heldWidth}px`;
      plane.style.opacity = '1';
      plane.style.transform = `translate3d(${heldX}px, ${heldY}px, 0) translate(-50%, -50%)`;
      revealRef.current?.setAttribute('height', `${departure > 0 ? Math.max(0, y - travelWidth * 0.24) : 0}`);
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(render); };
    const measure = () => {
      measureFrame = 0;
      const rootRect = root.getBoundingClientRect();
      const anchor = root.querySelector<HTMLElement>('.hero-plane-anchor');
      if (!anchor) return;
      const anchorRect = anchor.getBoundingClientRect();
      const width = root.clientWidth;
      viewport = window.innerHeight;
      rootTop = rootRect.top + window.scrollY;
      heroWidth = anchorRect.width;
      const mobile = width < 768;
      travelWidth = width < 360 ? 60 : mobile ? 72 : width < 1024 ? 130 : Math.min(220, Math.max(176, width * (220 / 1920)));
      const firstHeading = root.querySelector<HTMLElement>('#about-eitex .journey-title');
      const headingRect = firstHeading?.getBoundingClientRect();
      const laneGap = Math.min(128, Math.max(88, 88 + (width - 1536) * (40 / 384)));
      const desktopLane = headingRect
        ? language === 'ar' ? width - (headingRect.right - rootRect.left) - laneGap : headingRect.left - rootRect.left - laneGap
        : Math.max(130, (width - 1500) / 2 + 130);
      const laneCenter = width < 360 ? 38 : mobile ? 44 : width < 1024 ? 85 : Math.max(120, desktopLane);
      const lane = language === 'ar' ? width - laneCenter : laneCenter;
      const sway = mobile ? 9 : 30;
      points = [{ x: anchorRect.left - rootRect.left + heroWidth / 2, y: anchorRect.top - rootRect.top + anchorRect.height / 2 }];
      panels = Array.from(root.querySelectorAll<HTMLElement>('.journey-panel')).map((element, index) => {
        const rect = element.getBoundingClientRect();
        const top = rect.top - rootRect.top;
        const bottom = top + rect.height;
        const arrival = top + (mobile ? 155 : 210);
        const direction = index % 2 ? -1 : 1;
        points.push({ x: lane - direction * sway, y: arrival });
        points.push({ x: lane + direction * sway, y: arrival + (bottom - arrival) * 0.55 });
        points.push({ x: lane - direction * sway, y: bottom - 40 });
        return { top, bottom, arrival, light: element.classList.contains('journey-panel-ivory') };
      });
      let path = `M ${points[0].x} ${points[0].y}`;
      points.slice(1).forEach((point, index) => {
        const previous = points[index];
        const dy = (point.y - previous.y) / 3;
        path += ` C ${previous.x} ${previous.y + dy}, ${point.x} ${point.y - dy}, ${point.x} ${point.y}`;
      });
      svg.setAttribute('viewBox', `0 0 ${width} ${root.offsetHeight}`);
      svg.querySelectorAll('path').forEach((element) => element.setAttribute('d', path));
      revealRef.current?.setAttribute('width', `${width}`);
      const rectFor = (top: number, bottom: number) => {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', '0');
        rect.setAttribute('y', `${top}`);
        rect.setAttribute('width', `${width}`);
        rect.setAttribute('height', `${bottom - top}`);
        return rect;
      };
      lightClipRef.current?.replaceChildren(...panels.filter((panel) => panel.light).map((panel) => rectFor(panel.top, panel.bottom)));
      darkClipRef.current?.replaceChildren(rectFor(0, panels[0].top), ...panels.filter((panel) => !panel.light).map((panel) => rectFor(panel.top, panel.bottom)));
      render();
    };
    const onResize = () => { if (!measureFrame) measureFrame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(onResize);
    observer.observe(root);
    const hero = root.querySelector('.hero-section');
    if (hero) observer.observe(hero);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    motionPreference.addEventListener('change', onResize);
    onResize();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      observer.disconnect();
      popAnimation?.cancel();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      motionPreference.removeEventListener('change', onResize);
      delete root.dataset.flightReady;
    };
  }, [journeyRef, language]);

  return (
    <div className="flight-effects" aria-hidden="true">
      <svg ref={svgRef} className="flight-route" preserveAspectRatio="none">
        <defs>
          <clipPath id={`${id}-reveal`}><rect ref={revealRef} x="0" y="0" width="0" height="0" /></clipPath>
          <clipPath id={`${id}-light`} ref={lightClipRef} />
          <clipPath id={`${id}-dark`} ref={darkClipRef} />
        </defs>
        <g clipPath={`url(#${id}-reveal)`}>
          <path className="flight-dots flight-dots-gold" clipPath={`url(#${id}-dark)`} />
          <path className="flight-dots flight-dots-black" clipPath={`url(#${id}-light)`} />
        </g>
      </svg>
      <div ref={planeRef} className="flight-aircraft">
        <div ref={popRef} className="flight-aircraft-pop">
          <Image src="/assets/plane.png" alt="" width={1664} height={945} priority sizes="(max-width: 767px) 85vw, 520px" />
        </div>
      </div>
    </div>
  );
}
