import React from 'react';
import { Page } from '../App';

interface HeroProps {
  onNavigate?: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Villa Tres Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/70 to-navy"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <span className="block text-gold font-montserrat text-sm tracking-[0.3em] mb-4 animate-fade-in-up">
          EST. 2025 • SAMBORONDÓN
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-montserrat font-bold text-white leading-tight mb-6 drop-shadow-lg">
          El encanto de la tradición, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
            la eficiencia de hoy.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-stone text-lg md:text-xl font-light mb-10 leading-relaxed">
          Hospitalidad Inteligente en Samborondón. Check-in autónomo, diseño patrimonial y wifi de alta velocidad para el viajero moderno.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => onNavigate && onNavigate('booking')}
            className="px-8 py-4 bg-gold text-navy font-montserrat font-bold text-sm uppercase tracking-wider hover:bg-white transition-colors duration-300 shadow-lg shadow-gold/20 rounded-sm"
          >
            Ver Disponibilidad
          </button>
          <button 
            onClick={() => onNavigate && onNavigate('spaces')}
            className="px-8 py-4 border border-stone text-white font-montserrat text-sm uppercase tracking-wider hover:border-gold hover:text-gold transition-colors duration-300 rounded-sm"
          >
            Explorar Espacios
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="fa-solid fa-chevron-down text-gold text-xl"></i>
      </div>
    </section>
  );
};

export default Hero;