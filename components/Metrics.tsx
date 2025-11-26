import React from 'react';

const MetricCard: React.FC<{ value: string; label: string; icon: string; highlight?: boolean }> = ({ value, label, icon, highlight }) => (
  <div className={`relative p-6 rounded-lg backdrop-blur-sm border transition-transform duration-300 hover:-translate-y-2 ${highlight ? 'bg-gold/10 border-gold/40' : 'bg-white/5 border-white/10'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`text-3xl font-montserrat font-bold ${highlight ? 'text-gold' : 'text-white'}`}>
        {value}
      </div>
      <div className={`p-2 rounded-full ${highlight ? 'bg-gold/20 text-gold' : 'bg-white/10 text-stone'}`}>
        <i className={`fa-solid ${icon}`}></i>
      </div>
    </div>
    <div className="text-sm font-opensans uppercase tracking-wider text-stone font-semibold">
      {label}
    </div>
    {/* Decorative line */}
    <div className={`mt-4 h-1 w-8 rounded-full ${highlight ? 'bg-gold' : 'bg-stone/50'}`}></div>
  </div>
);

const Metrics: React.FC = () => {
  return (
    <section className="py-24 bg-navy-dark relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-montserrat font-bold text-white mb-2">Transparencia Digital</h2>
            <p className="text-stone">Métricas en tiempo real de nuestra operación.</p>
          </div>
          <div className="mt-4 md:mt-0">
             <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wide">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                System Operational
             </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard 
            value="4.9/5" 
            label="Airbnb Rating" 
            icon="fa-star" 
            highlight={true}
          />
          <MetricCard 
            value="100%" 
            label="Wifi Uptime" 
            icon="fa-wifi" 
          />
          <MetricCard 
            value="Elite" 
            label="Superhost Status" 
            icon="fa-medal" 
          />
        </div>

        {/* Graph Simulation */}
        <div className="mt-8 p-6 bg-white/5 border border-white/5 rounded-lg">
           <div className="flex justify-between items-center mb-4">
              <h4 className="text-white font-montserrat text-sm">Ocupación Mensual (Último Trimestre)</h4>
              <i className="fa-solid fa-chart-line text-stone"></i>
           </div>
           <div className="flex items-end gap-2 h-32">
              <div className="w-full bg-navy-light h-[60%] rounded-t-sm hover:bg-gold/40 transition-colors"></div>
              <div className="w-full bg-navy-light h-[85%] rounded-t-sm hover:bg-gold/60 transition-colors relative">
                 <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white text-navy text-xs font-bold px-2 py-1 rounded shadow-lg">Current</div>
              </div>
              <div className="w-full bg-navy-light h-[75%] rounded-t-sm hover:bg-gold/40 transition-colors"></div>
           </div>
           <div className="flex justify-between mt-2 text-xs text-stone font-mono">
              <span>NOV</span>
              <span>DIC</span>
              <span>ENE</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;