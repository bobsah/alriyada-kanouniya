import React from 'react';
import { Button } from './ui/button';

const Contact = () => {
  return (
    <section className="w-full bg-white py-[160px] flex flex-col items-center gap-16 px-8">
      {/* Header Section */}
      <div className="max-w-[839px] w-full text-center space-y-5">
        <div className="space-y-3">
          <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
            CONTACTEZ NOUS
          </span>
          <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
            Vous êtes un Expert Juridique ou un Utilisateur ?
          </h2>
        </div>
        <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
          Contactez-nous pour obtenir un compte professionnel ou répondre aux questions
        </p>
      </div>

      {/* Service Card with Form */}
      <div className="max-w-[1216px] w-full bg-[#2a4496] rounded-[40px] border-[16px] border-white shadow-[0_1px_42px_rgba(153,153,153,0.1)] flex flex-col lg:flex-row overflow-hidden">
        {/* Left Side: Info */}
        <div className="w-full lg:w-[45%] p-8 md:p-12 flex flex-col justify-between gap-12 bg-[#2a4496]">
          <div className="space-y-8">
            <div className="w-full aspect-[5/4] bg-white/10 rounded-3xl overflow-hidden border border-white/20">
              <img 
                src="/images/Frame 57.png" 
                alt="Professional Platform" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-[35px] font-semibold font-epilogue text-white leading-[1.34] tracking-[-1px]">
                Rejoignez notre platforme Professionelle
              </h3>
              <p className="text-[20px] font-semibold font-inter text-[#cdd2d8] leading-[1.35]">
                Si vous êtes un expert juridique souhaitant rejoindre la plateforme, ou un utilisateur ayant une question, vous pouvez nous contacter via le formulaire ci-dessous.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-[55%] bg-[#f5f6f7] p-8 md:p-12">
          <div className="max-w-[615px] mx-auto space-y-10">
            <h4 className="text-[42px] font-medium font-inter text-black text-center tracking-[1px]">
              Salut ! <img src="/images/👋 (1).png" alt="Wave" className="inline-block w-10 h-10" />
            </h4>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1 bg-white p-4 rounded-xl border border-[#e2e2e2]">
                  <label className="text-[12px] font-normal font-inter text-[#757575]">Prénom</label>
                  <input type="text" placeholder="Youcef" className="w-full text-[16px] font-normal font-inter text-black outline-none bg-transparent" />
                </div>
                <div className="space-y-1 bg-white p-4 rounded-xl border border-[#e2e2e2]">
                  <label className="text-[12px] font-normal font-inter text-[#757575]">Nom de famille</label>
                  <input type="text" placeholder="Iyad" className="w-full text-[16px] font-normal font-inter text-black outline-none bg-transparent" />
                </div>
              </div>

              <div className="space-y-1 bg-white p-4 rounded-xl border border-[#e2e2e2]">
                <label className="text-[12px] font-normal font-inter text-[#757575]">Email</label>
                <input type="email" placeholder="example@email.com" className="w-full text-[16px] font-normal font-inter text-black outline-none bg-transparent" />
              </div>

              <div className="space-y-1 bg-white p-4 rounded-xl border border-[#e2e2e2]">
                <label className="text-[12px] font-normal font-inter text-[#757575]">Numéro de téléphone</label>
                <input type="tel" placeholder="+213 5XX XX XX XX" className="w-full text-[16px] font-normal font-inter text-black outline-none bg-transparent" />
              </div>

              <div className="space-y-1 bg-white p-4 rounded-xl border border-[#e2e2e2]">
                <label className="text-[12px] font-normal font-inter text-[#757575]">Message</label>
                <textarea rows={4} placeholder="Votre message ici..." className="w-full text-[16px] font-normal font-inter text-black outline-none bg-transparent resize-none" />
              </div>

              <Button className="w-full h-[64px] bg-[#1d5288] text-white rounded-xl font-semibold font-epilogue text-lg shadow-lg hover:bg-[#3366cc] transition-all">
                Envoyer
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
