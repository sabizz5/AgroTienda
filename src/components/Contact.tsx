import React, { useState } from 'react';
import Button from './Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add real submission logic here
    alert("Mensaje enviado (simulación)");
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative bg-background-light">
      {/* Texture Overlay (Simulated with CSS) */}
      <div className="absolute inset-0 bg-gray-50 opacity-50 pointer-events-none mix-blend-multiply" style={{backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIi8+CjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IiNjY2MiLz4KPC9zdmc+")'}}></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Form Section */}
            <div className="p-8 sm:p-12 lg:p-16">
              <h2 className="text-2xl font-bold text-earth-dark sm:text-3xl">Contáctanos</h2>
              <p className="mt-2 text-gray-600 font-body">¿Tienes alguna pregunta sobre un producto? Llena el formulario y te responderemos a la brevedad.</p>
              
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold text-earth-dark">Nombre</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan Pérez"
                    className="w-full rounded-lg border border-gray-300 bg-background-light px-4 py-3 text-earth-dark focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold text-earth-dark">Correo electrónico</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="juan@campo.com"
                    className="w-full rounded-lg border border-gray-300 bg-background-light px-4 py-3 text-earth-dark focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-bold text-earth-dark">Mensaje</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="¿Cómo podemos ayudarte?"
                    className="w-full rounded-lg border border-gray-300 bg-background-light px-4 py-3 text-earth-dark focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-shadow resize-none"
                    required
                  ></textarea>
                </div>
                <Button type="submit" variant="secondary" className="mt-2 w-full">
                  Enviar Mensaje
                </Button>
              </form>
            </div>

            {/* WhatsApp / Chat Section */}
            <div className="relative flex flex-col items-center justify-center bg-green-50 p-8 text-center sm:p-12 lg:p-16">
               {/* Pattern Background */}
              <div className="absolute inset-0 z-0 opacity-10" style={{backgroundImage: 'radial-gradient(#1a3c26 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
              
              <div className="relative z-10 flex flex-col items-center max-w-sm">
                <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg animate-pulse">
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-whatsapp" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-earth-dark">Chatea con nosotros</h3>
                <p className="mt-4 text-gray-600 font-body">¿Necesitas asistencia inmediata con tu pedido o tienes una pregunta rápida? Nuestros agrónomos están en línea.</p>
                
                <Button variant="whatsapp" className="mt-8 gap-3">
                  Abrir WhatsApp
                </Button>
                
                <p className="mt-4 text-sm text-gray-500">Disponible Lun-Vie, 8am - 6pm</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
