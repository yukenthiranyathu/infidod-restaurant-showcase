import React from 'react';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Gallery from '@/components/home/Gallery';
import Specials from '@/components/home/Specials';
import AppPromo from '@/components/home/AppPromo';
import Contact from '@/components/home/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Gallery />
      <Specials />
      <AppPromo />
      <Contact />
    </>
  );
}