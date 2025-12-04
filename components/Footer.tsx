import React from 'react';
import { Facebook, Instagram, Youtube, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-islamic-dark text-slate-300 py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="font-serif text-2xl text-white font-bold mb-4">Haflah Tilawah Akbar</h2>
            <p className="text-sm leading-relaxed mb-6 opacity-80">
              Membangun generasi Qur'ani melalui keindahan tilawah dan tadabbur makna suci Al-Qur'an.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <a href="#" className="hover:text-islamic-accent transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-islamic-accent transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-islamic-accent transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h3 className="text-white font-bold mb-4">Menu Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-islamic-accent transition-colors">Beranda</a></li>
              <li><a href="#reciters" className="hover:text-islamic-accent transition-colors">Qari Undangan</a></li>
              <li><a href="#schedule" className="hover:text-islamic-accent transition-colors">Susunan Acara</a></li>
              <li><a href="#registration" className="hover:text-islamic-accent transition-colors">Pendaftaran</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <h3 className="text-white font-bold mb-4">Hubungi Panitia</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-center md:justify-end gap-2">
                <span>0812-3456-7890</span>
                <Phone className="w-4 h-4 text-islamic-accent" />
              </li>
              <li className="flex items-center justify-center md:justify-end gap-2">
                <span>panitia@haflahtilawah.com</span>
                <Mail className="w-4 h-4 text-islamic-accent" />
              </li>
              <li className="opacity-60 text-xs mt-4">
                Masjid Raya Al-Iman, Jakarta Selatan
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs opacity-50">
          <p>&copy; {new Date().getFullYear()} Haflah Tilawah Akbar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;