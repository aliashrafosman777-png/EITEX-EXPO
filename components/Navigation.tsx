'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';

const leftLinks = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'exhibition', href: '/exhibition-halls' },
] as const;

const rightLinks = [
  { key: 'programme', href: '/workshops' },
  { key: 'sponsor', href: '/sponsor' },
  { key: 'tickets', href: '/tickets' },
] as const;

const allLinks = [
  ...leftLinks, ...rightLinks, { key: 'contact', href: '/contact' },
] as const;

export default function Navigation() {
  const { language, setLanguage, copy } = useLanguage();
  const pathname = usePathname();
  const currentPath = pathname.replace(/\/$/, '') || '/';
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

  const toggleLanguage = () => setLanguage(language === 'en' ? 'ar' : 'en');
  const languageButton = () => (
    <button type="button" onClick={toggleLanguage} className="language-switch nav-language-switch" aria-label={copy.nav.switchTo} title={copy.nav.switchTo}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.8 2.5 4.2 5.5 4.2 9S14.8 18.5 12 21c-2.8-2.5-4.2-5.5-4.2-9S9.2 5.5 12 3Z" /></svg>
      <span>{language === 'en' ? 'Arabic' : 'الإنجليزية'}</span>
    </button>
  );

  return (
    <>
      <header
        data-scrolled={isScrolled}
        className={`site-header fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-500 ${
          isScrolled ? 'top-3 w-[95%] max-w-[1380px]' : 'top-5 w-[94%] max-w-[1340px] md:top-6 md:w-[92%]'
        }`}
      >
        <nav
          aria-label={copy.nav.navigation}
          className={`nav-glass relative rounded-full transition-all duration-500 ${
            isScrolled
              ? 'nav-glass-scrolled min-h-[74px] px-6 py-3 md:min-h-[82px] md:px-10'
              : 'min-h-[82px] px-7 py-3.5 md:min-h-[94px] md:px-11 md:py-4'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="hidden items-center gap-7 xl:flex xl:gap-9">
              {leftLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${currentPath === link.href ? 'nav-link-active' : ''}`}
                  aria-current={currentPath === link.href ? 'page' : undefined}
                >
                  {copy.nav[link.key]}
                  <span aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="h-8 w-8 xl:hidden" aria-hidden="true" />

            <div className="hidden items-center gap-4 xl:flex 2xl:gap-6">
              {rightLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${currentPath === link.href ? 'nav-link-active' : ''}`}
                  aria-current={currentPath === link.href ? 'page' : undefined}
                >
                  {copy.nav[link.key]}
                  <span aria-hidden="true" />
                </Link>
              ))}
              <Link href="/contact" className={`nav-cta ${currentPath === '/contact' ? 'nav-cta-active' : ''}`} aria-current={currentPath === '/contact' ? 'page' : undefined}>
                {copy.nav.contact}
              </Link>
            </div>

            <div className="mobile-nav-actions xl:hidden">
              <button
              type="button"
              className="relative z-20 flex h-9 w-9 items-center justify-center text-[#102842]"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? copy.nav.close : copy.nav.open}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">{isOpen ? copy.nav.close : copy.nav.open}</span>
              <span className={`hamburger ${isOpen ? 'hamburger-open' : ''}`} aria-hidden="true" />
            </button>
            </div>
          </div>

          {languageButton()}

          <Link
            href="/"
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full px-3"
            aria-label={copy.nav.home}
          >
            <Image
              src="/assets/eitex-logo-transparent-trimmed.png"
              alt={copy.event.name}
              width={510}
              height={290}
              priority
              className={`w-auto object-contain drop-shadow-[0_2px_2px_rgba(16,40,66,0.12)] transition-all duration-500 ${
                isScrolled ? 'h-[64px] sm:h-[72px]' : 'h-[70px] sm:h-[80px] md:h-[86px]'
              }`}
            />
          </Link>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col items-center gap-5 overflow-y-auto bg-[#f8f5ed]/95 px-6 pt-28 pb-8 backdrop-blur-xl transition-all duration-500 sm:gap-8 xl:hidden ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="my-auto flex flex-col items-center gap-5 sm:gap-8">
        {allLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            aria-current={currentPath === link.href ? 'page' : undefined}
            className={`font-serif text-3xl transition-colors hover:text-[#80601d] ${
              currentPath === link.href ? 'text-[#80601d]' : 'text-[#102842]'
            }`}
          >
            {copy.nav[link.key]}
          </Link>
        ))}
        </div>
      </div>
    </>
  );
}
