import { Reciter, ScheduleItem } from './types';

export const RECITERS: Reciter[] = [
  {
    id: 1,
    name: "Syekh Ahmad Al-Misry",
    origin: "Mesir",
    image: "https://awsimages.detik.net.id/tv/2014/06/1403594858.91.jpg?w=568&q=80", 
    description: "Imam Besar dengan sanad Qira'at Sab'ah. Dikenal dengan suara bariton yang khas, nafas panjang, dan penguasaan Maqam Nahawand yang menyentuh hati."
  },
  {
    id: 2,
    name: "KH. Muammar ZA",
    origin: "Indonesia",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2azZYmhpbPiR_6DdVjR8navpvq8DMm0xfLd4-jAxKS5MHWqmjFRpd34eE34QohF8aQL0&usqp=CAU", 
    description: "Maestro Tilawah Legendaris Nusantara. Pelopor teknik 'duet tilawah' yang telah menginspirasi jutaan Qari di Asia Tenggara selama puluhan tahun."
  },
  {
    id: 3,
    name: "Syekh Mahmoud Shahat",
    origin: "Mesir",
    image: "https://i.pinimg.com/236x/1f/87/75/1f877586d15b3dae210a7333a15beb85.jpg", 
    description: "Sultan Qari Abad 21. Memiliki power suara yang luar biasa dengan cengkok khas modern yang mampu menggetarkan setiap sudut masjid."
  }
];

export const SCHEDULE: ScheduleItem[] = [
  {
    time: "18:00 - 19:30",
    activity: "Registrasi & Gema Shalawat",
    description: "Check-in peserta diiringi penampilan Hadroh Al-Banjari menyambut kehadiran jamaah.",
    icon: 'prayer'
  },
  {
    time: "19:30 - 20:00",
    activity: "Opening Ceremony & Kirab Qari",
    description: "Pembacaan Surat Al-Fatihah massal dan sambutan hangat dari Ketua Penyelenggara.",
    icon: 'speech'
  },
  {
    time: "20:00 - 21:00",
    activity: "Sesi 1: Tunas Tilawah Nusantara",
    description: "Penampilan memukau Juara 1 MTQ Nasional 2024 Kategori Tilawah Dewasa & Remaja.",
    icon: 'mic'
  },
  {
    time: "21:00 - 21:45",
    activity: "Tausiyah: Al-Qur'an Cahaya Zaman",
    description: "Kajian singkat namun padat tentang keutamaan mendengar Al-Qur'an oleh Ust. Adi Hidayat (TBC).",
    icon: 'speech'
  },
  {
    time: "21:45 - 23:00",
    activity: "Grand Haflah: Syekh Mahmoud Shahat",
    description: "Puncak acara: Lantunan Surat Ar-Rahman & Al-Waqiah dengan variasi 7 irama lagu.",
    icon: 'mic'
  },
  {
    time: "23:00 - Selesai",
    activity: "Muhasabah & Doa Penutup",
    description: "Munajat mengetuk pintu langit untuk keberkahan negeri, dipimpin oleh para Masyaikh.",
    icon: 'food'
  }
];

export const EVENT_DETAILS = {
  date: "Sabtu, 14 Desember 2024",
  time: "18:00 WIB - Selesai",
  location: "Masjid Agung Istiqlal, Jakarta Pusat",
  mapUrl: "https://maps.google.com"
};