import type { Metadata } from 'next';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Contact Legend Tattoo Bucharest: ${SITE.address}, ${SITE.phoneDisplay}. Formular și hartă.`,
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
