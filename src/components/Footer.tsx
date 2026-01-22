import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-earth-dark pt-16 pb-8 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-3xl text-primary">agriculture</span>
              <h2 className="text-xl font-bold">AgroTienda</h2>
            </div>
            <p className="text-sm leading-relaxed font-body text-gray-400">
              Su socio en la agricultura desde 1994. Brindando suministros premium y conocimiento experto para una agricultura sostenible.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                 {/* Simple generic social icons */}
                 <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                 <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Enlaces Rápidos</h3>
            <ul className="flex flex-col gap-2 text-sm font-body">
              <li><a href="#about" className="hover:text-primary hover:underline transition-all">Sobre Nosotros</a></li>
              <li><a href="#products" className="hover:text-primary hover:underline transition-all">Catálogo de Productos</a></li>
              <li><a href="#services" className="hover:text-primary hover:underline transition-all">Servicios</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Carreras</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Política de Privacidad</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Categorías</h3>
            <ul className="flex flex-col gap-2 text-sm font-body">
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Semillas y Granos</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Fertilizantes</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Pesticidas</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Maquinaria Agrícola</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-all">Equipo de Seguridad</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Información de Contacto</h3>
            <ul className="flex flex-col gap-4 text-sm font-body">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                <span>123 Calle Cosecha, Valle Verde, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">phone</span>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">mail</span>
                <span>info@agrotienda.com</span>
              </li>
            </ul>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          <p>© 2024 AgroTienda. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
