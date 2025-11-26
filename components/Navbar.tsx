import React, { useState, useEffect } from 'react';
import { Page } from '../App';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const navLinks: { name: string; page: Page }[] = [
    { name: 'Espacios', page: 'spaces' },
    { name: 'Servicios', page: 'services' },
    { name: 'Etapas', page: 'stages' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || currentPage !== 'home' ? 'bg-navy/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="z-50 cursor-pointer" onClick={() => handleNav('home')}>
          <span className="text-2xl font-montserrat font-bold tracking-widest text-white border-b-2 border-gold pb-1 hover:text-gold transition-colors">
            VILLA TRES
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNav(link.page)}
              className={`text-sm tracking-wide uppercase transition-colors font-montserrat ${
                currentPage === link.page ? 'text-gold font-medium' : 'text-stone hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNav('booking')} 
            className="px-6 py-2 border border-gold text-gold font-montserrat text-sm tracking-wide hover:bg-gold hover:text-navy transition-all duration-300 rounded-sm"
          >
            Reservar Visita
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden z-50">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gold focus:outline-none text-2xl"
          >
            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-navy z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
          <button 
            onClick={() => handleNav('home')}
            className="text-2xl font-montserrat text-white hover:text-gold"
          >
            Inicio
          </button>
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNav(link.page)}
              className="text-2xl font-montserrat text-white hover:text-gold"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => handleNav('booking')} 
            className="mt-4 px-8 py-3 border-2 border-gold text-gold font-bold font-montserrat uppercase hover:bg-gold hover:text-navy"
          >
            Reservar Visita
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;