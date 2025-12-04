import React from 'react';
import { SCHEDULE } from '../constants';
import { Mic, Coffee, Sun, MessageCircle, Clock, Star } from 'lucide-react';
import { ScheduleItem } from '../types';

const getIcon = (type: ScheduleItem['icon']) => {
  switch (type) {
    case 'mic': return <Mic className="w-5 h-5" />;
    case 'food': return <Coffee className="w-5 h-5" />;
    case 'prayer': return <Sun className="w-5 h-5" />;
    case 'speech': return <MessageCircle className="w-5 h-5" />;
    default: return <Clock className="w-5 h-5" />;
  }
};

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-islamic-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-islamic-accent/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Header Left */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <div className="flex items-center gap-2 mb-4">
               <div className="h-1 w-10 bg-islamic-accent rounded-full"></div>
               <span className="text-islamic-primary text-sm font-bold uppercase tracking-widest">
                Rundown Acara
               </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-islamic-dark font-bold mb-6 leading-tight">
              Susunan <br/><span className="text-islamic-primary">Majelis Ilmu</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              Rangkaian acara disusun khidmat untuk menghadirkan ketenangan jiwa. Dari gema shalawat hingga puncak tilawah.
            </p>
            
            <div className="p-8 bg-gradient-to-br from-islamic-dark to-emerald-900 rounded-3xl text-white relative overflow-hidden shadow-2xl group hover:transform hover:scale-[1.02] transition-all duration-500">
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
              
              {/* Decorative Circle */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-all"></div>
              
              <p className="font-arabic text-4xl text-center mb-6 leading-loose relative z-10 drop-shadow-md">
                وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
              </p>
              <div className="flex items-center gap-4 mb-6 opacity-50">
                <div className="h-px bg-white flex-1"></div>
                <Star className="w-4 h-4 text-islamic-accent fill-current" />
                <div className="h-px bg-white flex-1"></div>
              </div>
              <p className="text-center italic text-slate-200 text-sm relative z-10 font-light">
                "Dan bacalah Al-Qur'an itu dengan perlahan-lahan (tartil)." <br/> (QS. Al-Muzzammil: 4)
              </p>
            </div>
          </div>

          {/* Timeline Right */}
          <div className="lg:w-2/3">
            <div className="relative ml-4 md:ml-6 space-y-8 py-4">
              {/* Golden Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-amber-300 to-transparent opacity-50"></div>

              {SCHEDULE.map((item, index) => (
                <div key={index} className="relative pl-10 md:pl-14 group">
                  {/* Timeline Dot with Glow */}
                  <div className={`absolute -left-[6px] top-6 w-3.5 h-3.5 rounded-full border-2 border-white shadow-md z-10 transition-all duration-500 ${
                    item.icon === 'mic' 
                      ? 'bg-islamic-accent scale-125 shadow-[0_0_15px_rgba(245,158,11,0.5)]' 
                      : 'bg-islamic-primary group-hover:bg-islamic-accent'
                  }`}></div>
                  
                  {/* Content Card */}
                  <div className={`relative rounded-2xl p-6 md:p-8 transition-all duration-500 border group-hover:-translate-y-1 ${
                    item.icon === 'mic' 
                    ? 'bg-gradient-to-r from-islamic-primary to-emerald-800 text-white shadow-xl shadow-emerald-900/20 border-transparent' 
                    : 'bg-white hover:bg-white border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50'
                  }`}>
                     {/* Connector Line (Horizontal) */}
                     <div className={`absolute top-8 -left-10 md:-left-14 w-8 md:w-12 h-px ${item.icon === 'mic' ? 'bg-islamic-accent' : 'bg-slate-200 group-hover:bg-islamic-accent/50'} transition-colors`}></div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm backdrop-blur-sm ${
                        item.icon === 'mic' 
                        ? 'bg-white/20 text-white border border-white/20' 
                        : 'bg-slate-100 text-islamic-primary border border-slate-200'
                      }`}>
                        {getIcon(item.icon)}
                        <span>{item.time}</span>
                      </div>
                      
                      {item.icon === 'mic' && (
                         <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-500/30">
                           <Star className="w-3 h-3 fill-current" /> Highlight
                         </span>
                      )}
                    </div>

                    <h4 className={`font-serif text-2xl font-bold mb-3 ${
                      item.icon === 'mic' ? 'text-white' : 'text-islamic-dark'
                    }`}>
                      {item.activity}
                    </h4>
                    
                    <p className={`text-sm md:text-base leading-relaxed ${
                      item.icon === 'mic' ? 'text-emerald-100' : 'text-slate-500'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;