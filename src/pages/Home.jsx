import React from 'react';
import Navbar from '../components/Navbar';
import HeroScene from '../components/scenes/HeroScene';
import FutureReadyScene from '../components/scenes/FutureReadyScene';
import EngineeringScene from '../components/scenes/EngineeringScene';
import ServicesScene from '../components/scenes/ServicesScene';
import ProjectsScene from '../components/scenes/ProjectsScene';
import ProductsScene from '../components/scenes/ProductsScene';
import AppsScene from '../components/scenes/AppsScene';
import Partners from '../components/Partners';
import TestimonialsScene from '../components/scenes/TestimonialsScene';
import ContactScene from '../components/scenes/ContactScene';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#01050F] text-slate-100 flex flex-col selection:bg-accent selection:text-white">
      <Navbar />
      <main className="flex-grow">
        <HeroScene />
        <FutureReadyScene />
        <EngineeringScene />
        <ServicesScene />
        <ProjectsScene />
        <ProductsScene />
        <AppsScene />
        <div id="clients">
          <Partners />
        </div>
        <TestimonialsScene />
        <ContactScene />
      </main>
      <Footer />
    </div>
  );
}
