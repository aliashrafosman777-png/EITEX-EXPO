'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const cardSelector = [
  '.rate-grid article',
  '.sponsor-grid article',
  '.sponsor-logo-card',
  '.visitor-pass',
  '.sector-grid article',
  '.audience-grid article',
  '.statement-card',
  '.model-card',
  '.programme-block',
  '.target-card',
  '.contact-card',
  '.reason-list li',
  '.benefit-list > div',
  '.check-list li',
  '.journey-line-item',
  '.event-detail-list > div',
  '.finale-details > div',
  '.hall-card',
  '.topic-list > *',
  '.partner-row > div',
].join(', ');

const copySelector = '.content-title, .journey-title, .inner-page-title';

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;

    const main = document.querySelector('main');
    if (!main) return;

    const elements = Array.from(main.querySelectorAll<HTMLElement>(`${cardSelector}, ${copySelector}`));
    const compactMotion = window.matchMedia('(max-width: 767px)').matches;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        element.classList.add('motion-entering');
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.05 });

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== 'site-reveal') return;
      const element = event.currentTarget as HTMLElement;
      element.classList.remove('motion-pending', 'motion-entering');
      element.classList.add('motion-complete');
    };

    elements.forEach((element) => {
      const isCopy = element.matches(copySelector);
      element.classList.add(isCopy ? 'motion-copy' : 'motion-card');
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.9 || bounds.bottom < 0) return;

      const siblings = Array.from(element.parentElement?.children ?? []);
      const index = Math.min(siblings.indexOf(element), 5);
      element.style.setProperty('--motion-delay', `${Math.max(0, index) * (compactMotion ? 30 : 65)}ms`);
      element.classList.add('motion-pending');
      element.addEventListener('animationend', onAnimationEnd);
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => {
        element.removeEventListener('animationend', onAnimationEnd);
        element.classList.remove('motion-pending', 'motion-entering');
        element.style.removeProperty('--motion-delay');
      });
    };
  }, [pathname]);

  return null;
}
