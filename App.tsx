import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Reciters from './components/Reciters';
import Schedule from './components/Schedule';
import Registration from './components/Registration';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import { Menu, X, Home, Mic2, CalendarDays, Ticket } from 'lucide-react';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll to update active section state
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'reciters', 'schedule', 'registration'];
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // 1. Edge case: Jika user scroll sampai mentok bawah, aktifkan menu terakhir
      if (scrollY + windowHeight >= documentHeight - 50) {
        setActiveSection(sections[sections.length - 1]);
        return;
      }

      // 2. Normal case: Cek posisi elemen berdasarkan garis pandang (trigger point)
      const triggerPoint = scrollY + 120; // Adjusted trigger point

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (triggerPoint >= offsetTop && triggerPoint < offsetTop + offsetHeight) {
            setActiveSection(section);
            break; 
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  const getLinkClass = (section: string) => {
    const baseClass = "flex items-center gap-2 text-sm font-medium transition-all duration-300 relative px-3 py-2 rounded-lg group";
    const activeClass = "text-islamic-primary bg-islamic-primary/5 font-bold";
    const inactiveClass = "text-slate-600 hover:text-islamic-primary hover:bg-slate-50";
    
    return `${baseClass} ${activeSection === section ? activeClass : inactiveClass}`;
  };

  const getMobileLinkClass = (section: string) => {
     return `flex items-center gap-3 w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
       activeSection === section 
       ? "bg-islamic-primary/10 text-islamic-primary border-r-4 border-islamic-primary" 
       : "text-slate-600 hover:bg-slate-50 border-r-4 border-transparent"
     }`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-islamic-primary selection:text-white">
      {/* Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isMobileMenuOpen ? 'bg-white' : 'bg-white/95 backdrop-blur-md'} border-b border-slate-100 shadow-sm`}>
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')} 
            className="font-serif font-bold text-2xl text-islamic-dark flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-islamic-primary text-white rounded-lg flex items-center justify-center font-arabic pb-1 text-xl">ح</div>
            <span>Haflah<span className="text-islamic-accent">Tilawah</span></span>
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => scrollToSection('home')} className={getLinkClass('home')}>
              <Home className={`w-4 h-4 ${activeSection === 'home' ? 'fill-current' : ''}`} />
              Beranda
            </button>
            <button onClick={() => scrollToSection('reciters')} className={getLinkClass('reciters')}>
              <Mic2 className={`w-4 h-4 ${activeSection === 'reciters' ? 'fill-current' : ''}`} />
              Qari Undangan
            </button>
            <button onClick={() => scrollToSection('schedule')} className={getLinkClass('schedule')}>
              <CalendarDays className={`w-4 h-4 ${activeSection === 'schedule' ? 'fill-current' : ''}`} />
              Jadwal Acara
            </button>
          </div>
          
          {/* CTA Button Desktop */}
          <div className="hidden md:block">
            <button 
              onClick={() => scrollToSection('registration')} 
              className={`bg-islamic-primary hover:bg-islamic-dark text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-emerald-900/10 hover:shadow-emerald-900/20 transform hover:-translate-y-0.5 flex items-center gap-2 ${activeSection === 'registration' ? 'ring-2 ring-offset-2 ring-islamic-primary' : ''}`}
            >
              <Ticket className="w-4 h-4" />
              Daftar Hadir
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="p-2 text-islamic-dark hover:bg-slate-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-islamic-primary/50"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`md:hidden absolute top-20 left-0 right-0 bg-white border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out origin-top ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 h-0 overflow-hidden'}`}>
           <div className="p-4 flex flex-col gap-2 max-h-[calc(100vh-80px)] overflow-y-auto">
              <button onClick={() => scrollToSection('home')} className={getMobileLinkClass('home')}>
                <Home className="w-5 h-5" /> Beranda
              </button>
              <button onClick={() => scrollToSection('reciters')} className={getMobileLinkClass('reciters')}>
                <Mic2 className="w-5 h-5" /> Qari Undangan
              </button>
              <button onClick={() => scrollToSection('schedule')} className={getMobileLinkClass('schedule')}>
                <CalendarDays className="w-5 h-5" /> Jadwal Acara
              </button>
              <div className="h-px bg-slate-100 my-2"></div>
              <button 
                onClick={() => scrollToSection('registration')} 
                className="flex items-center justify-center gap-2 bg-islamic-primary text-white w-full py-3 rounded-xl font-bold shadow-md active:scale-95 transition-transform"
              >
                <Ticket className="w-5 h-5" />
                Daftar Hadir Sekarang
              </button>
           </div>
        </div>
      </nav>

      <main>
        <section id="home">
          <Hero />
        </section>
        <Reciters />
        <Schedule />
        <Registration />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;