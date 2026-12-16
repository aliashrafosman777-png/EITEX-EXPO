'use client';

import Link from 'next/link';
import PageIntro from '@/components/PageIntro';
import { useLanguage } from '@/components/LanguageProvider';

export default function AboutPage() {
  const { copy, language } = useLanguage();
  const { aboutPage: page, data, event } = copy;
  const indexLabel = (index: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1);
  return (
    <main>
      <PageIntro
        variant="about"
        artCaption={page.artCaption}
        eyebrow={page.eyebrow}
        title={<>{page.titleStart} <em>{page.titleEmphasis}</em></>}
      />

      <section className="content-section section-light bg-[#f4f0e7] text-[#102842]">
        <div className="site-container">
          <div className="statement-grid grid gap-px overflow-hidden rounded-[2rem] border border-[#102842]/15 bg-[#102842]/15 lg:grid-cols-2">
            <article className="statement-card">
              <p className="eyebrow mb-5">{page.vision}</p>
              <h2>{data.aboutEitex.vision}</h2>
            </article>
            <article className="statement-card statement-card-navy">
              <p className="eyebrow mb-5">{page.mission}</p>
              <h2>{data.aboutEitex.mission}</h2>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section bg-[#07182c]">
        <div className="site-container grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-24">
          <div>
            <p className="eyebrow mb-5">{page.why}</p>
            <h2 className="content-title">{page.whyTitle}</h2>
          </div>
          <ol className="reason-list">
            {data.whyEitex.map((reason, index) => <li key={reason}><span>{indexLabel(index)}</span><p>{reason}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="content-section bg-[#050f1d]">
        <div className="site-container">
          <p className="eyebrow mb-5">{page.audience}</p>
          <h2 className="content-title max-w-5xl">{page.audienceTitle}</h2>
          <div className="audience-grid mt-14">
            {data.targetAudience.map((audience, index) => <article key={audience}><span>{indexLabel(index)}</span><h3>{audience}</h3></article>)}
          </div>
        </div>
      </section>

      <section className="organizer-strip">
        <div className="site-container grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:items-center">
          <div><p className="eyebrow mb-3">{page.organizer}</p><h2>{event.organizer}</h2><span>{page.impact}</span></div>
          <div><p>{data.organizerDescription}</p><Link href="/contact" className="button-primary mt-7">{page.contact}</Link></div>
        </div>
      </section>
    </main>
  );
}
