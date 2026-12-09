'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function WorkshopsPage() {
  const { copy, language } = useLanguage();
  const { workshopsPage: page, data, event } = copy;
  const indexLabel = (index: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1);
  return (
    <main>
      <section className="content-section subpage-first-section section-light bg-[#f4f0e7] text-[#102842]">
        <div className="site-container">
          <p className="eyebrow mb-5">{page.themes}</p>
          <h1 className="content-title text-[#102842]">{page.themesTitle}</h1>
          <div className="topic-list mt-14">
            {data.workshopTopics.map((topic, index) => <article key={topic}><span>{indexLabel(index)}</span><h3>{topic}</h3></article>)}
          </div>
        </div>
      </section>

      <section className="content-section bg-[#07182c]">
        <div className="site-container grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-5">{page.networking}</p>
            <h2 className="content-title">{page.networkingTitle}</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">{page.networkingDescription}</p>
            <ul className="check-list mt-10">{data.networkingPoints.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          <div>
            <p className="eyebrow mb-5">{page.events}</p>
            <h2 className="content-title">{page.eventsTitle}</h2>
            <ul className="check-list mt-10">{data.sideEvents.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="programme-cta">
        <div className="site-container text-center">
          <p className="eyebrow mb-5">{event.dates}</p>
          <h2>{page.join}</h2>
          <Link href="/contact" className="button-primary mt-9">{page.contact}</Link>
        </div>
      </section>
    </main>
  );
}
