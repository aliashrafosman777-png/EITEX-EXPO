'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';
import { visitorTickets } from '@/lib/visitor-tickets';

const labels = {
  en: {
    title: 'Your ticket to', emphasis: 'EITEX Expo.',
    intro: 'Three visitor passes for students, tourism professionals and business owners.',
    compare: 'Compare visitor tickets', ticketTitle: 'Choose your pass',
    currency: 'EGP', perPerson: 'per person', select: 'Select pass', selected: 'Selected',
  },
  ar: {
    title: 'تذكرتك إلى', emphasis: 'معرض إيتكس.',
    intro: 'ثلاث فئات من تذاكر الحضور تناسب الطلاب والعاملين في قطاع السياحة وأصحاب الشركات.',
    compare: 'قارن تذاكر الحضور', ticketTitle: 'اختر تذكرتك',
    currency: 'جنيه مصري', perPerson: 'للفرد', select: 'اختر التذكرة', selected: 'تم الاختيار',
  },
};

type TicketId = (typeof visitorTickets)[number]['id'];

export default function TicketsPage() {
  const { language, copy } = useLanguage();
  const [selectedId, setSelectedId] = useState<TicketId | null>(null);
  const page = labels[language];
  const { event } = copy;
  const prices = new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-EG');

  return (
    <main className="visitor-tickets">
      <section className="visitor-hero" aria-labelledby="visitor-title">
        <div className="site-container visitor-hero-layout">
          <div className="visitor-hero-copy">
            <p className="eyebrow">{event.name} <span aria-hidden="true">/</span> {copy.nav.tickets}</p>
            <h1 id="visitor-title">{page.title}<em>{page.emphasis}</em></h1>
            <p className="visitor-intro">{page.intro}</p>
            <a href="#visitor-passes" className="button-primary">{page.compare} <span aria-hidden="true">↓</span></a>
            <div className="visitor-event">
              <span>{event.dates}</span>
              <span>{event.venue} <span aria-hidden="true">·</span> {event.district}</span>
            </div>
          </div>

          <div className="visitor-art" aria-hidden="true">
            <Image className="visitor-art-map" src="/assets/world-map.png" fill alt="" sizes="(max-width: 767px) 90vw, 50vw" />
            <span className="visitor-orbit" />
            <span className="visitor-orbit visitor-orbit-inner" />
            <div className="visitor-art-pass visitor-art-pass-back" />
            <div className="visitor-art-pass visitor-art-pass-mid" />
            <div className="visitor-art-pass visitor-art-pass-front">
              <div className="visitor-art-mark">
                <Image src="/assets/sponsors/eitex-white.webp" alt="" width={360} height={200} priority />
                <span>{event.dates}</span>
              </div>
              <div className="visitor-art-stub"><span /></div>
            </div>
            <Image className="visitor-plane" src="/assets/plane.png" width={1664} height={945} alt="" />
          </div>
        </div>
      </section>

      <section id="visitor-passes" className="visitor-catalog section-light" aria-labelledby="visitor-passes-title">
        <div className="site-container">
          <h2 id="visitor-passes-title" className="content-title">{page.ticketTitle}</h2>
          <div className="visitor-grid" role="group" aria-labelledby="visitor-passes-title">
            {visitorTickets.map((ticket) => {
              const titleId = `visitor-${ticket.id}`;
              const active = selectedId === ticket.id;
              return (
                <article className="visitor-pass" data-tone={ticket.tone} data-selected={active} key={ticket.id} aria-labelledby={titleId}>
                  <div className="visitor-pass-front">
                    <h3 id={titleId}>{ticket[language].name}</h3>
                    <p className="visitor-audience">{ticket[language].audience}</p>
                    <p className="visitor-price">
                      <strong>{prices.format(ticket.price)}</strong>
                      <span>{page.currency} <small>{page.perPerson}</small></span>
                    </p>
                    <ul className="visitor-benefits">
                      {ticket[language].benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
                    </ul>
                  </div>
                  <div className="visitor-pass-end">
                    <button type="button" aria-pressed={active}
                      aria-describedby={titleId} onClick={() => setSelectedId(ticket.id)}>
                      <span>{active ? page.selected : page.select}</span><span aria-hidden="true">{active ? '✓' : '↗'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
