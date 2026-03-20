import React from 'react';

const Navbar = () => {
  return (
    <nav className="w-full h-[88px] bg-white border-b border-[#c3d4e9] flex items-center px-8 sticky top-0 z-50">
      <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="32" height="32" rx="6" fill="#1d5288"/>
              <path d="M9 22L14.5 10L20 22M11.5 18H17.5M23 10V22" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-xl font-bold font-epilogue text-[#1d5288] tracking-tight">AL RYIADA</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#" className="text-base font-semibold font-epilogue text-[#3366cc] tracking-[-0.32px]">Accueil</a>
          <a href="#" className="text-base font-normal font-epilogue text-[#596780] tracking-[-0.32px] hover:text-[#3366cc] transition-colors">Formations</a>
          <a href="#" className="text-base font-normal font-epilogue text-[#596780] tracking-[-0.32px] hover:text-[#3366cc] transition-colors">Conseil Juridique</a>
          <a href="#" className="text-base font-normal font-epilogue text-[#596780] tracking-[-0.32px] hover:text-[#3366cc] transition-colors">À propos</a>
          <a href="#" className="text-base font-normal font-epilogue text-[#596780] tracking-[-0.32px] hover:text-[#3366cc] transition-colors">FAQ</a>
          <a href="#" className="text-base font-normal font-epilogue text-[#596780] tracking-[-0.32px] hover:text-[#3366cc] transition-colors">Contactez-nous</a>
        </div>

        {/* Right Section: Google Play Badge Placeholder */}
        <div className="flex items-center gap-4">
          <div className="h-10 px-3 bg-black rounded-md flex items-center gap-2 cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M3.609 1.814L13.792 12 3.61 22.186c-.18.18-.344.094-.344-.16V1.974c0-.254.164-.34.344-.16zM14.759 12.97l2.844-2.844 3.074 1.742c.875.497.875 1.309 0 1.806l-3.074 1.742-2.844-2.844c-.212-.212-.212-.558 0-.77zM4.636 2.446l9.351 9.351-2.227 2.227-10.43-10.43c.12-.132.32-.15.48-.06l2.826 1.604zM4.636 21.554l2.826-1.604 7.623-7.623 2.227 2.227-9.351 9.351c-.16.09-.36.072-.48-.06l-2.845-2.291z"/>
            </svg>
            <div className="flex flex-col leading-none">
              <span className="text-[8px] text-white/70 uppercase">Get it on</span>
              <span className="text-xs font-bold text-white">Google Play</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
