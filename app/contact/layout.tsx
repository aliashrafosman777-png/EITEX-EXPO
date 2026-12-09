import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'تواصل معنا | إيتكس ٢٠٢٧',
    description: 'تواصل مع بلانيت ميديا هب للاستفسار عن المشاركة والرعاية في إيتكس ٢٠٢٧.',
  } : {
    title: 'Contact EITEX 2027 | Planet Media Hub',
    description: 'Contact Planet Media Hub about participation, sponsorship, and enquiries for EITEX 2027.',
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) { return children; }
