import React from 'react';
import { RECITERS } from '../constants';
import { Play, Mic2, Award } from 'lucide-react';

const Reciters: React.FC = () => {
  return (
    <section id="reciters" className="py-24 bg-islamic-light/50 relative">
      {/* Background Ornament */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-slate-50 to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-4 border border-islamic-primary/10">
            <Mic2 className="w-4 h-4 text-islamic-primary" />
            <span className="text-islamic-primary font-bold text-xs tracking-widest uppercase">Line Up Eksklusif</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-islamic-dark font-bold mb-4">Para Qari Undangan</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Menghadirkan suara-suara emas yang telah mengguncang panggung tilawah internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RECITERS.map((reciter, idx) => (
            <div 
              key={reciter.id} 
              className="group relative h-[500px] rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-islamic-primary/20 transition-all duration-500 bg-islamic-dark"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              {/* Full Background Image with Cinematic Effect - Added object-top for face focus */}
              <div className="absolute inset-0 bg-slate-800">
                <img 
                  src={reciter.image} 
                  alt={reciter.name} 
                  className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0 opacity-90 group-hover:opacity-100"
                />
              </div>

              {/* Gradient Overlay - Adjusted to be lighter at the top so faces are visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-islamic-dark/95 via-islamic-dark/40 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80"></div>
              
              {/* Decorative Pattern Overlay */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay pointer-events-none"></div>

              {/* Artistic Inner Frame */}
              <div className="absolute inset-4 border border-white/20 rounded-3xl z-20 pointer-events-none transition-all duration-500 group-hover:inset-3 group-hover:border-islamic-accent/50"></div>

              {/* Top Badges */}
              <div className="absolute top-6 left-6 z-30 flex items-center gap-2">
                 <span className="inline-block bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/30 shadow-lg uppercase tracking-wider">
                    {reciter.origin}
                 </span>
              </div>
              
              {/* Award Icon (Floating) */}
              <div className="absolute top-6 right-6 z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0 delay-100">
                 <div className="w-10 h-10 bg-islamic-accent text-white rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30">
                   <Award className="w-5 h-5" />
                 </div>
              </div>

              {/* Play Button Center */}
              <div className="absolute inset-0 flex items-center justify-center z-30 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                 <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full p-5 border border-white/50 transform scale-75 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                   <Play className="w-8 h-8 text-white fill-current ml-1" />
                 </button>
              </div>

              {/* Content Area at Bottom */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-30 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex flex-col items-start relative">
                   {/* Name */}
                   <h3 className="font-serif text-3xl font-bold text-white mb-3 leading-tight drop-shadow-md group-hover:text-islamic-accent transition-colors duration-300">
                    {reciter.name}
                   </h3>
                   
                   {/* Divider */}
                   <div className="w-16 h-1 bg-islamic-accent rounded-full mb-4 transition-all duration-500 group-hover:w-24"></div>
                   
                   {/* Description */}
                   <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-2 group-hover:line-clamp-none transition-all duration-300 group-hover:text-white/90">
                     {reciter.description}
                   </p>

                   {/* Action Button */}
                   <button className="w-full py-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 text-white font-bold hover:bg-islamic-primary hover:border-islamic-primary transition-all duration-300 text-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-islamic-primary/30">
                     <Mic2 className="w-4 h-4" />
                     Lihat Profil Lengkap
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reciters;