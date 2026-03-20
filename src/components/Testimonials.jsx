import React from 'react';

const TestimonialCard = ({ name, role, content, image }) => (
  <div className="min-w-[300px] md:min-w-[572px] bg-white rounded-3xl p-8 shadow-[0_20px_24.5px_rgba(148,148,148,0.05)] flex flex-col gap-6">
    <div className="space-y-5">
      {/* Stars */}
      <div className="flex gap-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="#fed66e">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      
      {/* Content */}
      <p className="text-[15px] font-medium font-inter text-[#333333] leading-[1.6] h-[100px] overflow-hidden">
        {content}
      </p>
      
      {/* Divider */}
      <div className="w-full h-[2px] bg-black/10 rounded-full" />
    </div>

    {/* User Info */}
    <div className="flex items-center gap-4">
      <div className="w-[65px] h-[65px] rounded-full border-2 border-white shadow-lg overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col">
        <h4 className="text-2xl font-semibold font-epilogue text-[#343434] tracking-tight">
          {name}
        </h4>
        <p className="text-lg font-medium font-inter text-[#9d9d9d]">
          {role}
        </p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mbark Malah",
      role: "Consultant",
      content: "L’organisation des contenus est claire et structurée. L’expérience mobile est vraiment fluide.\n\nUne application sérieuse, avec un vrai souci de confidentialité.",
      image: "/images/_ (4).jpeg"
    },
    {
      name: "Ilyas Ahmed",
      role: "Expert Juridique",
      content: "Une plateforme indispensable pour les professionnels. La gestion des dossiers est intuitive et le gain de temps est considérable.",
      image: "/images/_ (4).jpeg"
    }
  ];

  return (
    <section className="w-full bg-white py-24 flex flex-col items-center gap-16 px-8">
      <div className="max-w-[768px] w-full text-center space-y-5">
        <div className="space-y-3">
          <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
            Plus de 1 000 utilisateurs nous font déjà confiance.
          </span>
          <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
            Ce que disent nos utilisateurs
          </h2>
        </div>
        <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
          Des retours authentiques qui témoignent de la qualité de notre expérience digitale.
        </p>
      </div>

      <div className="max-w-[1216px] w-full bg-gradient-to-b from-[#e6f6ff]/50 to-[#1d5288]/10 rounded-[50px] p-8 md:p-16 border-8 border-transparent overflow-hidden">
        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-10">
          {testimonials.map((t, index) => (
            <TestimonialCard key={index} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
