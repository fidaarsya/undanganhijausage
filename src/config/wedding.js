// ===== SEMUA DATA UNDANGAN DIEDIT DI SINI =====
// Nama, rekening, alamat, dan link di bawah masih CONTOH. Ganti dengan data asli.
const I = (n) => `/images/${n}.webp`;
export const wedding = {
  groom: { nick: "Andika", full: "Andika Pratama, S.T.", parents: "Putra dari Bapak Hendra & Ibu Sari", photo: I("groom"), instagram: "andikapratama" }, // instagram: "username" tanpa @
  bride: { nick: "Putri", full: "Putri Anindya, S.Pd.", parents: "Putri dari Bapak Budi & Ibu Ratna", photo: I("bride"), instagram: "putrianindya" },
  date: "2026-12-26T08:00:00+07:00",
  dateText: "26 . 12 . 2026",
  hashtag: "#AndikaPutri",
  quote: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
  quoteSrc: "QS. Ar-Rum: 21",
  // date: YYYY-MM-DD, start/end: HH:mm (zona Asia/Jakarta)
  events: [
    { id: "akad", title: "Akad Nikah", dayText: "Sabtu, 26 Desember 2026", date: "2026-12-26", start: "08:00", end: "10:00", timeText: "08.00 - 10.00 WIB", place: "Masjid Al-Ikhlas", address: "Jl. Melati No. 10, Jakarta", maps: "https://maps.google.com/?q=Masjid+Al-Ikhlas+Jakarta" },
    { id: "resepsi", title: "Resepsi", dayText: "Sabtu, 26 Desember 2026", date: "2026-12-26", start: "11:00", end: "14:00", timeText: "11.00 - 14.00 WIB", place: "Gedung Serbaguna Mawar", address: "Jl. Anggrek No. 5, Jakarta", maps: "https://maps.google.com/?q=Gedung+Serbaguna+Mawar+Jakarta" },
  ],
  story: [
    { date: "Agustus 2021", title: "Pertama Bertemu", text: "Kami dipertemukan lewat sebuah acara. Dari obrolan singkat, tumbuh rasa nyaman.", photo: I("p-beach") },
    { date: "Maret 2024", title: "Lamaran", text: "Dengan restu keluarga, kami memantapkan langkah menuju pernikahan.", photo: I("p-dinner") },
    { date: "Desember 2026", title: "Menikah", text: "Insya Allah kami melangkah ke jenjang pernikahan dan ingin Anda hadir bersama kami.", photo: I("p-park") },
  ],
  gallery: ["p-pillar", "p-roses", "p-beach", "p-hill", "p-dinner", "p-sea", "p-park"].map(I),
  closingPhoto: I("p-park"),
  live: { enabled: true, label: "Live Streaming", note: "Bagi keluarga dan sahabat yang berhalangan hadir, silakan menyaksikan acara kami secara virtual.", url: "" }, // url YouTube / Instagram
  gifts: [
    { bank: "BCA", number: "1234567890", name: "Andika Pratama" },
    { bank: "BRI", number: "0987654321", name: "Putri Anindya" },
  ],
  qris: "", // contoh: "/images/qris.png" (taruh file QRIS asli di public/images)
  shipping: { name: "Putri Anindya", address: "Jl. Anggrek No. 5, Jakarta", phone: "" },
  music: "/music/lagu.mp3",
  features: { live: true, rsvp: true, wishes: true, gift: true },
};
