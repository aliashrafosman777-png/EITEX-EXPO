import type { Metadata } from 'next';
import { cookies } from 'next/headers';

export async function generateMetadata(): Promise<Metadata> {
  return (await cookies()).get('eitex-language')?.value === 'ar' ? {
    title: 'عن إيتكس ٢٠٢٧ | معرض مصر الدولي للسفر والسياحة',
    description: 'تعرف على رؤية إيتكس ٢٠٢٧ ورسالته وجمهوره المستهدف والجهة المنظمة.',
  } : {
    title: 'About EITEX 2027 | Egypt International Travel & Tourism Expo',
    description: 'Learn about the vision, mission, audience, and organizer of EITEX 2027.',
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) { return children; }
