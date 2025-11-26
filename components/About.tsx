import React from 'react';

const About: React.FC = () => {
  return (
    <section id="tech" className="py-24 bg-gradient-to-r from-navy to-navy-light relative overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        {/* Text Content */}
        <div className="w-full md:w-1/2 order-2 md:order-1">
          <div className="w-16 h-1 bg-gold mb-8"></div>
          <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-white mb-6 leading-tight">
            No atendemos clientes, <br />
            <span className="italic font-light text-stone-light">recibimos invitados.</span>
          </h2>
          <p className="text-stone text-lg leading-relaxed mb-6 font-light">
            Villa Tres fusiona la calidez de la hospitalidad ítalo-argentina con la gestión tecnológica moderna.
          </p>
          <p className="text-stone text-lg leading-relaxed mb-8 font-light">
            Creamos un ecosistema donde los negocios y el descanso conviven en perfecta armonía. Cada suite está pensada para ser tu refugio privado en el corazón de Samborondón, con la privacidad que exiges y el servicio que mereces.
          </p>
          <div className="flex items-center gap-4 text-gold">
             <i className="fa-solid fa-location-dot"></i>
             <span className="font-montserrat font-medium tracking-wide">Km 2.5 Vía Samborondón</span>
          </div>
        </div>

        {/* Image Composition */}
        <div className="w-full md:w-1/2 order-1 md:order-2 relative">
          <div className="relative z-10 border border-gold/20 p-2">
            <img 
              src="https://picsum.photos/600/700?grayscale" 
              alt="Villa Tres Architecture" 
              className="w-full h-auto shadow-2xl filter brightness-75 contrast-125"
            />
          </div>
          {/* Back square */}
          <div className="absolute -bottom-6 -left-6 w-full h-full border border-stone/20 z-0"></div>
        </div>
      </div>
    </section>
  );
};

export default About;