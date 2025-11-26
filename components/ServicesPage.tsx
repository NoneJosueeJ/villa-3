import React from 'react';
import { Page } from '../App';

interface ServicesPageProps {
  onNavigate: (page: Page) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const categories = [
    {
      title: "Business Ready",
      icon: "fa-briefcase",
      items: [
        "Wifi 6E de Alta Velocidad (300Mbps)",
        "Salas de juntas bajo demanda",
        "Impresión segura y escáner",
        "Sillas ergonómicas Herman Miller",
        "Pantallas 4K para presentaciones"
      ]
    },
    {
      title: "Premium Lifestyle",
      icon: "fa-martini-glass",
      items: [
        "Café de especialidad ilimitado",
        "Gimnasio boutique equipado",
        "Servicio de lavandería express",
        "Amenidades de baño orgánicas",
        "Colchones de calidad hotelera"
      ]
    },
    {
      title: "Villa Concierge",
      icon: "fa-bell-concierge",
      items: [
        "Check-in/out autónomo 24/7",
        "Reservas en restaurantes exclusivos",
        "Transporte privado VIP",
        "Soporte técnico dedicado",
        "Limpieza diaria programada"
      ]
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-navy min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
          <div className="md:w-1/3">
             <div className="w-12 h-1 bg-gold mb-6"></div>
             <h1 className="text-4xl font-montserrat font-bold text-white mb-6">
               Más que una estadía,<br />
               <span className="text-stone-light font-light italic">una experiencia curada.</span>
             </h1>
             <p className="text-stone mb-8">
               Hemos anticipado cada necesidad del viajero moderno para ofrecer un servicio fluido, discreto y eficiente.
             </p>
             <button 
                onClick={() => onNavigate('booking')}
                className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-navy transition-colors font-montserrat text-sm"
             >
                Solicitar Servicios
             </button>
          </div>

          <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat, idx) => (
              <div key={idx} className={`bg-white/5 p-8 rounded-sm hover:bg-white/10 transition-colors ${idx === 2 ? 'md:col-span-2' : ''}`}>
                 <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-gold text-xl border border-white/10">
                       <i className={`fa-solid ${cat.icon}`}></i>
                    </div>
                    <h3 className="text-xl font-montserrat font-bold text-white">{cat.title}</h3>
                 </div>
                 <ul className="space-y-4">
                    {cat.items.map((item, i) => (
                      <li key={i} className="flex items-start text-stone-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 mr-3 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                 </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;