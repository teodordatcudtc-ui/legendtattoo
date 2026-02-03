import { Hero } from '@/components/Hero';
import { HomeIntro } from '@/components/HomeIntro';
import { HomeArtists } from '@/components/HomeArtists';
import { HomeGallery } from '@/components/HomeGallery';
import { HomeCTA } from '@/components/HomeCTA';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Acasă',
  description:
    'Legend Tattoo Bucharest – salon de tatuaje în București. Design custom, realism, blackwork. Programări la Strada Nerva Traian 27.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeIntro />
      <HomeArtists />
      <HomeGallery />
      <HomeCTA />
    </>
  );
}
