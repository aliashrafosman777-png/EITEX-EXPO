'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export default function ExhibitionHallsPage() {
  const { copy, language } = useLanguage();
  const { exhibitionPage: page, data } = copy;
  const indexLabel = (index: number) => new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(index + 1);
  return (
    <main>
      <section className="content-section subpage-first-section section-light bg-[#f4f0e7] text-[#102842]">
        <div className="site-container">
          <p className="eyebrow mb-5">{page.sectors}</p>
          <h1 className="content-title text-[#102842]">{page.sectorsTitle}</h1>
          <div className="sector-grid mt-14">
            {data.targetSectors.map((sector, index) => <article key={sector}><span>{indexLabel(index)}</span><h3>{sector}</h3></article>)}
          </div>
        </div>
      </section>

      <section className="content-section bg-[#07182c]">
        <div className="site-container grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div><p className="eyebrow mb-5">{page.benefits}</p><h2 className="content-title">{page.benefitsTitle}</h2></div>
          <div className="benefit-list">
            {data.participationBenefits.map((benefit, index) => <div key={benefit}><span>{indexLabel(index)}</span><p>{benefit}</p></div>)}
          </div>
        </div>
      </section>

      <section className="content-section bg-[#050f1d]">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div><p className="eyebrow mb-5">{page.rates}</p><h2 className="content-title">{page.ratesTitle}</h2></div>
            <p className="text-sm leading-6 text-slate-400">{data.participationRatesNote}</p>
          </div>
          <div className="rate-grid mt-14">
            {data.participationRates.map((rate) => <article key={rate.area}><span>{rate.area}</span><strong>{rate.price}</strong></article>)}
          </div>
        </div>
      </section>

      <section className="content-section bg-[#102842]">
        <div className="site-container">
          <p className="eyebrow mb-5">{page.sponsors}</p>
          <h2 className="content-title">{page.sponsorsTitle}</h2>
          <div className="sponsor-grid mt-14">
            {data.sponsorshipPackages.map((item) => (
              <article key={item.name}>
                <h3>{item.name}</h3>
                <strong>{item.price}</strong>
                <p className="sponsor-description">{item.description}</p>
                <p className="sponsor-details">
                  <span>{item.area}</span>{' '}
                  <span className="sponsor-availability">{item.availability}</span>
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-300">{data.sponsorshipNote}</p>

          <div className="partner-row mt-16">
            {data.proposedPartners.map((partner) => <div key={partner.role}><span>{partner.role}</span><strong>{partner.name}</strong></div>)}
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-400">{data.partnerStatusNote}</p>
          <Link href="/contact" className="button-primary mt-10">{page.ask}</Link>
        </div>
      </section>
    </main>
  );
}
