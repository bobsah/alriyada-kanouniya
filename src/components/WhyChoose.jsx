import React from 'react';

const BenefitCard = ({ icon, title, description }) => (
  <div className="w-full md:w-[309px] bg-white rounded-xl p-6 flex flex-col items-center text-center gap-6 shadow-[0_12px_42px_rgba(233,233,233,1)] hover:translate-y-[-8px] transition-transform duration-300">
    <div className="w-[61px] h-[61px] flex items-center justify-center">
      {icon}
    </div>
    <div className="space-y-3">
      <h3 className="text-2xl font-semibold font-poppins text-[#333d6c] tracking-[-0.48px]">
        {title}
      </h3>
      <p className="text-base font-normal font-inter text-[#596780] leading-[1.5]">
        {description}
      </p>
    </div>
  </div>
);

const WhyChoose = () => {
  const benefits = [
    {
      title: "Sécurité & confidentialité",
      description: "Protection des données et respect strict des standards professionnels.",
      icon: (
        <svg width="51" height="51" viewBox="0 0 51 51" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.99 2.2175l-5.5-2.06c-0.57-0.21-1.5-0.21-2.07 0l-5.5 2.06c-1.06 0.4-1.92 1.64-1.92 2.77l0 8.1c0 0.81 0.53 1.88 1.18 2.36l5.5 4.11c0.97 0.73 2.56 0.73 3.53 0l5.5-4.11c0.65-0.49 1.18-1.55 1.18-2.36l0-8.1c0.01-1.13-0.85-2.37-1.9-2.77z" fill="#1d5288"/>
          <path d="M11.93 7.82l-4.3 4.3c-0.3 0.3-0.76 0.3-1.06 0l-1.6-1.62c-0.3-0.3-0.3-0.77 0-1.06 0.3-0.3 0.77-0.3 1.06 0l1.08 1.08 3.77-3.77c0.3-0.3 0.77-0.3 1.06 0 0.3 0.3 0.3 0.78-0.01 1.07z" fill="white"/>
        </svg>
      )
    },
    {
      title: "Expertise spécialisée",
      description: "Encadrement assuré par des professionnels qualifiés dans notre domaine.",
      icon: (
        <svg width="51" height="51" viewBox="0 0 51 51" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.3975 4.4625l-5.99-3.93c-1.08-0.71-2.86-0.71-3.94 0l-6.02 3.93c-1.93 1.25-1.93 4.08 0 5.34l1.6 1.04 4.42 2.88c1.08 0.71 2.86 0.71 3.94 0l4.39-2.88 1.37-0.9 0 3.06" stroke="#1d5288" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M11.21 0.1714c0.67-0.44 1.55 0.04 1.55 0.84l0 1.29c0 1.27-0.99 2.63-2.18 3.03l-3.19 1.06001c-0.56 0.19-1.47 0.19-2.02 0l-3.19-1.06001c-1.2-0.4-2.18-1.76-2.18-3.02999l0-1.30001c0-0.79 0.88-1.27 1.54-0.84l2.06 1.34c0.79 0.53 1.79 0.79 2.79 0.79 1 0 2-0.26 2.79-0.79l2.03-1.33z" fill="#1d5288"/>
        </svg>
      )
    },
    {
      title: "Tarification transparente",
      description: "Des coûts clairs, sans ambiguïté ni frais cachés.",
      icon: (
        <svg width="51" height="51" viewBox="0 0 51 51" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4.15c0 0.66-0.54 1.2-1.2 1.2l-17.6 0c-0.66 0-1.2-0.54-1.2-1.2l0-0.01c0-2.29 1.85-4.14 4.14-4.14l11.71 0c2.29 0 4.15 1.86 4.15 4.15z" fill="#1d5288"/>
          <path d="M0 1.2l0 5.01c0 2.29 1.85 4.14 4.14 4.14l11.71 0c2.29 0 4.15-1.86 4.15-4.15l0-5c0-0.66-0.54-1.2-1.2-1.2l-17.6 0c-0.66 0-1.2 0.54-1.2 1.2z" fill="#1d5288" transform="translate(0, 15)"/>
        </svg>
      )
    },
    {
      title: "Traitement structuré",
      description: "Demandes organisées, suivies et traitées avec méthode.",
      icon: (
        <svg width="51" height="51" viewBox="0 0 51 51" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.19 0l-8.38 0c-3.64 0-5.81 2.17-5.81 5.81l0 8.38c0 3.64 2.17 5.81 5.81 5.81l8.38 0c3.64 0 5.81-2.17 5.81-5.81l0-8.38c0-3.64-2.17-5.81-5.81-5.81z" fill="#1d5288"/>
          <path d="M5 8.5L7 10.5L11 6.5M13 8.5H18M13 14.5H18" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <section className="w-full bg-white py-[160px] flex flex-col items-center gap-16 px-8">
      <div className="max-w-[768px] w-full text-center space-y-5">
        <div className="space-y-3">
          <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
            NOS APPLICATIONS
          </span>
          <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
            Pourquoi choisir nos applications ?
          </h2>
        </div>
        <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
          Simples. Fiables. Professionnelles.
        </p>
      </div>

      <div className="max-w-[1280px] w-full flex flex-wrap justify-center gap-6">
        {benefits.map((benefit, index) => (
          <BenefitCard key={index} {...benefit} />
        ))}
      </div>
    </section>
  );
};

export default WhyChoose;
