import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative flex min-h-[600px] w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(16, 34, 21, 0.6), rgba(16, 34, 21, 0.7)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZ0H_k2fGJbF1-btm4pkMS3VbFAgrzb2oKyD556Hxady1mp1_SAqsm38lBQZB437NssLlYus4hgQhgJoviwgaZ_PM-r8u4a0k25d_FWiNDEzEXn0wi7iqhchbTK8w-JrRGJeTf0GRLfFpeqPQ3S19sHLgmMj_BXCzPwUT1TIMnYSKRHNmEnaAy9via4MZbZao4OK1VCMiUItV-6UxRYdfAhWGf2t3Pu7WOs4g0A4QzEJ0MF1yi1MWhUqoQICNo41-Wh37bEsxchOlx')`
      }}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl mb-6">
          Cultivando Éxito con <span className="text-primary">Suministros Premium</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-200 sm:text-xl mb-10 font-body">
          Desde semillas de alto rendimiento hasta maquinaria avanzada, proveemos todo lo necesario para una cosecha abundante. Con la confianza de los agricultores por más de 30 años.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button variant="primary">
            Explorar Catálogo
          </Button>
          <Button variant="outline">
            Nuestros Servicios
          </Button>
        </div>
      </div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 h-16 w-full overflow-hidden leading-none">
        <svg 
          className="relative block h-full w-full" 
          data-name="Layer 1" 
          preserveAspectRatio="none" 
          viewBox="0 0 1200 120" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            className="fill-background-light" 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
