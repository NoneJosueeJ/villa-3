import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Spaces from './components/Spaces';
import ServicesPage from './components/ServicesPage';
import Stages from './components/Stages';
import Booking from './components/Booking';
import Footer from './components/Footer';

export type Page = 'home' | 'spaces' | 'services' | 'stages' | 'booking';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'spaces':
        return <Spaces onNavigate={setCurrentPage} />;
      case 'services':
        return <ServicesPage onNavigate={setCurrentPage} />;
      case 'stages':
        return <Stages onNavigate={setCurrentPage} />;
      case 'booking':
        return <Booking />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="font-opensans bg-navy text-white min-h-screen selection:bg-gold selection:text-navy overflow-x-hidden flex flex-col">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
};

export default App;