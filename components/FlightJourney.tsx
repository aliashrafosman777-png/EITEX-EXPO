'use client';

import Link from 'next/link';
import { useRef } from 'react';
import Hero from '@/components/Hero';
import FlightEffects from '@/components/FlightEffects';
import { useLanguage } from '@/components/LanguageProvider';

export default function FlightJourney() {
  const { copy, language } = useLanguage();
  const { home, event, data } = copy;
  const { aboutEitex, exhibitionModel, networkingPoints, sideEvents, targetAudience, targetFigures, targetFiguresNote, targetSectors, workshopTopics } = data;
  const indexLabel = (index: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1);
  const journeyRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={journeyRef} className="home-journey">
      <Hero />

      <section id="about-eitex" className="journey-panel journey-panel-ivory">
        <div className="site-container relative z-10 grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-24">
          <div>
            <p className="eyebrow mb-5">{home.aboutEyebrow}</p>
            <h2 className="journey-title text-[#102842]">{home.aboutTitle}</h2>
          </div>
          <div>
            <div className="grid gap-4">
              {aboutEitex.points.map((point, index) => (
                <div key={point} className="journey-line-item journey-line-item-dark">
                  <span>{indexLabel(index)}</span><p>{point}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="button-ink mt-10">{home.aboutLink}</Link>
          </div>
        </div>
      </section>

      <section className="journey-panel journey-panel-navy">
        <div className="panel-map" aria-hidden="true" />
        <div className="site-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">{home.modelEyebrow}</p>
              <h2 className="journey-title">{home.modelTitle}</h2>
            </div>
            <div className="model-grid">
              {exhibitionModel.map((model) => (
                <article key={model.title} className="model-card">
                  <p className="model-code">{model.title}</p>
                  <h3>{model.label}</h3>
                  <p>{model.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-16 border-t border-white/15 pt-10">
            <p className="eyebrow mb-7">{home.sectorsEyebrow}</p>
            <div className="sector-marquee">
              {targetSectors.map((sector, index) => (
                <div key={sector} className="sector-pill"><span>{indexLabel(index)}</span>{sector}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="journey-panel journey-panel-programme">
        <div className="site-container relative z-10 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <p className="eyebrow mb-5">{home.programmeEyebrow}</p>
            <h2 className="journey-title">{home.programmeTitle}</h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              {home.programmeDescription}
            </p>
            <Link href="/workshops" className="button-primary mt-9">{home.programmeLink}</Link>
          </div>
          <div className="programme-stack">
            <div className="programme-block">
              <span className="card-index">{home.workshops}</span>
              <ul>{workshopTopics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
            </div>
            <div className="programme-block">
              <span className="card-index">{home.networking}</span>
              <ul>{networkingPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
            <div className="programme-block">
              <span className="card-index">{home.sideEvents}</span>
              <ul>{sideEvents.slice(0, 3).map((event) => <li key={event}>{event}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-panel journey-panel-ivory">
        <div className="site-container relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">{home.targetsEyebrow}</p>
              <h2 className="journey-title text-[#102842]">{home.targetsTitle}</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-[#375068]">{targetFiguresNote}</p>
          </div>
          <div className="target-grid mt-14">
            {targetFigures.map((figure) => (
              <article key={figure.label} className="target-card"><strong>{figure.value}</strong><span>{figure.label}</span></article>
            ))}
          </div>
          <div className="mt-16 grid gap-6 border-t border-[#102842]/15 pt-10 md:grid-cols-2 lg:grid-cols-3">
            {targetAudience.map((audience) => <p key={audience} className="audience-item">{audience}</p>)}
          </div>
        </div>
      </section>

      <section className="journey-panel journey-finale">
        <div className="finale-orbit" aria-hidden="true" />
        <div className="site-container relative z-10 text-center">
          <p className="eyebrow mb-6">{home.finaleEyebrow}</p>
          <h2 className="mx-auto max-w-5xl font-serif text-5xl leading-[0.98] text-white sm:text-6xl lg:text-8xl">
            {home.finaleTitle}
          </h2>
          <div className="finale-details mx-auto mt-10">
            <div><span>{home.when}</span><strong>{event.dates}</strong></div>
            <div><span>{home.where}</span><strong>{event.venue}, {event.city}</strong></div>
            <div><span>{home.organizedBy}</span><strong>{event.organizer}</strong></div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/exhibition-halls" className="button-primary">{home.participation}</Link>
            <Link href="/contact" className="button-secondary">{home.contactOrganizer}</Link>
          </div>
        </div>
      </section>

      <FlightEffects journeyRef={journeyRef} />
    </div>
  );
}
