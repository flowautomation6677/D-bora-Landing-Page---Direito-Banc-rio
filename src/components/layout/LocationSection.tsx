import React from "react";

export default function LocationSection() {
  return (
    <section className="bg-brand-navy py-16 md:py-24 border-t border-brand-gold/10">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-brand-gold mb-4">
            Venha Tomar um Café Conosco
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Nossa estrutura está preparada para receber você e sua empresa com a discrição e segurança que o momento exige.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[#0d1627] p-8 md:p-12 rounded-xl border border-brand-gold/20 shadow-2xl">
          {/* Endereço */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-brand-gold font-medium text-xl mb-4 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Escritório Rio de Janeiro
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed ml-10">
                Avenida das Américas, 17150<br/>
                Bloco 1, Sala 451<br/>
                Recreio dos Bandeirantes<br/>
                Rio de Janeiro - RJ<br/>
                CEP: 22790-704
              </p>
            </div>

            <div>
              <h3 className="text-brand-gold font-medium text-xl mb-4 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                Escritório Nova Iguaçu
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed ml-10">
                R. Otávio Tarquino, 410<br/>
                Sala 911 - Centro<br/>
                Nova Iguaçu - RJ<br/>
                CEP: 26215-342
              </p>
            </div>

            <div>
              <h3 className="text-brand-gold font-medium text-xl mb-4 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.273-3.973-6.869-6.869l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                Atendimento Rápido
              </h3>
              <a 
                href="https://wa.me/5521996642328?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20reuni%C3%A3o." 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-brand-gold transition-colors text-lg ml-10 inline-block font-medium"
              >
                (21) 99664-2328
              </a>
            </div>
          </div>

          {/* Mapas */}
          <div className="flex flex-col gap-6">
            {/* Mapa Recreio */}
            <div className="w-full h-[250px] md:h-[280px] rounded-lg overflow-hidden shadow-lg shadow-black/40 border border-brand-gold/10 relative">
              <div className="absolute top-0 left-0 bg-brand-navy text-brand-gold px-4 py-2 text-sm font-medium z-10 rounded-br-lg border-b border-r border-brand-gold/20">
                Rio de Janeiro
              </div>
              <iframe 
                src="https://www.google.com/maps?q=Av.+das+Américas,+17150+-+Recreio+dos+Bandeirantes,+Rio+de+Janeiro+-+RJ,+22790-704&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Mapa Nova Iguaçu */}
            <div className="w-full h-[250px] md:h-[280px] rounded-lg overflow-hidden shadow-lg shadow-black/40 border border-brand-gold/10 relative">
              <div className="absolute top-0 left-0 bg-brand-navy text-brand-gold px-4 py-2 text-sm font-medium z-10 rounded-br-lg border-b border-r border-brand-gold/20">
                Nova Iguaçu
              </div>
              <iframe 
                src="https://www.google.com/maps?q=R.+Ot%C3%A1vio+Tarquino,+410+-+Centro,+Nova+Igua%C3%A7u+-+RJ,+26215-342&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
