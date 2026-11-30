/**
 * Data contoh untuk demo "Tema Perjalanan" (#/perjalanan).
 * Semua nama, tanggal, alamat, rekening dan cerita di file ini FIKTIF.
 * Foto: placeholder Unsplash. Musik: loop yang dibuat khusus untuk lab (public/lab-audio).
 */
const u = (id, w = 600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const WEDDING = {
  names: 'Alya & Raka',
  hashtag: '#AlyaRakaJourney',
  dateISO: '2027-09-18T08:00:00+07:00',
  dateLong: 'Sabtu, 18 September 2027',
  dateDots: '18 . 09 . 2027',
  year: 2027,
  monthIndex: 8, // September
  day: 18,
  monthName: 'September',
  place: 'Kota Batu · Malang',
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Alya+%26+Raka+(contoh)&dates=20270918T010000Z/20270918T080000Z&details=Undangan+contoh+dari+Invitation+Lab.&location=Kota+Batu,+Jawa+Timur',
  music: '/lab-audio/demo-loop.wav',
  musicTitle: 'Music Box Loop',
  musicArtist: 'Dibuat untuk lab',
};

export const COUPLE = [
  {
    key: 'bride',
    role: 'Mempelai Wanita',
    nick: 'Alya',
    full: 'Alya Putri Maharani',
    parents: 'Putri dari Bapak Hendra & Ibu Ratna',
    ig: 'alya.contoh',
    photo: u('1534528741775-53994a69daeb'),
  },
  {
    key: 'groom',
    role: 'Mempelai Pria',
    nick: 'Raka',
    full: 'Raka Aditya Pratama',
    parents: 'Putra dari Bapak Budi & Ibu Lestari',
    ig: 'raka.contoh',
    photo: u('1506794778202-cad84cf45f1d'),
  },
];

// Teks Arab diketik manual → verifikasi ke mushaf sebelum dipakai di undangan sungguhan.
export const VERSE = {
  arabic:
    'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ',
  translation:
    '“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.”',
  ref: 'QS. Ar-Rum : 21',
};

// Tiga "pemberhentian" di rute love story (cerita contoh)
export const STORY = [
  {
    no: '01',
    title: 'Pertemuan Pertama',
    place: 'Malang',
    text: 'Kami bertemu di sebuah klub fotografi kampus. Satu kamera pinjaman yang lupa dikembalikan ternyata jadi alasan untuk bertemu lagi minggu depannya.',
  },
  {
    no: '02',
    title: 'Menyatukan Langkah',
    place: 'Komitmen Bersama',
    text: 'Setelah beberapa tahun berjalan berdampingan, kami belajar bahwa rencana terbaik adalah yang disusun berdua, termasuk rencana liburan yang selalu berubah di hari terakhir.',
  },
  {
    no: '03',
    title: 'Menuju Janji Suci',
    place: '18 September 2027',
    text: 'Dengan penuh syukur kami bersiap mengikat janji, dan berharap doa baik dari keluarga dan sahabat menyertai setiap langkah kami berikutnya.',
  },
];

export const EVENTS = [
  {
    id: 'akad',
    title: 'Akad Nikah',
    date: 'Sabtu, 18 September 2027',
    time: 'Pukul 08.00 - 10.00 WIB',
    venue: 'Kediaman Mempelai Wanita',
    address: 'Jl. Contoh Asri No. 12, Kota Batu, Jawa Timur',
    maps: 'https://maps.google.com/?q=Kota+Batu',
  },
  {
    id: 'resepsi',
    title: 'Resepsi',
    date: 'Sabtu, 18 September 2027',
    time: 'Pukul 13.00 - 15.00 WIB',
    venue: 'Pendopo Taman Asri',
    address: 'Jl. Contoh Raya No. 1, Kota Batu, Jawa Timur',
    maps: 'https://maps.google.com/?q=Kota+Batu',
  },
];

export const GIFT = {
  accounts: [
    { id: 'bride', bank: 'Bank Contoh', code: 'BNK', number: '0000 1111 2222', holder: 'Alya Putri Maharani' },
    { id: 'groom', bank: 'Bank Sampel', code: 'SMP', number: '1234 5678 90', holder: 'Raka Aditya Pratama' },
  ],
  address: {
    recipient: 'Alya & Raka',
    phone: '0812-0000-0000',
    full: 'Jl. Contoh Asri No. 12, Kota Batu, Jawa Timur',
  },
};

export const SAMPLE_WISHES = [
  { name: 'Dimas', attendance: 'Hadir', message: 'Selamat menempuh hidup baru Alya & Raka! Semoga langgeng sampai kakek nenek.', time: '1 hari yang lalu' },
  { name: 'Nadia', attendance: 'Hadir', message: 'Selamat atas pernikahannya. Semoga senantiasa menjadi keluarga yang sakinah, mawaddah, warahmah.', time: '2 hari yang lalu' },
];
