import React from 'react';
import { PRODUCTS } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="products" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-earth-dark sm:text-4xl">Nuestros Productos y Servicios</h2>
          <p className="mt-4 text-lg text-gray-600 font-body">Todo lo que necesitas desde la siembra hasta la cosecha.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-background-light p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`mb-4 flex size-14 items-center justify-center rounded-full ${product.iconBgClass} ${product.iconColorClass} group-hover:bg-primary group-hover:text-white transition-colors`}>
                <span className="material-symbols-outlined text-3xl">{product.icon}</span>
              </div>
              <h3 className="mb-2 text-xl font-bold text-earth-dark">{product.title}</h3>
              <p className="mb-4 text-sm text-gray-600 font-body">{product.description}</p>
              
              <a href="#" className="mt-auto flex items-center text-sm font-bold text-earth-dark hover:text-primary transition-colors">
                Ver Detalle <span className="material-symbols-outlined ml-1 text-base">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
