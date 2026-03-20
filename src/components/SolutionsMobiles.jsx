import React from 'react';

const FeatureCard = ({ icon, title, description }) => (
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

const SolutionsMobiles = () => {
  const features = [
    {
      title: "Minimalisme performant",
      description: "Une interface épurée qui élimine le superflu pour offrir rapidité, clarté et efficacité à chaque interaction.",
      icon: (
        <svg width="61" height="61" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(17.5, 17.5)">
            <path d="M14.19 0l-8.38 0c-3.64 0-5.81 2.17-5.81 5.81l0 8.37c0 3.65 2.17 5.82 5.81 5.82l8.37 0c3.64 0 5.81-2.17 5.81-5.81l0-8.38c0.01-3.64-2.16-5.81-5.8-5.81z m-8.56 16.15c0 0.41-0.34 0.75-0.75 0.75-0.41 0-0.75-0.34-0.75-0.75l0-2.07c0-0.41 0.34-0.75 0.75-0.75 0.41 0 0.75 0.34 0.75 0.75l0 2.07z m5.12 0c0 0.41-0.34 0.75-0.75 0.75-0.41 0-0.75-0.34-0.75-0.75l0-4.15c0-0.41 0.34-0.75 0.75-0.75 0.41 0 0.75 0.34 0.75 0.75l0 4.15z m5.12 0c0 0.41-0.34 0.75-0.75 0.75-0.41 0-0.75-0.34-0.75-0.75l0-6.22c0-0.41 0.34-0.75 0.75-0.75 0.41 0 0.75 0.34 0.75 0.75l0 6.22z m0-9.38c0 0.41-0.34 0.75-0.75 0.75-0.41 0-0.75-0.34-0.75-0.75l0-0.97c-2.55 2.62-5.74 4.47-9.31 5.36-0.06 0.02-0.12 0.02-0.18 0.02-0.34 0-0.64-0.23-0.73-0.57-0.1-0.4 0.14-0.81 0.55-0.91 3.37-0.84 6.37-2.61 8.75-5.11l-1.25 0c-0.41 0-0.75-0.34-0.75-0.75 0-0.41 0.34-0.75 0.75-0.75l2.93 0c0.04 0 0.07 0.02 0.11 0.02 0.05 0.01 0.1 0.01 0.15 0.03 0.05 0.02 0.09 0.05 0.14 0.08 0.03 0.02 0.06 0.03 0.09 0.05 0.01 0.01 0.01 0.02 0.02 0.02 0.04 0.04 0.07 0.08 0.1 0.12 0.03 0.04 0.06 0.07 0.07 0.11 0.02 0.04 0.02 0.08 0.03 0.13 0.01 0.05 0.03 0.1 0.03 0.16 0 0.01 0.01 0.02 0.01 0.03l0 2.93-0.01 0z" fill="#1d5288"/>
          </g>
        </svg>
      )
    },
    {
      title: "Navigation sans friction",
      description: "Un parcours optimisé qui permet d’accéder aux fonctionnalités essentielles en quelques secondes.",
      icon: (
        <svg width="61" height="61" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(17.5, 17.5)">
            <path d="M14.19 0l-8.38 0c-3.64 0-5.81 2.17-5.81 5.81l0 8.37c0 3.65 2.17 5.82 5.81 5.82l8.37 0c3.64 0 5.81-2.17 5.81-5.81l0-8.38c0.01-3.64-2.16-5.81-5.8-5.81z m1.16 7.05l-2.34 7.54c-0.56 1.79-3.07 1.82-3.66 0.04l-0.7-2.07c-0.19-0.57-0.64-1.03-1.21-1.21l-2.08-0.7c-1.76-0.59-1.74-3.12 0.05-3.66l7.54-2.35c1.48-0.45 2.87 0.94 2.4 2.41z" fill="#1d5288"/>
          </g>
        </svg>
      )
    },
    {
      title: "Parcours intelligent",
      description: "Une architecture claire et logique qui guide l’utilisateur naturellement vers son objectif.",
      icon: (
        <svg width="61" height="61" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(17.5, 17.5)">
            <path transform="translate(5.08, 5.08)" d="M5 6l-3 0c-1.1 0-2-0.9-2-2l0-2c0-1.1 0.9-2 2-2l3 0c1.1 0 2 0.9 2 2l0 2c0 1.1-0.9 2-2 2z" fill="#1d5288"/>
            <path transform="translate(40.66, 7.62)" d="M4.8 4l-3.6 0c-0.66 0-1.2-0.54-1.2-1.2l0-1.6c0-0.66 0.54-1.2 1.2-1.2l3.6 0c0.66 0 1.2 0.54 1.2 1.2l0 1.6c0 0.66-0.54 1.2-1.2 1.2z" fill="#1d5288"/>
            <path transform="translate(40.66, 26.68)" d="M4.8 4l-3.6 0c-0.66 0-1.2-0.54-1.2-1.2l0-1.6c0-0.66 0.54-1.2 1.2-1.2l3.6 0c0.66 0 1.2 0.54 1.2 1.2l0 1.6c0 0.66-0.54 1.2-1.2 1.2z" fill="#1d5288"/>
            <path transform="translate(20.96, 10.80)" d="M7.75 9c0.41 0 0.75-0.34 0.75-0.75 0-0.41-0.34-0.75-0.75-0.75l-2.75 0 0-6 2.75 0c0.41 0 0.75-0.34 0.75-0.75 0-0.41-0.34-0.75-0.75-0.75l-7 0c-0.41 0-0.75 0.34-0.75 0.75 0 0.41 0.34 0.75 0.75 0.75l2.75 0 0 12.25c0 1.52 1.23 2.75 2.75 2.75l1.5 0c0.41 0 0.75-0.34 0.75-0.75 0-0.41-0.34-0.75-0.75-0.75l-1.5 0c-0.69 0-1.25-0.56-1.25-1.25l0-4.75 2.75 0z" fill="#1d5288"/>
            <path transform="translate(40.66, 45.75)" d="M4.8 4l-3.6 0c-0.66 0-1.2-0.54-1.2-1.2l0-1.6c0-0.66 0.54-1.2 1.2-1.2l3.6 0c0.66 0 1.2 0.54 1.2 1.2l0 1.6c0 0.66-0.54 1.2-1.2 1.2z" fill="#1d5288"/>
          </g>
        </svg>
      )
    },
    {
      title: "Recherche optimisée",
      description: "Un système de recherche rapide et précis pour trouver l’information ou le service souhaité sans délai.",
      icon: (
        <svg width="61" height="61" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g transform="translate(17.5, 17.5)">
            <path transform="translate(30.83, 25.41)" d="M5.79 0.12c-0.33-0.08-0.68-0.12-1.04-0.12-2.62 0-4.75 2.13-4.75 4.75 0 0.89 0.25 1.73 0.69 2.45 0.37 0.62 0.88 1.15 1.5 1.53 0.74 0.49 1.62 0.77 2.56 0.77 1.74 0 3.25-0.93 4.07-2.3 0.44-0.72 0.68-1.56 0.68-2.45 0-2.26-1.58-4.16-3.71-4.63z m1.33 4.01l-2.54 2.34c-0.14 0.13-0.33 0.2-0.51 0.2-0.19 0-0.38-0.07-0.53-0.22l-1.17-1.17c-0.29-0.29-0.29-0.77 0-1.06 0.29-0.29 0.77-0.29 1.06 0l0.66 0.66 2.01-1.85c0.31-0.28 0.78-0.26 1.06 0.04 0.28 0.31 0.26 0.78-0.04 1.06z" fill="#1d5288"/>
            <path transform="translate(8.69, 5.08)" d="M17.16 2.02l0 2.22c0 0.81-0.5 1.82-1 2.33l-0.18 0.16c-0.14 0.13-0.35 0.16-0.53 0.1-0.2-0.07-0.4-0.12-0.6-0.17-0.44-0.11-0.91-0.16-1.39-0.16-3.45 0-6.25 2.8-6.25 6.25 0 1.14 0.31 2.26 0.9 3.22 0.5 0.84 1.2 1.54 1.96 2.01 0.23 0.15 0.32 0.47 0.12 0.65-0.07 0.06-0.14 0.11-0.21 0.16l-1.4 0.91c-1.3 0.81-3.09-0.1-3.09-1.72l0-5.35c0-0.71-0.4-1.62-0.8-2.12l-3.79-4.04c-0.5-0.51-0.9-1.42-0.9-2.02l0-2.33c0-1.21 0.9-2.12 1.99-2.12l13.18 0c1.09 0 1.99 0.91 1.99 2.02z" fill="#1d5288"/>
          </g>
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
            Nos solutions mobiles
          </h2>
        </div>
        <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
          Disponible sur Google Play
        </p>
      </div>

      <div className="max-w-[1280px] w-full flex flex-wrap justify-center gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={index} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default SolutionsMobiles;
