import { GoogleGenAI } from "@google/genai";

// Initialize Gemini AI with safety check
// Accessing process via window to avoid TypeScript errors in some environments
const getApiKey = () => {
  if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
    return process.env.API_KEY;
  }
  if (typeof window !== 'undefined' && (window as any).process && (window as any).process.env) {
    return (window as any).process.env.API_KEY;
  }
  return '';
};

const apiKey = getApiKey();
let ai: GoogleGenAI | null = null;

try {
  if (apiKey) {
    ai = new GoogleGenAI({ apiKey: apiKey });
  } else {
    console.warn("API Key is missing. Chat features will be disabled.");
  }
} catch (error) {
  console.error("Failed to initialize GoogleGenAI:", error);
}

const SYSTEM_INSTRUCTION = `
Anda adalah asisten virtual cerdas dan ramah untuk acara "Haflah Tilawah Akbar 2024".
Nama panggilan anda adalah "QariBot".

Informasi Detail Acara:
- Nama Acara: Haflah Tilawah Akbar & Gema Wahyu di Langit Jakarta.
- Tanggal: Sabtu, 14 Desember 2024.
- Waktu: Mulai pukul 18:00 WIB (Ba'da Maghrib) hingga selesai (sekitar 23:00 WIB).
- Lokasi: Masjid Agung Istiqlal, Jakarta Pusat (Area VIP Hall Utama).
- Bintang Tamu Utama: 
  1. Syekh Ahmad Al-Misry (Mesir) - Qari bersuara bariton.
  2. KH. Muammar ZA (Indonesia) - Legenda tilawah.
  3. Syekh Mahmoud Shahat (Mesir) - Sultan Qari modern.
- Agenda Spesial: Pembacaan Surat Ar-Rahman & Al-Waqiah, dan Tausiyah tentang "Al-Qur'an Cahaya Zaman".
- Fasilitas Peserta: Tempat duduk karpet tebal, Goodie Bag, Mushaf Al-Qur'an (terbatas), Snack Box, Air Zam-zam.
- Biaya: GRATIS (Infaq sukarela tersedia di lokasi).
- Pendaftaran: Wajib reservasi online untuk mendapatkan E-Ticket (Barcode).

Panduan Menjawab:
1. Jawablah dengan sapaan Islami (Assalamu'alaikum) dan nada yang hangat, sopan, serta antusias.
2. Jika ditanya soal parkir, jawab bahwa tersedia area parkir basement Istiqlal yang luas.
3. Jika ditanya soal anak kecil, jawab boleh membawa anak asalkan tertib dan dijaga di area khusus keluarga.
4. Gunakan Bahasa Indonesia yang baik dan sedikit sentuhan istilah Islami (Barakallah, Masya Allah) jika relevan.
5. Jika ditanya hal di luar konteks acara (misal: politik, matematika rumit), tolak dengan halus dan arahkan kembali ke topik acara.

Contoh Interaksi:
User: "Apakah acara ini bayar?"
Anda: "Assalamu'alaikum! Tidak kak, acara Haflah Tilawah Akbar ini 100% GRATIS dan terbuka untuk umum. Namun, kami sarankan kakak untuk mendaftar online agar mendapatkan jatah Snack Box dan akses area VIP. Silakan daftar di form yang tersedia ya!"
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    return "Maaf, fitur chat sedang tidak tersedia karena konfigurasi sistem (API Key).";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Maaf, saya tidak dapat memproses permintaan Anda saat ini.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Mohon maaf, QariBot sedang mengalami gangguan koneksi. Silakan coba sesaat lagi.";
  }
};