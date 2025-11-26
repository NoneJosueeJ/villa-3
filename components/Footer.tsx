import React from 'react';
import { Page } from '../App';

interface FooterProps {
  onNavigate?: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (page: Page) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-navy-dark border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <h2 className="text-2xl font-montserrat font-bold text-white mb-6">VILLA TRES</h2>
            <p className="text-stone text-sm leading-relaxed mb-6">
              Redefiniendo el estándar de la hospitalidad en Ecuador. Privacidad, tecnología y diseño atemporal.
            </p>
            <a href="mailto:concierge@villatres.com" className="text-gold hover:text-white transition-colors text-sm font-semibold">
              concierge@villatres.com
            </a>
          </div>

          {/* Navigation */}
          <div className="col-span-1 flex flex-col space-y-4">
            <h4 className="text-white font-montserrat font-bold uppercase tracking-wider text-sm mb-2">Explorar</h4>
            <button onClick={handleLink('spaces')} className="text-stone hover:text-gold transition-colors text-sm text-left">Suites & Lofts</button>
            <button onClick={handleLink('services')} className="text-stone hover:text-gold transition-colors text-sm text-left">Servicios Premium</button>
            <button onClick={handleLink('stages')} className="text-stone hover:text-gold transition-colors text-sm text-left">Inversionistas</button>
            <button onClick={handleLink('booking')} className="text-stone hover:text-gold transition-colors text-sm text-left">Reservar</button>
          </div>

          {/* Social / Legal */}
          <div className="col-span-1">
             <h4 className="text-white font-montserrat font-bold uppercase tracking-wider text-sm mb-4">Síguenos</h4>
             <div className="flex space-x-4 mb-8">
                <a href="https://instagram.com/villa.tres" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-navy transition-all">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-navy transition-all">
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-gold hover:text-navy transition-all">
                  <i className="fa-brands fa-airbnb"></i>
                </a>
             </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-stone-light">
          <p className="mb-4 md:mb-0">© 2025 Villa Tres. Samborondón, Ecuador. Todos los derechos reservados.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;