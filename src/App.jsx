import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SolutionsMobiles from './components/SolutionsMobiles';
import WhyChoose from './components/WhyChoose';
import AlRiyadaKanouniya from './components/AlRiyadaKanouniya';
import TahkimTijari from './components/TahkimTijari';
import About from './components/About';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-inter bg-[#f8fafc]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <SolutionsMobiles />
        <WhyChoose />
        <AlRiyadaKanouniya />
        <TahkimTijari />
        <About />
        <FAQ />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
