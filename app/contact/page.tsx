'use client';

import LeadForm from '@/components/LeadForm';
import { useLanguage } from '@/components/LanguageProvider';

export default function ContactPage() {
  const { copy } = useLanguage();
  const { contactPage: page, event } = copy;
  return (
    <main>
      <section className="lead-section lead-section-first">
        <div className="site-container lead-layout">
          <aside className="lead-aside">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p>{page.description}</p>
            <div className="lead-aside-details">
              <div><span>{page.when}</span><strong>{event.dates}</strong></div>
              <div><span>{page.where}</span><strong>{event.venue}<br />{event.city}</strong></div>
              <div><span>{page.call}</span><a href={event.phoneHref} dir="ltr">{event.phone} ↗</a></div>
            </div>
          </aside>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
