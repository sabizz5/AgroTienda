import React from 'react';
import { STATS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          
          {/* Image Side */}
          <div className="relative">
            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-xl lg:h-[500px]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3EErr3EYWIQnqhqd04SNYQElG0jooxR1v1y-GVM0iVm7-UP94ry8rig5TKi-_hyfI45aYRRhsQD13U7h95CMAdxxKBSd82tynWFuM2uq7e_mqVMxbS9zBCL92uVs5jNYJ-FfS38JHUA1tcOT-LEmFPgSLkjlCzjToodAEAoUP8zxsB0wv-tW0gBLYtV0CYUKxac1aYPNLKokIsNPFZYW8faco3eYkxBURzaEwYeY2gh7iTtVDp4sVUlmM8g9bIA8GqmYnMAV3OHVw" 
                alt="Manos de granjero con tierra fértil" 
                className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/95 p-6 backdrop-blur shadow-lg border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                    <span className="material-symbols-outlined icon-filled">verified</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-earth-dark">Experiencia Confiable</h3>
                    <p className="text-sm text-gray-600">Más de 3 décadas de innovación agrícola.</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Dots Decoration Pattern (CSS based SVG for simplicity) */}
            <div className="absolute -top-4 -right-4 -z-10 h-24 w-24 opacity-40" style={{backgroundImage: 'radial-gradient(#13ec49 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
          </div>

          {/* Text Side */}
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-earth-dark">
              Quiénes Somos
            </span>
            <h2 className="text-3xl font-bold leading-tight text-earth-dark sm:text-4xl">
              Raíces Profundas en la <br /><span className="text-primary decoration-slice">Agricultura</span>
            </h2>
            <p className="text-lg text-gray-600 font-body">
              En AgroTienda, creemos en el poder de la tierra. Fundada sobre principios de sostenibilidad y calidad, nos hemos asociado con agricultores para maximizar su potencial durante más de 30 años.
            </p>
            <p className="text-base text-gray-600 font-body">
              Nuestra misión es simple: proveer insumos agrícolas de la más alta calidad y asesoría experta para asegurar que su cosecha sea exitosa, temporada tras temporada. Combinamos sabiduría tradicional con tecnología moderna.
            </p>
            
            <div className="mt-4 grid grid-cols-2 gap-6">
              {STATS.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-2">
                  <span className="text-3xl font-bold text-earth-dark">{stat.value}</span>
                  <span className="text-sm font-medium text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>

            <button className="mt-4 w-fit text-sm font-bold text-primary underline underline-offset-4 hover:text-primary-hover">
              Conoce más sobre nuestra historia →
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
