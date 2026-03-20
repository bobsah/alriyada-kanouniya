import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-[#103f6e] pt-24 pb-12 px-8">
      <div className="max-w-[1280px] mx-auto space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand Section */}
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <div className="w-14 h-11 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#103f6e] font-bold text-xl">AL</span>
              </div>
              <span className="text-white font-bold text-2xl tracking-wider">AL RYIADA</span>
            </div>
            <h3 className="text-[31px] font-normal font-proza leading-[1.48] bg-gradient-to-b from-white to-[#7cb0ff] bg-clip-text text-transparent max-w-[428px]">
              Bien plus qu’une Plateforme. C’est un Mouvement.
            </h3>
            <div className="text-white/60 font-proza text-base">
              © 2026<br />
              All rights reserved.
            </div>
          </div>

          {/* Menu Section */}
          <div className="flex flex-col items-center">
            <h4 className="text-lg font-bold font-proza text-white/60 uppercase tracking-widest mb-8">Menu</h4>
            <ul className="space-y-6 text-center">
              {["ACCUEIL", "FORMATIONS", "CONSEIL JURIDIQUE", "A PROPOS", "FAQs"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white font-proza text-lg hover:text-[#7cb0ff] transition-colors">{item}</a>
                </li>
              ))}
              <li>
                <a href="#" className="text-white font-proza text-lg underline decoration-[#7cb0ff] underline-offset-8">CONTACTEZ NOUS</a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-8">
            <h4 className="text-lg font-bold font-proza text-white/60 uppercase tracking-widest">Contactez-Nous</h4>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <p className="text-white/60 text-sm font-proza">Email</p>
                  <p className="text-white text-lg font-proza">hello@website.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <p className="text-white/60 text-sm font-proza">Location</p>
                  <p className="text-white text-lg font-proza">35 Rue Hubert de Lisle<br />Lunel, Languedoc - France</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <p className="text-white/60 text-sm font-proza">Appelez-nous</p>
                  <p className="text-white text-lg font-proza">+(213) 542123456</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Section */}
          <div className="space-y-8">
            <h4 className="text-lg font-bold font-proza text-white/60 uppercase tracking-widest">Suivez-Nous</h4>
            <div className="flex gap-4">
              <a href="#" className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#103f6e] hover:bg-[#7cb0ff] transition-all shadow-xl">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#103f6e] hover:bg-[#7cb0ff] transition-all shadow-xl">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
