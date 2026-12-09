'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import SiteFooter from '@/components/SiteFooter';
import SiteMotion from '@/components/SiteMotion';
import { useLanguage } from '@/components/LanguageProvider';

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, copy } = useLanguage();
  const admin = pathname.startsWith('/admin');

  useEffect(() => {
    if (admin) return;
    const title = pathname.startsWith('/about') ? copy.nav.about
      : pathname.startsWith('/exhibition-halls') ? copy.nav.exhibition
      : pathname.startsWith('/workshops') ? copy.nav.programme
      : pathname.startsWith('/contact') ? copy.nav.contact
      : copy.event.fullName;
    document.title = `${title} | ${copy.event.name}`;
  }, [admin, pathname, language, copy]);

  return admin ? <>{children}</> : <><SiteMotion /><Navigation />{children}<SiteFooter /></>;
}
