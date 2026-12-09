import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'المعرض والمشاركة | إيتكس ٢٠٢٧',
    description: 'استكشف القطاعات المستهدفة ومزايا المشاركة ومساحات العرض وباقات الرعاية في إيتكس ٢٠٢٧.',
  } : {
    title: 'Exhibition & Participation | EITEX 2027',
    description: 'Explore EITEX 2027 target sectors, participation benefits, stand rates, and sponsorship packages.',
  };
}

export default function ExhibitionLayout({ children }: { children: React.ReactNode }) { return children; }
