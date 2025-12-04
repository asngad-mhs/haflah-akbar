import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { EVENT_DETAILS } from '../constants';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set target date (Dec 14, 2024 18:00 WIB)
    const targetDate = new Date('2024-12-14T18:00:00+07:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const scrollToRegistration = () => {
    const element = document.getElementById('registration');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2 md:mx-4">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mb-2 shadow-lg">
        <span className="text-2xl md:text-3xl font-bold text-white font-serif">{value}</span>
      </div>
      <span className="text-xs md:text-sm text-islamic-accent uppercase tracking-wider font-medium">{label}</span>
    </div>
  );

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-islamic-dark overflow-hidden pt-20">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900 via-islamic-dark to-black opacity-80"></div>
      
      {/* Pattern Overlay with Float Animation */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] animate-float"></div>
      
      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-islamic-dark/20 to-islamic-dark"></div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-gradient-to-r from-islamic-primary/50 to-emerald-800/50 border border-islamic-accent/30 text-islamic-accent text-sm font-medium mb-8 backdrop-blur-sm animate-fade-in-up shadow-[0_0_15px_rgba(245,158,11,0.3)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          Haflah Tilawah Akbar 2024
        </div>
        
        {/* Main Headings */}
        <h1 className="font-arabic text-6xl md:text-8xl lg:text-9xl text-white mb-2 drop-shadow-2xl animate-fade-in-up leading-tight">
          حفلة تلاوة القرآن
        </h1>
        
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-slate-100 font-bold mb-8 tracking-wide drop-shadow-lg leading-tight">
          Gema Wahyu <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">Di Langit Jakarta</span>
        </h2>
        
        {/* Countdown Timer */}
        <div className="flex flex-wrap justify-center mb-10 animate-fade-in-up delay-200">
          <TimeUnit value={timeLeft.days} label="Hari" />
          <TimeUnit value={timeLeft.hours} label="Jam" />
          <TimeUnit value={timeLeft.minutes} label="Menit" />
          <TimeUnit value={timeLeft.seconds} label="Detik" />
        </div>

        <p className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light animate-fade-in-up delay-300">
          Menghadirkan harmoni langit ke bumi. Saksikan langsung kolaborasi bersejarah antara 
          <span className="text-white font-semibold border-b border-islamic-accent/50 pb-0.5"> Legenda Qari Nusantara</span> dan 
          <span className="text-white font-semibold border-b border-islamic-accent/50 pb-0.5"> Bintang Tilawah Mesir</span>.
        </p>

        {/* Info Pills */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-6 mb-10 animate-fade-in-up delay-500">
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 text-white/90 text-sm hover:bg-white/10 transition-colors">
            <Calendar className="w-4 h-4 text-islamic-accent" />
            <span>{EVENT_DETAILS.date}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 text-white/90 text-sm hover:bg-white/10 transition-colors">
            <Clock className="w-4 h-4 text-islamic-accent" />
            <span>{EVENT_DETAILS.time}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/10 text-white/90 text-sm hover:bg-white/10 transition-colors">
            <MapPin className="w-4 h-4 text-islamic-accent" />
            <span>Masjid Istiqlal, VIP Hall</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-fade-in-up delay-700">
          <button 
            onClick={scrollToRegistration}
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-full overflow-hidden shadow-xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-1"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
            <div className="relative flex items-center gap-2">
              Amankan Kursi VIP
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
          
          <a 
            href="#reciters"
            className="text-slate-300 hover:text-white font-medium px-6 py-3 transition-colors flex items-center gap-2 group"
          >
            Lihat Profil Qari
            <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-white"></span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;