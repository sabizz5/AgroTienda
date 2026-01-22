import React from 'react';
import { VALUE_PROPS } from '../constants';

const ValueProps: React.FC = () => {
  return (
    <section id="services" className="bg-earth-dark py-12">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-8 px-4 text-center sm:gap-16 lg:justify-between lg:px-8">
        {VALUE_PROPS.map((prop, idx) => (
          <div key={idx} className="flex flex-col items-center group">
            <span className="material-symbols-outlined mb-2 text-4xl text-primary transition-transform group-hover:scale-110 duration-300">{prop.icon}</span>
            <span className="text-sm font-medium text-gray-300">{prop.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ValueProps;
