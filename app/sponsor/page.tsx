'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/components/LanguageProvider';

const directory = '/assets/sponsors/';
const filters = ['all', 'industry', 'media', 'community'] as const;
type Filter = (typeof filters)[number];

const partners = [
  { logo: 'tourism-development-authority', en: 'Tourism Development Authority', ar: 'الهيئة العامة للتنمية السياحية', group: 'industry' },
  { logo: 'cairo', en: 'Cairo', ar: 'القاهرة', group: 'industry' },
  { logo: 'tourism-faculty', en: 'Faculty of Tourism & Hotels', ar: 'كلية السياحة والفنادق', group: 'industry' },
  { logo: 'mina-tours', en: 'Mina Tours', ar: 'مينا تورز', group: 'industry' },
  { logo: 'al-nahar', hoverLogo: 'al-nahar-blue', en: 'Al Nahar TV', ar: 'قناة النهار', group: 'media' },
  { logo: 'el-mehwar', en: 'El Mehwar TV', ar: 'قناة المحور', group: 'media' },
  { logo: 'master-point', en: 'Master Point', ar: 'ماستر بوينت', group: 'media' },
  { logo: '57357', en: 'Children’s Cancer Hospital Foundation 57357', ar: 'مؤسسة مستشفى سرطان الأطفال 57357', group: 'community' },
  { logo: 'al-ahly-en', arabicLogo: 'al-ahly-ar', en: 'Al Ahly Foundation for Community Development', ar: 'مؤسسة النادي الأهلي للتنمية المجتمعية', group: 'community' },
] as const;

const labels = {
  en: {
    title: 'The names behind', emphasis: 'the journey.',
    intro: 'Meet the organizations in the EITEX network and find your place at Egypt’s international travel and tourism expo.',
    seePartners: 'Meet the partners', seePackages: 'Explore sponsorship',
    network: 'The EITEX network', filterLabel: 'Filter partners',
    filters: { all: 'All partners', industry: 'Tourism & institutions', media: 'Media & marketing', community: 'Community' },
    organizer: 'Organized by', packageTitle: 'Find your place at EITEX.',
    enquire: 'Enquire about sponsorship', eventLogo: 'EITEX Expo',
  },
  ar: {
    title: 'شركاء يصنعون', emphasis: 'الرحلة.',
    intro: 'تعرّف على الجهات المشاركة في شبكة إيتكس واكتشف فرص الرعاية في معرض مصر الدولي للسفر والسياحة.',
    seePartners: 'تعرّف على الشركاء', seePackages: 'استكشف باقات الرعاية',
    network: 'شبكة شركاء إيتكس', filterLabel: 'تصفية الشركاء',
    filters: { all: 'كل الشركاء', industry: 'السياحة والمؤسسات', media: 'الإعلام والتسويق', community: 'المجتمع' },
    organizer: 'الجهة المنظمة', packageTitle: 'اختر مكانك في إيتكس.',
    enquire: 'استفسر عن الرعاية', eventLogo: 'معرض إيتكس',
  },
};

export default function SponsorPage() {
  const { language, copy } = useLanguage();
  const [filter, setFilter] = useState<Filter>('all');
  const page = labels[language];
  const visiblePartners = partners.filter((partner) => filter === 'all' || partner.group === filter);
  const { event, exhibitionPage, data } = copy;

  return (
    <main className="sponsor-page">
      <section className="sponsor-hero" aria-labelledby="sponsor-title">
        <div className="site-container sponsor-hero-layout">
          <div className="sponsor-intro">
            <p className="eyebrow">{event.name} <span aria-hidden="true">/</span> {copy.nav.sponsor}</p>
            <h1 id="sponsor-title">{page.title} <em>{page.emphasis}</em></h1>
            <p className="sponsor-lede">{page.intro}</p>
            <div className="sponsor-actions">
              <a className="button-primary" href="#sponsor-network">{page.seePartners} <span aria-hidden="true">↓</span></a>
              <a className="button-secondary" href="#sponsor-packages">{page.seePackages}</a>
            </div>
          </div>
          <div className="sponsor-atlas" aria-hidden="true">
            <Image className="sponsor-atlas-map" src="/assets/world-map.png" alt="" fill sizes="(max-width: 767px) 90vw, 48vw" />
            <div className="sponsor-orbit sponsor-orbit-outer" />
            <div className="sponsor-orbit sponsor-orbit-inner" />
            <div className="sponsor-orbit sponsor-orbit-track" />
            <div className="sponsor-atlas-seal">
              <Image src={directory + 'eitex-white.webp'} alt="" width={420} height={232} priority />
            </div>
            <div className="sponsor-flight">
              <Image src="/assets/plane.png" alt="" width={1664} height={945} sizes="(max-width: 767px) 110px, 145px" />
            </div>
          </div>
        </div>
        <div className="site-container sponsor-hero-footer">
          <span>{event.dates}</span>
          <span>{event.venue} <span aria-hidden="true">·</span> {event.district}</span>
        </div>
      </section>

      <section id="sponsor-network" className="sponsor-network section-light" aria-labelledby="network-title">
        <div className="site-container">
          <div className="sponsor-section-head">
            <h2 className="content-title" id="network-title">{page.network}</h2>
            <div className="sponsor-filters" role="group" aria-label={page.filterLabel}>
              {filters.map((value) => (
                <button key={value} type="button" aria-pressed={filter === value} aria-controls="sponsor-results"
                  onClick={() => setFilter(value)}>
                  {page.filters[value]}
                </button>
              ))}
            </div>
          </div>
          <div id="sponsor-results">
            <ul key={filter} className="sponsor-logo-grid">
              {visiblePartners.map((partner, index) => {
                const file = language === 'ar' && 'arabicLogo' in partner ? partner.arabicLogo : partner.logo;
                return (
                  <li className="sponsor-logo-card" key={partner.logo}
                    style={{ animationDelay: `${Math.min(index, 5) * 45}ms` }}>
                    <div className="sponsor-logo-picture">
                      <Image src={directory + file + '.webp'} fill sizes="(max-width: 767px) 42vw, 24vw" alt="" />
                      {'hoverLogo' in partner && (
                        <Image className="sponsor-logo-alternate" src={directory + partner.hoverLogo + '.webp'}
                          fill sizes="(max-width: 767px) 42vw, 24vw" alt="" />
                      )}
                    </div>
                    <h3>{partner[language]}</h3>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="sponsor-organizer">
            <p className="eyebrow">{page.organizer}</p>
            <div className="sponsor-organizer-lockup">
              <Image src={directory + 'eitex-blue.webp'} alt={page.eventLogo} width={186} height={110} />
              <span aria-hidden="true" />
              <div className="sponsor-organizer-plate">
                <Image src={directory + 'planet-media-hub.webp'} alt={event.organizer} width={220} height={82} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sponsor-packages" className="sponsor-offers" aria-labelledby="offers-title">
        <div className="site-container">
          <p className="eyebrow mb-5">{exhibitionPage.sponsors}</p>
          <h2 className="content-title" id="offers-title">{page.packageTitle}</h2>
          <div className="sponsor-grid sponsor-pass-grid">
            {data.sponsorshipPackages.map((tier) => (
              <article className="sponsor-pass" key={tier.name}>
                <div className="sponsor-pass-main">
                  <h3>{tier.name}</h3>
                  <strong>{tier.price}</strong>
                  <p className="sponsor-description">{tier.description}</p>
                  <p className="sponsor-details">
                    <span>{tier.area}</span>
                    <span className="sponsor-availability">{tier.availability}</span>
                  </p>
                </div>
                <div className="sponsor-pass-stub" aria-hidden="true" />
              </article>
            ))}
          </div>
          <div className="sponsor-offer-footer">
            <p>{data.sponsorshipNote}</p>
            <Link className="button-primary" href="/contact">{page.enquire}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
