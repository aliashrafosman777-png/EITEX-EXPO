'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

const footerLinks = [
  { key: 'home', href: '/' },
  { key: 'about', href: '/about' },
  { key: 'exhibition', href: '/exhibition-halls' },
  { key: 'programme', href: '/workshops' },
  { key: 'sponsor', href: '/sponsor' },
  { key: 'tickets', href: '/tickets' },
  { key: 'contact', href: '/contact' },
] as const;

export default function SiteFooter() {
  const { copy } = useLanguage();
  const { event, footer, nav } = copy;
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <div className="footer-intro">
          <div>
            <p className="footer-kicker">{event.name} <span aria-hidden="true">/</span> {event.district}</p>
            <h2>{footer.headline}<br /><em>{footer.emphasis}</em></h2>
          </div>
          <Link href="/contact" className="footer-contact">{footer.getInTouch}</Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label={nav.home}>
              <Image
                src="/assets/eitex-logo-transparent-trimmed.png"
                alt={event.name}
                width={510}
                height={290}
                className="footer-logo"
              />
            </Link>
            <p>{event.fullName}</p>
          </div>
          <nav aria-label={nav.navigation} className="footer-nav">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="footer-link">
              {nav[link.key]}
            </Link>
          ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <p>{event.dates} <span aria-hidden="true">·</span> {event.venue}, {event.city}</p>
          <p>© {event.name} <span aria-hidden="true">·</span> {event.organizer}</p>
          <a href={event.phoneHref} dir="ltr">{event.phone}</a>
        </div>
      </div>
    </footer>
  );
}
