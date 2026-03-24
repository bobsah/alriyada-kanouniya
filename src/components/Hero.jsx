import React from 'react';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="relative w-full h-[613px] bg-white rounded-b-[80px] overflow-hidden shadow-[0_40px_59.6px_rgba(89,103,128,0.08)]">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url("/images/sasun-bughdaryan-SUp2xgMvyXQ-unsplash 2.png")',
          opacity: 0.1 // The design shows a white background with an image, likely very subtle or with an overlay
        }}
      />
      
      <div className="relative z-10 max-w-[1280px] mx-auto px-16 h-full flex flex-col justify-center">
        <div className="max-w-[643px] space-y-12">
          {/* Heading and Supporting Text */}
          <div className="space-y-6">
            <h1 className="text-[52px] font-bold font-epilogue text-[#1d5288] leading-[1.26] tracking-[-1.04px]">
              Formations certifiées et services de conseil juridique personnalisés
            </h1>
            <p className="text-2xl font-normal font-epilogue text-[#596780] leading-[1.36] tracking-[-0.48px]">
              Deux applications. Une expertise.<br />
              L’expertise juridique et la formation professionnelle, accessibles en un clic.
            </p>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-12">
            <Button className="w-[258px] h-[64px] bg-[#1d5288] text-white rounded-xl font-semibold font-epilogue text-lg shadow-[0_7px_16.9px_rgba(255,255,255,0.51)] hover:bg-[#3366cc] transition-all flex items-center justify-center gap-2 border-2 border-transparent">
              <span>Commencer maintenant</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
