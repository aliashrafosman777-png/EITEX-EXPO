import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './sponsor.css';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'الرعاية | إيتكس ٢٠٢٧',
    description: 'تعرّف على شركاء إيتكس واستكشف باقات رعاية معرض مصر الدولي للسفر والسياحة.',
  } : {
    title: 'Sponsor | EITEX 2027',
    description: 'Meet the EITEX partners and explore sponsorship packages for the Egypt International Travel & Tourism Expo.',
  };
}

export default function SponsorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
