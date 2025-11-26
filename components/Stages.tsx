import React from 'react';
import { Page } from '../App';

interface StagesProps {
  onNavigate: (page: Page) => void;
}

const Stages: React.FC<StagesProps> = ({ onNavigate }) => {
  const stages = [
    {
      id: "01",
      name: "Restauración Patrimonial",
      status: "Completado",
      date: "Q4 2024",
      description: "Recuperación de la estructura original y adecuación de espacios comunes.",
      active: false
    },
    {
      id: "02",
      name: "Integración Tecnológica",
      status: "En Progreso",
      date: "Q1 2025",
      description: "Instalación de fibra óptica, cerraduras inteligentes y sistemas IoT.",
      active: true
    },
    {
      id: "03",
      name: "Expansión de Suites",
      status: "Próximamente",
      date: "Q3 2025",
      description: "Construcción del bloque B con 5 nuevas unidades premium.",
      active: false
    }
  ];

  const modules = [
    {
      name: "Módulo Alpha",
      equity: "2% Equity",
      price: "$15,000",
      roi: "12-15% Est.",
      spots: 2
    },
    {
      name: "Módulo Beta",
      equity: "5% Equity",
      price: "$35,000",
      roi: "14-16% Est.",
      spots: 1
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-navy min-h-screen">
      <div className="container mx-auto px-6">
        {/* Roadmap */}
        <div className="mb-24">
          <h2 className="text-gold font-montserrat font-bold text-sm tracking-widest uppercase mb-2">Roadmap</h2>
          <h1 className="text-4xl font-montserrat font-bold text-white mb-12">Etapas del Proyecto</h1>
          
          <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12">
            {stages.map((stage) => (
              <div key={stage.id} className="relative pl-12">
                <span className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full ${stage.active ? 'bg-gold shadow-[0_0_10px_#E7A96B]' : 'bg-stone'}`}></span>
                <div className={`p-6 rounded-sm border ${stage.active ? 'bg-navy-light/40 border-gold/30' : 'bg-transparent border-white/5'}`}>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                    <h3 className={`text-xl font-bold font-montserrat ${stage.active ? 'text-white' : 'text-stone'}`}>
                      <span className="text-gold mr-2 text-sm">{stage.id}.</span> {stage.name}
                    </h3>
                    <span className={`text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full w-fit mt-2 md:mt-0 ${
                      stage.status === 'Completado' ? 'bg-green-900/30 text-green-400' : 
                      stage.status === 'En Progreso' ? 'bg-gold/20 text-gold' : 'bg-white/10 text-stone'
                    }`}>
                      {stage.status} • {stage.date}
                    </span>
                  </div>
                  <p className="text-stone font-light text-sm">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Modules */}
        <div>
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
             <div>
                <h2 className="text-gold font-montserrat font-bold text-sm tracking-widest uppercase mb-2">Oportunidades</h2>
                <h1 className="text-3xl font-montserrat font-bold text-white">Módulos de Inversión</h1>
             </div>
             <p className="text-stone text-sm max-w-md mt-4 md:mt-0 text-right">
               Participa en la rentabilidad de Villa Tres adquiriendo módulos de propiedad fraccionada.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             {modules.map((mod, i) => (
               <div key={i} className="bg-gradient-to-br from-navy-light to-navy border border-white/10 p-8 rounded-sm hover:border-gold/50 transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-2xl font-montserrat font-bold text-white">{mod.name}</h3>
                    <div className="bg-gold text-navy font-bold text-xs px-2 py-1 rounded">
                       {mod.spots} Disponibles
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 mb-8">
                     <div>
                        <span className="block text-stone text-xs uppercase tracking-wider mb-1">Participación</span>
                        <span className="text-xl text-white font-semibold">{mod.equity}</span>
                     </div>
                     <div>
                        <span className="block text-stone text-xs uppercase tracking-wider mb-1">Valor</span>
                        <span className="text-xl text-gold font-semibold">{mod.price}</span>
                     </div>
                     <div className="col-span-2">
                        <span className="block text-stone text-xs uppercase tracking-wider mb-1">Retorno Estimado</span>
                        <span className="text-xl text-green-400 font-semibold">{mod.roi}</span>
                     </div>
                  </div>
                  <button 
                    onClick={() => onNavigate('booking')}
                    className="w-full py-3 border border-white/20 text-white font-montserrat uppercase tracking-wider text-sm hover:bg-gold hover:border-gold hover:text-navy transition-all"
                  >
                    Solicitar Información
                  </button>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stages;