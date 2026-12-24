import type { T } from '../lib/i18n'

export const person = {
  first: 'Fahrul',
  last: 'Irsyad',
  full: 'Fahrul Irsyad Fianto',
  role: 'Frontend Developer',
  city: 'Banyuwangi, Indonesia',
  coords: '8.22° S, 114.37° E',
  tz: 'Asia/Jakarta',
  email: 'fahrulirsyad16@gmail.com',
  github: 'https://github.com/FahrulIrsyadF',
  linkedin: 'https://www.linkedin.com/in/fahrulirsyad',
}

export type SectionRef = { id: string; label: T }

export const sections: SectionRef[] = [
  { id: 'top', label: { en: 'Index', id: 'Awal' } },
  { id: 'about', label: { en: 'About', id: 'Tentang' } },
  { id: 'work', label: { en: 'Work', id: 'Karya' } },
  { id: 'lab', label: 'Lab' },
  { id: 'path', label: { en: 'Path', id: 'Jejak' } },
  { id: 'archive', label: { en: 'Archive', id: 'Arsip' } },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'court', label: { en: 'Off court', id: 'Lapangan' } },
  { id: 'contact', label: { en: 'Contact', id: 'Kontak' } },
]

export type CaseStudy = {
  id: string
  index: string
  client: T
  title: T
  period: T
  role: T
  stack: T[]
  problem: T
  points: { k: T; v: T }[]
  link?: { href: string; label: string }
}

export const cases: CaseStudy[] = [
  {
    id: 'simrs',
    index: '01',
    client: 'Rumah Sakit Rizani',
    title: { en: 'Hospital & clinic information system', id: 'Sistem informasi rumah sakit & klinik' },
    period: { en: 'Apr 2025 – now', id: 'Apr 2025 – sekarang' },
    role: 'Programmer / Web Developer',
    stack: ['SIMRS', 'SIM Klinik', 'EMR', { en: 'BPJS claims', id: 'Klaim BPJS' }],
    problem: {
      en: 'A cashier at a busy clinic should not be able to charge a patient twice, and nobody should be able to read a patient ID over someone’s shoulder.',
      id: 'Di klinik yang sedang ramai, kasir tidak boleh sampai menagih pasien dua kali, dan NIK pasien tidak boleh terbaca oleh orang yang mengintip dari belakang.',
    },
    points: [
      {
        k: { en: 'Flow', id: 'Alur' },
        v: {
          en: 'Four-step billing: action & pharmacy validation, tariff & insurance review, confirmation, printable receipt.',
          id: 'Proses billing dalam empat langkah: validasi tindakan dan farmasi, pengecekan tarif dan penjamin, konfirmasi, lalu struk yang siap dicetak.',
        },
      },
      {
        k: { en: 'Safety', id: 'Keamanan' },
        v: {
          en: 'Duplicate-submission guard, network-timeout recovery, validation messages written for staff, not developers.',
          id: 'Mencegah transaksi terkirim dua kali, menangani jaringan yang timeout, dan menampilkan pesan validasi yang mudah dipahami petugas, bukan bahasa developer.',
        },
      },
      {
        k: { en: 'Privacy', id: 'Privasi' },
        v: {
          en: 'Role-restricted views and masking for NIK, medical record numbers and diagnosis history.',
          id: 'Tampilan yang menyesuaikan peran pengguna, serta masking untuk NIK, nomor rekam medis, dan riwayat diagnosis.',
        },
      },
    ],
  },
  {
    id: 'rizani-web',
    index: '02',
    client: 'Rumah Sakit Rizani',
    title: { en: 'The hospital’s public website', id: 'Website publik rumah sakit' },
    period: { en: '2025 – now', id: '2025 – sekarang' },
    role: 'Web Developer',
    stack: ['Next.js', { en: 'Doctor schedules', id: 'Jadwal dokter' }, { en: 'Online registration', id: 'Pendaftaran online' }],
    problem: {
      en: 'Most patients open it on a phone, often in a hurry, with one question: which doctor is in today, and can I register before I leave home?',
      id: 'Kebanyakan pasien membukanya lewat HP, sering sambil buru-buru, dan cuma ingin tahu satu hal: hari ini dokter siapa yang praktik, dan bisa daftar dulu sebelum berangkat?',
    },
    points: [
      {
        k: { en: 'Schedules', id: 'Jadwal' },
        v: {
          en: 'A doctor schedule finder filtered by polyclinic, day and doctor, straight from the home page.',
          id: 'Pencarian jadwal dokter berdasarkan poli, hari, dan nama dokter, langsung dari halaman utama.',
        },
      },
      {
        k: { en: 'Booking', id: 'Daftar' },
        v: {
          en: 'Four-step online registration: patient and payer, polyclinic, doctor, confirmation. Plus a reservation status check.',
          id: 'Pendaftaran online dalam empat langkah: data pasien dan penjamin, poli, dokter, lalu konfirmasi. Ditambah fitur untuk mengecek status reservasi.',
        },
      },
      {
        k: { en: 'Reach', id: 'Akses' },
        v: {
          en: 'Emergency and admission WhatsApp lines, maps, polyclinic pages and hospital articles.',
          id: 'Kontak WhatsApp IGD dan admisi, peta lokasi, halaman tiap poli, dan artikel dari rumah sakit.',
        },
      },
    ],
    link: { href: 'https://rumahsakitrizani.com/', label: 'rumahsakitrizani.com' },
  },
  {
    id: 'ticketing',
    index: '03',
    client: 'PT. Jaring Synergi Mandiri',
    title: { en: 'Omnichannel ticketing & access control', id: 'Ticketing omnichannel & kontrol akses' },
    period: 'Feb 2024 – Apr 2025',
    role: 'Front End Web Developer',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'REST API'],
    problem: {
      en: 'Calls, emails, chatbots, WhatsApp, Instagram and Facebook all land in one queue. Agents need it live; admins need to decide who can touch what.',
      id: 'Telepon, email, chatbot, WhatsApp, Instagram, dan Facebook semuanya masuk ke satu antrean. Agen butuh data yang selalu terbaru, sementara admin perlu mengatur siapa yang boleh mengakses apa.',
    },
    points: [
      {
        k: { en: 'Interface', id: 'Tampilan' },
        v: {
          en: 'No Figma file here: the screens were shaped from client requests, business analysts relaying what users needed, and QA feedback on every round.',
          id: 'Tanpa desain Figma: tampilannya saya susun dari permintaan klien, masukan tim business analyst yang berhubungan langsung dengan user, dan hasil tes tim QA di setiap putaran.',
        },
      },
      {
        k: { en: 'Live data', id: 'Data live' },
        v: {
          en: 'REST-backed ticket queues with status transitions: Open, Pending, Escalated, Resolved.',
          id: 'Antrean tiket yang terhubung ke REST API, lengkap dengan perpindahan status: Open, Pending, Escalated, Resolved.',
        },
      },
      {
        k: 'RBAC',
        v: {
          en: 'A user access module that lets administrators grant or lock features per user.',
          id: 'Modul manajemen akses, tempat admin membuka atau mengunci fitur untuk tiap pengguna.',
        },
      },
      {
        k: { en: 'Session', id: 'Sesi' },
        v: {
          en: 'Token and session lifecycle handling so restricted routes and controls stay out of reach.',
          id: 'Pengelolaan token dan sesi login, sehingga halaman dan tombol yang dibatasi tetap tidak bisa diakses.',
        },
      },
    ],
  },
  {
    id: 'isitaman',
    index: '04',
    client: 'Isitaman.com · PT. Java Indo Arjuna',
    title: { en: 'Plant e-commerce, catalog to receipt', id: 'E-commerce tanaman, dari katalog hingga struk' },
    period: { en: 'Dec 2022 – Sep 2023', id: 'Des 2022 – Sep 2023' },
    role: 'Front-end Web Developer',
    stack: ['React', { en: 'Cart state', id: 'State keranjang' }, 'Payment gateway'],
    problem: {
      en: 'A plant shop where stock, cart subtotal, shipping and the final payment payload have to agree with each other, every single time.',
      id: 'Toko tanaman online yang stok, subtotal keranjang, ongkir, dan total pembayarannya harus selalu cocok satu sama lain, tanpa kecuali.',
    },
    points: [
      {
        k: { en: 'Catalog', id: 'Katalog' },
        v: {
          en: 'Built from the UI/UX team’s Figma designs: responsive product pages, slideshows and detailed catalog views.',
          id: 'Dibangun dari desain Figma tim UI/UX: halaman produk yang responsif, slideshow gambar, dan katalog yang detail.',
        },
      },
      {
        k: 'Checkout',
        v: {
          en: 'Cart edits, order review, payment gateway integration and digital receipts.',
          id: 'Mengubah isi keranjang, meninjau pesanan, integrasi payment gateway, hingga struk digital.',
        },
      },
      {
        k: { en: 'Accounts', id: 'Akun' },
        v: {
          en: 'Profiles, transaction history and a verified-buyer review and rating system.',
          id: 'Halaman profil, riwayat transaksi, serta sistem ulasan dan rating dari pembeli yang sudah terverifikasi.',
        },
      },
    ],
  },
]

export type Role = {
  org: string
  place: string
  title: T
  start: number // fractional year
  end: number
  label: T
  note: T
}

export const roles: Role[] = [
  {
    org: 'Politeknik Negeri Jember',
    place: 'Jember',
    title: 'Web Developer',
    start: 2020 + 8 / 12,
    end: 2021 + 8 / 12,
    label: 'Sep 2020 – Sep 2021',
    note: {
      en: 'Access control for the WSLab LMS, plus an LVQ-based classification web app.',
      id: 'Membangun kontrol akses untuk LMS WSLab, serta aplikasi web klasifikasi dengan metode LVQ.',
    },
  },
  {
    org: 'Duxeos Software House',
    place: 'Surakarta',
    title: { en: 'Web Developer Intern', id: 'Web Developer (Magang)' },
    start: 2021 + 8 / 12,
    end: 2022 + 0 / 12,
    label: { en: 'Sep 2021 – Jan 2022', id: 'Sep 2021 – Jan 2022' },
    note: {
      en: 'WordPress e-commerce, corporate sites and a school e-voting system.',
      id: 'Mengerjakan e-commerce berbasis WordPress, beberapa website perusahaan, dan sistem e-voting untuk sekolah.',
    },
  },
  {
    org: 'PT. Java Indo Arjuna',
    place: 'Malang',
    title: 'Front-end Web Developer',
    start: 2022 + 11 / 12,
    end: 2023 + 8 / 12,
    label: { en: 'Dec 2022 – Sep 2023', id: 'Des 2022 – Sep 2023' },
    note: {
      en: 'Isitaman.com from Figma designs: catalog, cart, checkout, payments and reviews.',
      id: 'Isitaman.com dari desain Figma: katalog, keranjang, checkout, pembayaran, dan ulasan.',
    },
  },
  {
    org: 'PT. Jaring Synergi Mandiri',
    place: 'Jakarta',
    title: 'Front End Web Developer',
    start: 2024 + 1 / 12,
    end: 2025 + 3 / 12,
    label: 'Feb 2024 – Apr 2025',
    note: {
      en: 'Omnichannel ticketing UI shaped with the client, BA and QA, plus role-based access management.',
      id: 'Antarmuka ticketing omnichannel yang disusun bareng klien, BA, dan QA, plus manajemen hak akses berdasarkan peran.',
    },
  },
  {
    org: 'Rumah Sakit Rizani',
    place: 'Probolinggo',
    title: 'Programmer / Web Developer',
    start: 2025 + 3 / 12,
    end: 2026 + 11 / 12,
    label: { en: 'Apr 2025 – now', id: 'Apr 2025 – sekarang' },
    note: {
      en: 'SIMRS & SIM Klinik, and the hospital’s public website.',
      id: 'SIMRS & SIM Klinik, serta website publik rumah sakit.',
    },
  },
]

export const archive: { name: T; org: string; year: string; tags: T; note: T }[] = [
  {
    name: { en: 'Corporate profile websites', id: 'Website company profile' },
    org: 'Duxeos',
    year: '2021',
    tags: 'WordPress',
    note: {
      en: 'Several responsive company sites, each tailored to a client’s brand.',
      id: 'Beberapa website perusahaan yang responsif, masing-masing disesuaikan dengan identitas brand kliennya.',
    },
  },
  {
    name: { en: 'Muslim fashion store', id: 'Toko fashion muslim' },
    org: 'Duxeos',
    year: '2021',
    tags: 'WordPress · WooCommerce',
    note: {
      en: 'Catalog, order flow and customer-facing pages for a complete online shop.',
      id: 'Katalog produk, alur pemesanan, dan halaman untuk pelanggan, sehingga menjadi toko online yang utuh.',
    },
  },
  {
    name: { en: 'Student council e-voting', id: 'E-voting ketua OSIS' },
    org: 'Duxeos',
    year: '2022',
    tags: 'Web app',
    note: {
      en: 'Election system for a Surakarta high school, built around vote validation.',
      id: 'Sistem pemilihan ketua OSIS untuk sebuah SMA di Surakarta, dengan fokus utama pada validasi suara.',
    },
  },
  {
    name: { en: 'WSLab learning system', id: 'Sistem pembelajaran WSLab' },
    org: 'Politeknik Negeri Jember',
    year: '2021',
    tags: 'CodeIgniter · MySQL',
    note: {
      en: 'Full-stack admin access control and role permissions for a campus LMS.',
      id: 'Pengembangan full-stack untuk kontrol akses admin dan pengaturan hak akses tiap peran di LMS kampus.',
    },
  },
  {
    name: { en: 'Cervical cancer risk classifier', id: 'Klasifikasi risiko kanker serviks' },
    org: 'Politeknik Negeri Jember',
    year: '2021',
    tags: 'CodeIgniter 4 · LVQ',
    note: {
      en: 'Behavioural risk-factor classification using Learning Vector Quantization.',
      id: 'Mengklasifikasikan tingkat risiko berdasarkan faktor perilaku dengan metode Learning Vector Quantization.',
    },
  },
  {
    name: { en: 'Best Application, 3rd place', id: 'Aplikasi Terbaik, juara 3' },
    org: 'TIF Exhibition',
    year: '2022',
    tags: { en: 'Award', id: 'Penghargaan' },
    note: {
      en: 'Department of Information Technology, Politeknik Negeri Jember.',
      id: 'Jurusan Teknologi Informasi, Politeknik Negeri Jember.',
    },
  },
]

export const toolkit: { group: T; items: T[] }[] = [
  { group: { en: 'Daily', id: 'Harian' }, items: ['React', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS', 'HTML & CSS', 'Figma'] },
  {
    group: { en: 'Practice', id: 'Praktik' },
    items: [
      { en: 'Figma to code', id: 'Figma ke kode' },
      { en: 'Responsive layout', id: 'Layout responsif' },
      { en: 'Animation & micro-interactions', id: 'Animasi & micro-interaction' },
      { en: 'REST API integration', id: 'Integrasi REST API' },
      'State management',
      { en: 'Multi-step forms', id: 'Form multi-langkah' },
      { en: 'Error & edge cases', id: 'Error & edge case' },
    ],
  },
  {
    group: { en: 'Security', id: 'Keamanan' },
    items: ['Role-based access', { en: 'Session handling', id: 'Pengelolaan sesi' }, 'Data masking', { en: 'Input validation', id: 'Validasi input' }],
  },
  { group: { en: 'Also shipped with', id: 'Juga pernah dipakai' }, items: ['PHP', 'CodeIgniter 4', 'MySQL', 'WordPress', 'Bootstrap'] },
]

export type LabDemo = { id: string; no: string; title: T; tag: T; desc: T; tech: string }

/** Experiments from the invitation lab, served at /lab/. All names, dates and places in them are fictional. */
export const labDemos: LabDemo[] = [
  {
    id: 'perjalanan',
    no: '06',
    tag: { en: 'Full theme', id: 'Tema lengkap' },
    title: { en: 'Journey', id: 'Perjalanan' },
    desc: {
      en: 'A complete invitation as a trip: windows that open, stamps, a calendar with a heart, a love-story flight route the plane follows as you scroll, and a boarding pass for gifts.',
      id: 'Undangan lengkap dengan tema perjalanan: jendela yang terbuka, perangko, kalender bertanda hati, rute love story yang diikuti pesawat saat kamu scroll, dan boarding pass untuk amplop digital.',
    },
    tech: 'ScrollTrigger · SVG paths · DrawSVG',
  },
  {
    id: 'amplop',
    no: '01',
    tag: 'Cover',
    title: { en: 'Envelope & wax seal', id: 'Amplop & segel lilin' },
    desc: {
      en: 'Press and hold until the seal cracks, the halves bounce away, the flap opens in 3D and the letter becomes the page.',
      id: 'Tekan dan tahan segelnya sampai retak, pecahannya terpental, tutup amplop terbuka secara 3D, lalu surat di dalamnya berubah menjadi halaman undangan.',
    },
    tech: 'Physics2D · CSS 3D',
  },
  {
    id: 'mempelai',
    no: '02',
    tag: { en: 'Transition', id: 'Transisi' },
    title: { en: 'Red thread', id: 'Benang merah' },
    desc: {
      en: 'A thread draws itself down the page with your scroll, stitching every section and tying a knot between the couple.',
      id: 'Seutas benang tergambar mengikuti scroll, menjahit setiap section, lalu membentuk simpul di antara kedua mempelai.',
    },
    tech: 'Path measuring · dashoffset',
  },
  {
    id: 'foil',
    no: '04',
    tag: 'Save the date',
    title: { en: 'Gold foil & scratch', id: 'Foil emas & gosok' },
    desc: {
      en: 'A card whose shine follows the tilt of your phone. Scratch three coins to reveal the date.',
      id: 'Kartu dengan kilau emas yang mengikuti kemiringan HP. Gosok tiga koin untuk membuka tanggal acaranya.',
    },
    tech: 'Gyroscope · Canvas',
  },
  {
    id: 'polaroid',
    no: '05',
    tag: { en: 'Gallery', id: 'Galeri' },
    title: { en: 'Falling polaroids', id: 'Polaroid berjatuhan' },
    desc: {
      en: 'Photos drop with squash and bounce. Drag them, throw them, tap to flip for a handwritten note.',
      id: 'Foto-foto berjatuhan lalu memantul. Bisa diseret, dilempar, atau diketuk untuk dibalik dan membaca catatan tulisan tangan di belakangnya.',
    },
    tech: 'Draggable · Inertia',
  },
  {
    id: 'gulungan',
    no: '03',
    tag: { en: 'Verse', id: 'Ayat' },
    title: { en: 'Unrolling scroll', id: 'Gulungan ayat' },
    desc: {
      en: 'A paper scroll unrolls as you scroll, each line appearing like ink soaking in.',
      id: 'Gulungan kertas terbuka seiring scroll, dan setiap baris ayat muncul perlahan seperti tinta yang meresap.',
    },
    tech: 'Pinned scrub · SplitText',
  },
]

/** The /now page. Edit freely; entries with an empty `v` are hidden. */
export const now: { updated: T; place: string; items: { k: T; v: T }[] } = {
  updated: { en: '30 Nov 2026', id: '30 Nov 2026' },
  place: 'Banyuwangi',
  items: [
    {
      k: { en: 'Work', id: 'Kerja' },
      v: {
        en: 'Looking after SIMRS and SIM Klinik at Rumah Sakit Rizani: billing, pharmacy and BPJS claim flows. And the hospital’s public website.',
        id: 'Mengelola SIMRS dan SIM Klinik di Rumah Sakit Rizani, termasuk alur billing, farmasi, dan klaim BPJS. Selain itu juga mengurus website publik rumah sakitnya.',
      },
    },
    {
      k: { en: 'Building', id: 'Membangun' },
      v: {
        en: 'An animated wedding invitation engine, after hours. Six of its experiments live in the Lab.',
        id: 'Sistem undangan pernikahan beranimasi yang saya kerjakan di luar jam kerja. Enam eksperimennya bisa dilihat di Lab.',
      },
    },
    {
      k: { en: 'Learning', id: 'Belajar' },
      v: {
        en: 'Scroll-driven animation that still runs smoothly on a mid-range Android phone. GSAP, Lenis, and a lot of profiling.',
        id: 'Membuat animasi berbasis scroll yang tetap berjalan mulus di HP Android kelas menengah. Pakai GSAP, Lenis, dan banyak sesi profiling.',
      },
    },
    {
      k: { en: 'Playing', id: 'Main' },
      v: {
        en: 'Badminton, whenever the schedule allows. Which, honestly, is not that often.',
        id: 'Badminton, kalau sempat. Sayangnya, jarang sempat.',
      },
    },
    { k: { en: 'Reading', id: 'Membaca' }, v: '' },
    { k: { en: 'Watching', id: 'Menonton' }, v: '' },
    { k: { en: 'Listening', id: 'Mendengarkan' }, v: '' },
  ],
}

export type LabApp = {
  id: string
  title: string
  kicker: T
  desc: T
  /** `shot` is a file in /lab-shots/apps/, without the extension. */
  features: { shot: string; k: T; v: T }[]
  also: T
  tech: string
}

/** Apps built for my own use. They sit behind a login, so they are shown as screens filled with made-up data. */
export const labApps: LabApp[] = [
  {
    id: 'exspend',
    title: 'Exspend',
    kicker: { en: 'A finance tracker that looks ahead', id: 'Pencatat keuangan yang melihat ke depan' },
    desc: {
      en: 'Most trackers tell you where the money went. This one also answers how much is still safe to spend before the next payday.',
      id: 'Kebanyakan aplikasi keuangan hanya mencatat uang yang sudah keluar. Yang ini juga menjawab berapa yang masih aman dibelanjakan sampai gajian berikutnya.',
    },
    features: [
      {
        shot: 'exspend-safe',
        k: { en: 'Safe to spend', id: 'Aman dibelanjakan' },
        v: {
          en: 'Sets aside unpaid bills, debts and pending drafts, then divides what is left by the days until payday. Every deduction is listed.',
          id: 'Menyisihkan tagihan, utang, dan draft yang belum dicatat, lalu membagi sisanya dengan jumlah hari sampai gajian. Semua potongannya dirinci.',
        },
      },
      {
        shot: 'exspend-drafts',
        k: { en: 'Automatic drafts', id: 'Draft otomatis' },
        v: {
          en: 'Bank notification emails turn into drafts to approve. Transfers between your own wallets are recognised, so they do not count as spending.',
          id: 'Email notifikasi bank berubah jadi draft yang tinggal disetujui. Transfer antar-wallet sendiri dikenali, jadi tidak terhitung sebagai pengeluaran.',
        },
      },
      {
        shot: 'exspend-forecast',
        k: { en: '90-day forecast', id: 'Proyeksi 90 hari' },
        v: {
          en: 'Projects the balance from paydays, bills and spending habits, and points out the lowest day.',
          id: 'Memperkirakan saldo dari jadwal gajian, tagihan, dan kebiasaan belanja, lalu menunjukkan kapan saldo paling rendah.',
        },
      },
      {
        shot: 'exspend-insights',
        k: 'Insight',
        v: {
          en: 'Cash flow by week, month, quarter or year, compared with the same stretch of the previous period.',
          id: 'Arus kas per minggu, bulan, tiga bulan, atau tahun, dibandingkan dengan rentang yang sama di periode sebelumnya.',
        },
      },
      {
        shot: 'exspend-vehicle',
        k: { en: 'Vehicle care', id: 'Perawatan motor' },
        v: {
          en: 'Workshop payments double as a service log, so the next oil change and service get their own reminders.',
          id: 'Pembayaran bengkel sekaligus jadi riwayat servis, sehingga jadwal ganti oli dan servis berikutnya ikut diingatkan.',
        },
      },
    ],
    also: {
      en: 'Also: entry by plain sentence with AI, PDF statement import, budgets, recurring bills, debts, investments, notifications.',
      id: 'Ada juga: input kalimat biasa lewat AI, impor e-statement PDF, budget, tagihan rutin, utang piutang, investasi, dan notifikasi.',
    },
    tech: 'Next.js 16 · TypeScript · Tailwind v4 · Drizzle · Turso · PWA',
  },
  {
    id: 'sedapur',
    title: 'Sedapur',
    kicker: { en: 'A meal planner that does the shopping list', id: 'Meal planner yang menyusun daftar belanjanya' },
    desc: {
      en: 'Plan the week’s meals and the shopping list writes itself, minus what is already in the kitchen. It is local-first, so it keeps working without a signal.',
      id: 'Susun menu seminggu, lalu daftar belanjanya jadi sendiri, dikurangi bahan yang masih ada di dapur. Datanya tersimpan di HP dulu, jadi tetap jalan tanpa sinyal.',
    },
    features: [
      {
        shot: 'sedapur-menu',
        k: { en: 'Weekly menu', id: 'Menu mingguan' },
        v: {
          en: 'Lunch and dinner for the week, with servings per meal. Copy last week, reuse a template, or get a nudge when a dish repeats too often.',
          id: 'Menu siang dan malam selama seminggu, lengkap dengan porsinya. Bisa menyalin minggu lalu, memakai template, dan diingatkan kalau satu masakan terlalu sering muncul.',
        },
      },
      {
        shot: 'sedapur-shop',
        k: { en: 'Shopping mode', id: 'Mode belanja' },
        v: {
          en: 'Ingredients from every recipe are added up and grouped by aisle. Big rows to tick with one thumb, offline too, and shared live with the household.',
          id: 'Bahan dari semua resep dijumlahkan dan dikelompokkan per kategori. Barisnya besar, mudah dicentang dengan satu jempol, bisa offline, dan tersinkron dengan anggota rumah.',
        },
      },
      {
        shot: 'sedapur-ideas',
        k: { en: 'Cook what you have', id: 'Masak dari yang ada' },
        v: {
          en: 'Ranks recipes by what is in stock and puts ingredients that are about to spoil first. Whatever is missing goes to the list in one tap.',
          id: 'Mengurutkan resep berdasarkan stok di rumah dan mendahulukan bahan yang hampir tidak segar. Yang kurang masuk daftar belanja dengan satu ketukan.',
        },
      },
      {
        shot: 'sedapur-price',
        k: { en: 'Price history', id: 'Riwayat harga' },
        v: {
          en: 'Every shopping trip records prices per unit, so the same ingredient can be compared across shops and months.',
          id: 'Setiap belanja mencatat harga per satuan, jadi bahan yang sama bisa dibandingkan antar-toko dan antar-bulan.',
        },
      },
      {
        shot: 'sedapur-cook',
        k: { en: 'Cook mode', id: 'Mode masak' },
        v: {
          en: 'One step per screen in large type, several timers at once, and a screen that stays on.',
          id: 'Satu langkah per layar dengan teks besar, beberapa timer sekaligus, dan layar yang tidak mati sendiri.',
        },
      },
    ],
    also: {
      en: 'Also: recipe import from a link, receipt and barcode scanning, meal prep, nutrition. Finished trips can land in Exspend as a draft.',
      id: 'Ada juga: impor resep dari tautan, scan struk dan barcode, meal prep, dan info gizi. Belanja yang selesai bisa langsung masuk ke Exspend sebagai draft.',
    },
    tech: 'React 19 · Vite · Dexie · Hono · Drizzle · Turso · PWA',
  },
]

/**
 * The "Uses" half of /colophon/. Fill in what you actually use; groups with no items are hidden.
 * Example: { k: 'Editor', v: 'VS Code' }
 */
export type LabSite = {
  id: string
  url: string
  host: string
  tag: T
  title: string
  kicker: T
  desc: T
  points: { k: T; v: T }[]
  tech: string
}

/** Whole sites built for practice, with no client behind them. Shots live in /lab-shots/<id>*.jpg. */
export const labSites: LabSite[] = [
  {
    id: 'catering',
    url: 'https://catering-web-lab.vercel.app/',
    host: 'catering-web-lab.vercel.app',
    tag: { en: 'Side project · no client', id: 'Proyek iseng · tanpa klien' },
    title: 'Dapur Nusantara Catering',
    kicker: { en: 'A catering site that ends in WhatsApp', id: 'Situs catering yang berujung di WhatsApp' },
    desc: {
      en: 'A catering website I built on my own initiative: profile, menu and packages, with ordering that ends in a ready-to-send WhatsApp message. No login, no online payment, no server: the order lives in the browser. The business, menu and prices are made up.',
      id: 'Website catering yang saya buat atas inisiatif sendiri: profil, katalog menu, dan paket, dengan alur pesan yang berakhir di pesan WhatsApp siap kirim. Tanpa login, tanpa pembayaran online, tanpa server: pesanan tersimpan di browser. Nama usaha, menu, dan harganya fiktif.',
    },
    points: [
      {
        k: { en: 'Order', id: 'Pesanan' },
        v: {
          en: 'Packages, single dishes and a custom menu share one order list that survives a refresh and stays in sync across tabs.',
          id: 'Paket, menu satuan, dan menu racikan masuk ke satu daftar pesanan yang tetap ada setelah refresh dan sinkron antar-tab.',
        },
      },
      {
        k: 'WhatsApp',
        v: {
          en: 'Event details are checked on the page first, then turned into a tidy message with an order number, previewed before it opens wa.me.',
          id: 'Detail acara dicek dulu di halaman, lalu jadi pesan rapi bernomor pesanan yang bisa dipratinjau sebelum membuka wa.me.',
        },
      },
      {
        k: { en: 'Builder', id: 'Racik menu' },
        v: {
          en: 'Pick carbs, mains, sides and sambal within each step’s limits, with a live estimate per pax. A portion calculator sits on the package pages.',
          id: 'Pilih karbo, lauk, sayur, dan sambal sesuai batas tiap langkah, dengan estimasi harga per pax yang langsung berubah. Ada juga kalkulator porsi di halaman paket.',
        },
      },
      {
        k: { en: 'Quality', id: 'Kualitas' },
        v: {
          en: 'Static pages, about 11 KB of app JavaScript, local SEO with JSON-LD, and WCAG 2.2 AA checked with axe in the end-to-end tests.',
          id: 'Halaman statis, JavaScript aplikasi sekitar 11 KB, SEO lokal dengan JSON-LD, dan WCAG 2.2 AA yang dicek dengan axe di test end-to-end.',
        },
      },
    ],
    tech: 'Next.js 16 · Tailwind v4 · TypeScript · Playwright + axe',
  },
]

export const uses: { group: T; items: { k: T; v: T }[] }[] = [
  { group: { en: 'Desk', id: 'Meja kerja' }, items: [] },
  { group: { en: 'Software', id: 'Perangkat lunak' }, items: [] },
  { group: { en: 'Off court', id: 'Di lapangan' }, items: [] },
]
