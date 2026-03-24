import React from 'react';
import { Button } from './ui/button';

const AlRiyadaKanouniya = () => {
  return (
    <section className="w-full bg-white py-24 flex flex-col items-center gap-16 px-8">
      <div className="max-w-[768px] w-full text-center space-y-5">
        <div className="space-y-3">
          <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
            FORMATIONS
          </span>
          <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
            Al Riyada Al Kanouniya
          </h2>
        </div>
        <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
          Une plateforme mobile dédiée aux formations professionnelles, accessible partout et à tout moment.
        </p>
      </div>

      <div className="max-w-[1280px] w-full bg-gradient-to-b from-[#9dd9ec]/[0.05] to-[#1d5288]/[0.05] rounded-[32px] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="w-full lg:w-1/2 flex justify-center">
          <img 
            src="/images/app1 1.png" 
            alt="App Preview" 
            className="max-w-full h-auto rounded-2xl shadow-2xl"
          />
        </div>

        <div className="w-full lg:w-1/2 space-y-12">
          <div className="space-y-6">
            <h3 className="text-[36px] font-medium font-epilogue text-[#1a1a1a]">
              Al Riyada Al Kanouniya
            </h3>
            <ul className="space-y-4">
              {["Catalogue structuré par domaine", "Accès mobile simple et rapide", "Contenu encadré par des experts"].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-[20px] font-normal font-epilogue text-[#1a1a1a]">
                  <span className="text-[#1d5288] font-bold">✔</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Button className="w-[258px] h-[64px] bg-[#1d5288] text-white rounded-xl font-semibold font-epilogue text-lg shadow-[0_7px_16.9px_rgba(255,255,255,0.51)] hover:bg-[#3366cc] transition-all flex items-center justify-center gap-2 border-2 border-transparent">
            <span>Commencer maintenant</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AlRiyadaKanouniya;
