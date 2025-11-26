import React from 'react';
import { Page } from '../App';

interface SpacesProps {
  onNavigate: (page: Page) => void;
}

const Spaces: React.FC<SpacesProps> = ({ onNavigate }) => {
  const spaces = [
    {
      title: "Suite 01: The Loft",
      description: "Un espacio de doble altura con luz natural abundante, ideal para estancias largas y trabajo creativo.",
      price: "$120 / Noche",
      size: "65m²",
      image: "https://picsum.photos/800/600?grayscale&random=1",
      features: ["Smart Kitchen", "Workspace Dedicado", "Baño tipo Spa"]
    },
    {
      title: "Suite 02: The Studio",
      description: "Minimalismo eficiente. Perfecto para el viajero de negocios que valora la funcionalidad y el silencio.",
      price: "$95 / Noche",
      size: "45m²",
      image: "https://picsum.photos/800/600?grayscale&random=2",
      features: ["Cama Queen", "Soundproofing", "Coffee Station"]
    },
    {
      title: "Suite 03: The Garden",
      description: "Conexión directa con la naturaleza. Una terraza privada para desconectar después de un día de reuniones.",
      price: "$150 / Noche",
      size: "75m²",
      image: "https://picsum.photos/800/600?grayscale&random=3",
      features: ["Terraza Privada", "Outdoor Lounge", "King Size"]
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-navy min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold font-montserrat font-bold text-sm tracking-[0.2em] uppercase mb-4">
            Alojamiento
          </h2>
          <h1 className="text-4xl md:text-5xl font-montserrat font-bold text-white mb-6">
            Nuestros Espacios
          </h1>
          <p className="max-w-2xl mx-auto text-stone text-lg font-light">
            Diseñados meticulosamente para inspirar y relajar. Cada suite es una galería de diseño habitable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {spaces.map((space, index) => (
            <div key={index} className="group bg-navy-light/30 border border-white/5 hover:border-gold/30 rounded-sm overflow-hidden transition-all duration-300 hover:-translate-y-2">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={space.image} 
                  alt={space.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-xl font-montserrat font-bold text-white group-hover:text-gold transition-colors">
                    {space.title}
                  </h3>
                </div>
                <p className="text-stone text-sm mb-6 leading-relaxed">
                  {space.description}
                </p>
                <div className="space-y-2 mb-8">
                  {space.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-xs text-stone-light">
                      <i className="fa-solid fa-check text-gold mr-2"></i>
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                  <span className="text-gold font-montserrat font-bold">{space.price}</span>
                  <button 
                    onClick={() => onNavigate('booking')}
                    className="text-xs uppercase tracking-widest text-white hover:text-gold transition-colors"
                  >
                    Reservar <i className="fa-solid fa-arrow-right ml-1"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Spaces;