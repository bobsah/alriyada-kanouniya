import React, { useState } from 'react';

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div 
    className={`w-full rounded-[29px] border-8 border-transparent transition-all duration-300 cursor-pointer overflow-hidden shadow-[0_2px_3.5px_rgba(0,0,0,0.09)] ${isOpen ? 'bg-[#1d5288]/[0.09]' : 'bg-[#1d5288]/[0.09]'}`}
    onClick={onClick}
  >
    <div className="p-6 md:p-8 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[22px] md:text-[26px] font-semibold font-poppins text-[#1d5288] leading-[1.25] tracking-[-0.52px]">
          {question}
        </h3>
        <div className="shrink-0 w-10 h-10 flex items-center justify-center">
          {isOpen ? (
            <div className="w-6 h-1 bg-[#1d5288] rounded-full" />
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="#1d5288" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>
      
      {isOpen && (
        <p className="text-[18px] font-normal font-inter text-[#596780] leading-[1.44]">
          {answer}
        </p>
      )}
    </div>
  </div>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Comment fonctionne la consultation juridique en ligne ?",
      answer: "Vous pouvez envoyer une demande de consultation en remplissant le formulaire disponible sur la plateforme. Après analyse de votre demande, celle-ci sera attribuée à un expert juridique qui vous fournira une réponse."
    },
    {
      question: "Comment envoyer une demande de consultation ?",
      answer: "Connectez-vous à votre compte, accédez à la section 'Conseil Juridique', remplissez le formulaire avec vos détails et soumettez votre demande."
    },
    {
      question: "Comment suivre l’état de ma consultation ?",
      answer: "Vous recevrez des notifications en temps réel via l'application et vous pourrez consulter l'historique de vos demandes dans votre profil."
    },
    {
      question: "Où puis-je consulter la réponse de l’expert ?",
      answer: "Une fois traitée, la réponse sera disponible directement dans l'application sous l'onglet 'Mes Consultations'."
    },
    {
      question: "Est-ce que je recevrai une attestation après la formation ?",
      answer: "Oui, chaque formation complétée avec succès donne lieu à la délivrance d'un certificat professionnel certifié par nos experts."
    },
    {
      question: "Comment s’inscrire à une formation ?",
      answer: "Parcourez notre catalogue, sélectionnez la formation qui vous intéresse et cliquez sur 'S'inscrire' pour commencer immédiatement."
    }
  ];

  return (
    <section className="w-full bg-white py-24 px-8">
      <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-16">
        {/* Header Section */}
        <div className="max-w-[768px] w-full text-center space-y-5">
          <div className="space-y-3">
            <span className="text-[18px] font-semibold font-poppins text-[#1d5288] tracking-[-0.36px] uppercase">
              QUESTIONS & RÉPONSES
            </span>
            <h2 className="text-[36px] font-semibold font-poppins text-[#333d6c] tracking-[-1.08px]">
              Découvrez notre plateforme grâce aux questions des utilisateurs
            </h2>
          </div>
          <p className="text-[20px] font-normal font-poppins text-[#596780] tracking-[-0.4px]">
            Un service digital pour obtenir un accompagnement juridique fiable et confidentiel.
          </p>
        </div>

        {/* FAQ Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            {faqs.slice(0, 3).map((faq, index) => (
              <FAQItem 
                key={index}
                {...faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
          <div className="space-y-6">
            {faqs.slice(3, 6).map((faq, index) => (
              <FAQItem 
                key={index + 3}
                {...faq}
                isOpen={openIndex === index + 3}
                onClick={() => setOpenIndex(openIndex === index + 3 ? -1 : index + 3)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
