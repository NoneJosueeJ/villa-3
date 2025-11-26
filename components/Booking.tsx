import React, { useState } from 'react';

const Booking: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Estadía',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubmitted(true), 1000);
  };

  if (submitted) {
    return (
      <div className="pt-28 pb-20 bg-navy min-h-screen flex items-center justify-center">
        <div className="bg-white/5 p-12 rounded-sm border border-gold/30 text-center max-w-lg mx-6 animate-fade-in-up">
          <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center text-navy text-3xl mx-auto mb-6">
            <i className="fa-solid fa-check"></i>
          </div>
          <h2 className="text-2xl font-montserrat font-bold text-white mb-4">¡Solicitud Recibida!</h2>
          <p className="text-stone mb-8">
            Gracias por tu interés en Villa Tres. Nuestro equipo de concierge te contactará en breve para confirmar los detalles.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="text-gold font-bold hover:text-white transition-colors"
          >
            Volver al formulario
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-navy min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute right-0 top-1/4 w-96 h-96 bg-gold blur-[120px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-navy-light/50 backdrop-blur-lg border border-white/10 rounded-sm p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-montserrat font-bold text-white mb-4">Agenda tu Visita</h1>
            <p className="text-stone font-light">
              Ya sea para disfrutar de nuestros espacios o invertir en el futuro de la hospitalidad.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold font-bold">Nombre Completo</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-navy-dark border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-colors rounded-sm placeholder-stone/50"
                  placeholder="Ej. Juan Pérez"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold font-bold">Correo Electrónico</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-navy-dark border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-colors rounded-sm placeholder-stone/50"
                  placeholder="juan@ejemplo.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold font-bold">Tipo de Interés</label>
                <select 
                  className="w-full bg-navy-dark border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-colors rounded-sm appearance-none"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                >
                  <option>Estadía (Reservar Suite)</option>
                  <option>Inversión (Módulos)</option>
                  <option>Evento Corporativo</option>
                  <option>Otro</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gold font-bold">Fecha Preferida</label>
                <input 
                  type="date" 
                  className="w-full bg-navy-dark border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-colors rounded-sm placeholder-stone/50"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-gold font-bold">Mensaje Adicional</label>
              <textarea 
                rows={4}
                className="w-full bg-navy-dark border border-white/10 p-4 text-white focus:outline-none focus:border-gold transition-colors rounded-sm placeholder-stone/50"
                placeholder="Cuéntanos más sobre tus necesidades..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <div className="pt-4">
              <button 
                type="submit"
                className="w-full py-4 bg-gold text-navy font-montserrat font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-navy transition-all duration-300 shadow-lg shadow-gold/20"
              >
                Enviar Solicitud
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;