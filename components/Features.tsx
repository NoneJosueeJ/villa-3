import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="group p-8 border border-white/5 bg-navy-light/20 hover:bg-navy-light/40 hover:border-gold/30 transition-all duration-300 rounded-sm">
    <div className="mb-6 inline-block p-4 rounded-full bg-navy border border-white/10 group-hover:border-gold/50 transition-colors">
      <i className={`fa-solid ${icon} text-2xl text-gold`}></i>
    </div>
    <h3 className="text-xl font-montserrat font-semibold text-white mb-3 group-hover:text-gold transition-colors">
      {title}
    </h3>
    <p className="text-stone font-light leading-relaxed">
      {description}
    </p>
  </div>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: "fa-bolt",
      title: "Oficina Remota",
      description: "Fibra óptica dedicada, redundancia de red y espacios de coworking ergonómicos diseñados para la productividad sin interrupciones."
    },
    {
      icon: "fa-mobile-screen-button",
      title: "Smart Access",
      description: "Olvídate de las llaves. Gestiona tu llegada con check-in 100% autónomo y códigos de acceso seguros desde tu celular."
    },
    {
      icon: "fa-mug-hot",
      title: "Herencia Viva",
      description: "Una experiencia sensorial con café de especialidad local, arquitectura restaurada y diseño de autor en cada rincón."
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-navy relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-montserrat font-bold text-gold tracking-widest uppercase mb-2">
            Nuestra Promesa
          </h2>
          <h3 className="text-3xl font-montserrat font-bold text-white">
            Excelencia en cada detalle
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;