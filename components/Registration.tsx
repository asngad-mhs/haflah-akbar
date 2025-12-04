import React, { useState } from 'react';
import { CheckCircle, Users, Sparkles } from 'lucide-react';

const Registration: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <section id="registration" className="py-24 bg-islamic-dark text-white text-center flex items-center justify-center min-h-[60vh]">
        <div className="container mx-auto px-4 max-w-2xl relative">
            <div className="absolute inset-0 bg-islamic-accent/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            <div className="relative glass-card p-12 rounded-[2.5rem] border border-white/10 animate-fade-in-up">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-500/30 animate-float">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="font-serif text-4xl font-bold mb-4">Barakallahu Fiikum!</h2>
            <p className="text-xl text-slate-200 mb-8 leading-relaxed font-light">
              Alhamdulillah, pendaftaran Anda telah kami terima. <br/>
              E-Ticket resmi sedang dikirimkan melalui WhatsApp.
            </p>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-8 flex flex-col items-center gap-2">
              <span className="text-sm text-slate-400 uppercase tracking-widest">Kode Booking</span>
              <span className="font-mono text-3xl text-islamic-accent font-bold tracking-wider">HTA-{Math.floor(Math.random() * 10000)}</span>
            </div>
            <button onClick={() => setSubmitted(false)} className="text-white hover:text-islamic-accent font-medium transition-colors border-b border-transparent hover:border-islamic-accent pb-1">
              &larr; Daftarkan peserta lain
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="registration" className="py-24 bg-islamic-dark relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-islamic-primary/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-islamic-accent/10 rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-20">
          {/* Text Side */}
          <div className="lg:w-1/2 text-white flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 self-start py-1 px-4 rounded-full bg-red-500/20 text-red-300 border border-red-500/30 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Kuota Tersisa Sedikit
            </div>
            
            <h2 className="font-serif text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Amankan <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Kursi VIP Anda</span>
            </h2>
            
            <p className="text-slate-300 text-lg mb-10 leading-relaxed font-light">
              Jadilah bagian dari 2.000 jamaah yang akan menjadi saksi sejarah lantunan ayat suci dari Qari terbaik dunia. Pengalaman spiritual yang tak terlupakan menanti Anda.
            </p>
            
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors duration-300">
              <h4 className="font-bold text-xl mb-6 flex items-center gap-3">
                <Sparkles className="text-islamic-accent w-6 h-6" /> Fasilitas Eksklusif
              </h4>
              <ul className="space-y-5">
                {[
                  "Tempat Duduk Front Row (Karpet Tebal)",
                  "Goodie Bag & Mushaf Al-Qur'an Edisi Khusus",
                  "Snack Box Premium & Air Zam-zam",
                  "Akses Jalur Khusus (Fast Track)"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span className="text-slate-200 text-base group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-islamic-dark bg-slate-700 flex items-center justify-center text-xs overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">1,400+ Jamaah</p>
                <p className="text-slate-400">Telah mendaftar hari ini</p>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden border border-white/50">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-islamic-primary/10 rounded-bl-[100px] -mr-10 -mt-10"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-islamic-dark font-serif">Formulir Reservasi</h3>
                  <div className="bg-islamic-light text-islamic-primary px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide">
                    Gratis / Free
                  </div>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2 group-focus-within:text-islamic-primary transition-colors">Nama Lengkap</label>
                    <input required type="text" id="name" className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-islamic-primary/50 focus:border-islamic-primary outline-none transition-all placeholder:text-slate-400" placeholder="Sesuai kartu identitas" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="group">
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2 group-focus-within:text-islamic-primary transition-colors">Email</label>
                      <input required type="email" id="email" className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-islamic-primary/50 focus:border-islamic-primary outline-none transition-all placeholder:text-slate-400" placeholder="nama@email.com" />
                    </div>
                    <div className="group">
                      <label htmlFor="whatsapp" className="block text-sm font-semibold text-slate-700 mb-2 group-focus-within:text-islamic-primary transition-colors">WhatsApp</label>
                      <input required type="tel" id="whatsapp" className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-islamic-primary/50 focus:border-islamic-primary outline-none transition-all placeholder:text-slate-400" placeholder="0812..." />
                    </div>
                  </div>

                  <div className="group">
                    <label htmlFor="attendees" className="block text-sm font-semibold text-slate-700 mb-2 group-focus-within:text-islamic-primary transition-colors">Kategori Kehadiran</label>
                    <div className="relative">
                      <select id="attendees" className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-islamic-primary/50 focus:border-islamic-primary outline-none transition-all cursor-pointer appearance-none">
                        <option value="pria">Ikhwan (Pria) - Area Utama</option>
                        <option value="wanita">Akhwat (Wanita) - Balkon Lt. 2</option>
                        <option value="keluarga">Keluarga (2-4 Orang)</option>
                      </select>
                      <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                        <Users className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-islamic-primary to-emerald-800 hover:from-emerald-800 hover:to-islamic-dark text-white font-bold py-5 rounded-xl transition-all shadow-lg hover:shadow-xl hover:shadow-emerald-900/30 transform hover:-translate-y-1 active:translate-y-0 mt-4 disabled:opacity-70 disabled:cursor-not-allowed relative overflow-hidden"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                         <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                         Memproses...
                      </span>
                    ) : (
                      "Dapatkan Tiket Masuk"
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500 mt-6 leading-relaxed">
                    Dengan mendaftar, Anda menyetujui tata tertib acara. <br/>
                    Data Anda aman dan tidak akan dibagikan ke pihak ketiga.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;