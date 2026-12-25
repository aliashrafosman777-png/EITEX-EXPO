import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './tickets.css';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'تذاكر الزوار | إيتكس ٢٠٢٧',
    description: 'قارن بين فئات تذاكر الزوار الثلاث لمعرض مصر الدولي للسفر والسياحة.',
  } : {
    title: 'Visitor Tickets | EITEX 2027',
    description: 'Compare the three visitor tickets for the Egypt International Travel & Tourism Expo.',
  };
}

export default function TicketsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
