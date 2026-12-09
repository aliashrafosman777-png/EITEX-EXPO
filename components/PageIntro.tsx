import type { ReactNode } from 'react';
import AboutHeroArt from '@/components/AboutHeroArt';

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  compact?: boolean;
  variant?: 'about';
  artCaption?: string;
};

export default function PageIntro({ eyebrow, title, compact = false, variant, artCaption }: PageIntroProps) {
  return (
    <section className={`inner-hero ${variant === 'about' ? 'about-hero' : ''}`}>
      <div className="inner-hero-grid" aria-hidden="true" />
      <div className="inner-hero-orbit" aria-hidden="true" />
      {variant === 'about' && <AboutHeroArt caption={artCaption} />}
      <div className={`site-container relative z-10 grid items-end gap-12 ${compact ? 'min-h-[58svh] pb-14 pt-36 lg:pb-18 lg:pt-40' : 'min-h-[78svh] pb-20 pt-40 lg:pb-24 lg:pt-48'}`}>
        <div className="max-w-5xl">
          <p className="eyebrow mb-6">{eyebrow}</p>
          <h1 className="inner-page-title">{title}</h1>
        </div>
      </div>
    </section>
  );
}
