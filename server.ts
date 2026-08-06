import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API route for Gemini AI Assistant ("Tanya SMP Pancasila AI")
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(200).json({
        reply: "Halo! Terima kasih telah menghubungi SMP Pancasila. Saat ini Kunci API Gemini belum dikonfigurasi, namun Anda dapat menanyakan seputar PPDB 2026/2027, Jalur Pendaftaran, Fasilitas, Ekstrakulikuler, dan Kontak Sekolah melalui menu yang tersedia di website.",
        fallback: true
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const systemInstruction = `Anda adalah Asisten Virtual Cerdas Official SMP Pancasila ("Si Pancasila").
Anda bersikap ramah, sopan, profesional, dan sangat membantu calon siswa, orang tua, dan masyarakat.
Informasi Sekolah:
- Nama: SMP Pancasila
- Slogan: Berkarakter, Unggul dalam Prestasi, dan Berwawasan Global.
- Akreditasi: A (Unggul)
- Profil Pelajar Pancasila: Beriman & Bertakwa, Berkebinekaan Global, Gotong Royong, Mandiri, Bernalar Kritis, Kreatif.
- PPDB 2026/2027: Telah dibuka Gelombang 1 (1 Nov - 28 Feb). Jalur: Zonasi, Prestasi, Afirmasi, Perpindahan Tugas Orang Tua (PTO).
- Fasilitas: Laboratorium Sains & Komputer AI, Perpustakaan Digital, Lapangan Olahraga Serbaguna, Auditorium, Studio Seni & Musik, Kantin Sehat, Masjid & Ruang Doa, Taman Edukasi Green School.
- Ekstrakulikuler: Pramuka (Wajib), PMR, Robotik & Coding, Basket, Futsal, Tari Tradisional, English Club, Paskibra, Ansambel Musik.
- Alamat: Jl. Pancasila No. 45, Kompleks Pendidikan, Jakarta Selatan.
- Kontak: (021) 7890-1234 / WhatsApp 0812-3456-7890. Email: info@smppancasila.sch.id
Jawab pertanyaan dalam Bahasa Indonesia yang ramah, ringkas, dan jelas.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message || "Halo",
      config: {
        systemInstruction
      }
    });

    const responseText = response.text || "Maaf, saya belum dapat memberikan tanggapan saat ini.";

    return res.status(200).json({ reply: responseText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(200).json({
      reply: "Maaf, terjadi masalah koneksi pada layanan AI saat ini. Anda dapat menghubungi Layanan Informasi SMP Pancasila via WhatsApp di 0812-3456-7890.",
      error: error.message
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server SMP Pancasila running on http://localhost:${PORT}`);
  });
}

startServer();
