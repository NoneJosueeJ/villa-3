import React from 'react';
import Hero from './Hero';
import Features from './Features';
import About from './About';
import Metrics from './Metrics';
import { Page } from '../App';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Features />
      <About />
      <Metrics />
    </>
  );
};

export default Home;