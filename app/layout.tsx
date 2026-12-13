import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Cairo, Inter, Playfair_Display } from 'next/font/google';
import SiteChrome from '@/components/SiteChrome';
import { LanguageProvider } from '@/components/LanguageProvider';
import { siteCopy } from '@/lib/site-copy';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const arabic = (await cookies()).get('eitex-language')?.value === 'ar';
  const { event } = siteCopy[arabic ? 'ar' : 'en'];
  return arabic ? {
    title: 'إيتكس ٢٠٢٧ | معرض مصر الدولي للسفر والسياحة',
    description: `يجمع إيتكس ٢٠٢٧ شركات السياحة والسفر ومقدمي الخدمات والعملاء والشركاء في ${event.district} بتاريخ ${event.dates}.`,
  } : {
    title: 'EITEX 2027 | Egypt International Travel & Tourism Expo',
    description: `EITEX 2027 brings tourism and travel companies, service providers, customers, and partners together in ${event.district} on ${event.dates}.`,
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const language = (await cookies()).get('eitex-language')?.value === 'ar' ? 'ar' : 'en';
  return (
    <html
      lang={language}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`${inter.variable} ${playfair.variable} ${cairo.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <LanguageProvider initialLanguage={language}><SiteChrome>{children}</SiteChrome></LanguageProvider>
      </body>
    </html>
  );
}
