import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'الورش والمؤتمرات | إيتكس ٢٠٢٧',
    description: 'استكشف محاور الورش والمؤتمرات ولقاءات الأعمال والفعاليات المصاحبة في إيتكس ٢٠٢٧.',
  } : {
    title: 'Workshops & Conferences | EITEX 2027',
    description: 'Explore the workshop topics, conferences, B2B meetings, networking, and side events planned for EITEX 2027.',
  };
}

export default function WorkshopsLayout({ children }: { children: React.ReactNode }) { return children; }
