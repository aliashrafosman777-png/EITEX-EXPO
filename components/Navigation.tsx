'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const leftLinks = [
  { label: 'Discover', href: '#discover' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Programme', href: '#programme' },
];

const rightLinks = [{ label: 'Visit', href: '#visit' }];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  const allLinks = [...leftLinks, ...rightLinks, { label: 'Get updates', href: '#visit' }];

  return (
    <>
      <header
        className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
          isScrolled ? 'top-3 w-[95%] max-w-[1380px]' : 'top-5 w-[94%] max-w-[1340px] md:top-6 md:w-[92%]'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className={`relative rounded-full border backdrop-blur-2xl transition-all duration-500 ${
            isScrolled
              ? 'min-h-[74px] border-white/10 bg-[#04101f]/90 px-6 py-3 shadow-[0_18px_40px_rgba(0,0,0,0.45)] md:min-h-[82px] md:px-10'
              : 'min-h-[82px] border-white/15 bg-[#071b32]/70 px-7 py-3.5 shadow-[0_20px_55px_rgba(0,0,0,0.3)] md:min-h-[94px] md:px-11 md:py-4'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="hidden items-center gap-7 lg:flex xl:gap-9">
              {leftLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                  <span aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="h-8 w-8 lg:hidden" aria-hidden="true" />

            <div className="hidden items-center gap-7 lg:flex">
              {rightLinks.map((link) => (
                <a key={link.href} href={link.href} className="nav-link">
                  {link.label}
                  <span aria-hidden="true" />
                </a>
              ))}
              <a href="#visit" className="nav-cta">
                Get updates
              </a>
            </div>

            <button
              type="button"
              className="relative z-20 flex h-9 w-9 items-center justify-center text-white lg:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
              <span className={`hamburger ${isOpen ? 'hamburger-open' : ''}`} aria-hidden="true" />
            </button>
          </div>

          <a
            href="#top"
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.045] px-3 shadow-[0_0_28px_rgba(223,189,101,0.08)]"
            aria-label="Eitex Expo home"
          >
            <Image
              src="/assets/eitex-logo-transparent-trimmed.png"
              alt="Eitex Expo"
              width={510}
              height={290}
              priority
              className={`w-auto object-contain drop-shadow-[0_0_14px_rgba(233,199,104,0.34)] transition-all duration-500 ${
                isScrolled ? 'h-[64px] sm:h-[72px]' : 'h-[70px] sm:h-[80px] md:h-[86px]'
              }`}
            />
          </a>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[#030d19]/98 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {allLinks.map((link, index) => (
          <a
            key={`${link.href}-${index}`}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className="font-serif text-3xl text-white transition-colors hover:text-[#dfbd65]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
