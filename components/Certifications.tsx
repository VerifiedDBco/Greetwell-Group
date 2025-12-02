import React from 'react';
import { CERTIFICATIONS } from '../constants';

const Certifications: React.FC = () => {
  return (
    <section className="py-16 bg-stone-100 border-y border-stone-200">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 mb-8 font-medium uppercase tracking-widest text-xs">Accredited By Major Trade Bodies</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
          {CERTIFICATIONS.map((cert, idx) => (
             <div key={idx} className="flex flex-col items-center justify-center group cursor-default">
                 {/* Using text representation styled as logos for cleaner look without assets */}
                 <div className="h-16 flex items-center justify-center">
                     <span className="text-2xl font-black text-stone-400 group-hover:text-gw-green transition-colors font-serif border-2 border-stone-300 group-hover:border-gw-green px-4 py-2 rounded">
                        {cert.logoText}
                     </span>
                 </div>
                 <span className="text-[10px] mt-2 max-w-[100px] leading-tight text-stone-500 hidden md:block">{cert.name}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;