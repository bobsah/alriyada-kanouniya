import React from 'react';

const About = () => {
  const points = [
    "Profitez d’une plateforme moderne, fiable et sécurisée",
    "Développez vos compétences grâce à des formations spécialisées",
    "Déposez et suivez vos dossiers en toute simplicité"
  ];

  return (
    <section className="w-full bg-white py-24 px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-16">
        {/* Header Section */}
        <div className="max-w-[768px] w-full text-center space-y-5">
          <div className="space-y-3">
            <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
              À PROPOS
            </span>
            <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
              Qui sommes-nous ?
            </h2>
          </div>
          <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
            Notre vision. Notre engagement. Notre mission
          </p>
        </div>

        {/* Content Box */}
        <div className="w-full bg-[#103f6e] rounded-[50px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
          {/* Decorative Dot Grid (placeholder) */}
          <div className="absolute top-10 left-10 opacity-20 hidden lg:block">
            <div className="grid grid-cols-4 gap-4">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-[#e9e9e9] rounded-full" />
              ))}
            </div>
          </div>

          {/* Images Section */}
          <div className="w-full lg:w-1/2 flex items-center gap-4">
            <div className="w-[293px] h-[556px] rounded-[50px] overflow-hidden border-2 border-white shadow-2xl">
              <img 
                src="/images/image 17.png" 
                alt="App Interface" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-[206px] h-[268px] rounded-[50px_50px_50px_0] overflow-hidden border-2 border-white">
                <img 
                  src="/images/image 15.png" 
                  alt="Team" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[206px] h-[268px] rounded-[0_50px_50px_50px] overflow-hidden border-2 border-white">
                <img 
                  src="/images/image 18.png" 
                  alt="Discussion" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Points Section */}
          <div className="w-full lg:w-1/2 space-y-8 text-left">
            <div className="space-y-6">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 10L8 14L16 6" stroke="#103f6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="text-[21px] font-medium font-epilogue text-white leading-[1.36] tracking-[-0.42px]">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
