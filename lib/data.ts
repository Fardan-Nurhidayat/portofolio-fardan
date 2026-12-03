export const site = {
  name: "Fardan Nurhidayat",
  shortName: "Fardan",
  title: "Full Stack Developer",
  tagline: "Product engineering, architecture & code.",
  email: "fardannurhidayat12@gmail.com",
  phone: "+62 859-3709-5388",
  whatsappUrl: "https://wa.me/6285937095388",
  location: "Tasikmalaya, Indonesia",
  availability:
    "Berbasis di Tasikmalaya, Indonesia. Terbuka untuk peran full-time dan proyek kontrak pada produk baru.",
  url: "https://fardannurhidayat.netlify.app/",
  description:
    "Full Stack Developer yang membangun aplikasi web dan mobile dengan Next.js, React, Laravel, Flutter, dan Go. Merancang REST API dan clean architecture, dengan pipeline CI/CD di Docker dan Google Cloud Platform.",
};

export const bio =
  "Full stack developer yang merancang dan membangun aplikasi web serta mobile menggunakan Next.js, React, Laravel, Flutter, dan Go. Saat ini fokus pada REST API dan aplikasi Flutter lintas platform dengan clean architecture, serta menyiapkan pipeline CI/CD di Docker dan Google Cloud Platform.";

export const aboutNarrative = [
  "Saya adalah Full Stack Developer yang berbasis di Tasikmalaya, Indonesia, dengan pengalaman membangun aplikasi web dan mobile dari arsitektur awal hingga deployment produksi.",
  "Di PT Maxxima Innovative Engineering, saya membangun aplikasi web Next.js, REST API Go, dan aplikasi mobile Flutter dengan pendekatan clean architecture, sekaligus mengelola container Docker dan pipeline CI/CD bersama tim.",
  "Sebelumnya di DraftCoding.ID, saya memimpin tim beranggotakan 4 developer untuk meluncurkan empat modul tes psikometrik (DISC, Time Management, Quarter Life Crisis, Centrality Religious Scale) pada platform React dan Laravel yang melayani 1.000+ pengguna aktif.",
  "Di PT Suka Teknologi Global, saya memangkas waktu deployment sebesar 40% melalui otomasi CI/CD, meningkatkan kecepatan muat halaman 35% dengan membereskan query N+1 pada MySQL/PostgreSQL, serta mengintegrasikan Midtrans, Fontee, dan Laravel Queue.",
];

export const impactMetrics = [
  {
    value: "1.000+",
    label: "Pengguna aktif pada platform asesmen psikometrik React & Laravel",
  },
  {
    value: "40%",
    label: "Percepatan waktu deployment lewat pipeline CI/CD otomatis",
  },
  {
    value: "35%",
    label: "Peningkatan kecepatan muat halaman via optimasi query N+1",
  },
  {
    value: "50+",
    label: "Pengguna organisasi aktif di BPW Web Apps (GCP & Docker)",
  },
];

export const capabilityTicker = [
  "Clean Architecture",
  "Next.js & React",
  "Go & Laravel REST API",
  "Flutter Cross-Platform",
  "Docker & GCP CI/CD",
  "Query & Performance Tuning",
];

export interface CaseStudySlide {
  id: string;
  label: string;
  title: string;
  caption: string;
  metrics?: string[];
  stack: string[];
  variant: "architecture" | "ui" | "realtime" | "pipeline";
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  platform: string;
  status: string;
  category: "Case study" | "Project";
  accentDark: string;
  accentLight: string;
  link: string | null;
  summary: string;
  description: string;
  highlights: string[];
  slides: CaseStudySlide[];
  workstreams?: {
    group: string;
    items: {
      id: string;
      name: string;
      summary: string;
      before: string;
      after: string;
    }[];
  }[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "bpw-web-apps",
    title: "BPW Web Apps",
    subtitle: "Platform manajemen & portal organisasi",
    role: "Full Stack Developer",
    period: "2026 — Sekarang",
    platform: "Web (Next.js / React + Express + Supabase)",
    status: "Live",
    category: "Case study",
    accentDark: "#1b2848",
    accentLight: "#e7ecf8",
    link: "https://permikomnas-jateng.my.id/",
    summary:
      "Platform full-stack yang di-deploy di Google Cloud Platform dengan Docker, melayani 50+ pengguna organisasi secara aktif.",
    description:
      "Frontend React dengan React Router dan TanStack Query untuk caching data yang responsif, dipadukan dengan backend Express.js dan Supabase untuk autentikasi, database PostgreSQL, serta penyimpanan berkas.",
    highlights: [
      "Di-deploy di Google Cloud Platform menggunakan container Docker yang melayani 50+ pengguna.",
      "Frontend React dengan React Router dan TanStack Query untuk sinkronisasi state server yang cepat.",
      "Backend Express.js terintegrasi dengan Supabase Auth, PostgreSQL, dan Object Storage.",
    ],
    slides: [
      {
        id: "bpw-overview",
        label: "01 / Architecture",
        title: "GCP + Docker Production Stack",
        caption: "Containerized Express.js API + React SPA dengan Supabase PostgreSQL.",
        metrics: ["50+ Users", "GCP Cloud", "Dockerized"],
        stack: ["React", "TanStack Query", "Express.js", "Supabase"],
        variant: "architecture",
      },
      {
        id: "bpw-portal",
        label: "02 / Portal UI",
        title: "Dashboard & Manajemen Anggota",
        caption: "Antarmuka manajemen data organisasi, autentikasi, dan arsip dokumen.",
        metrics: ["Role Access", "File Storage", "Fast Cache"],
        stack: ["React Router", "PostgreSQL", "Tailwind CSS"],
        variant: "ui",
      },
      {
        id: "bpw-deploy",
        label: "03 / Delivery",
        title: "Automated Container Deployment",
        caption: "Build image konsisten dan rollout cepat tanpa downtime ke Google Cloud.",
        metrics: ["Zero Drift", "CI/CD", "HTTPS"],
        stack: ["Docker", "Google Cloud Platform"],
        variant: "pipeline",
      },
    ],
    workstreams: [
      {
        group: "Foundation",
        items: [
          {
            id: "bpw-infra",
            name: "Docker & GCP Hosting",
            summary: "Menyatukan lingkungan pengembangan dan produksi ke dalam container Docker di GCP.",
            before: "Konfigurasi manual di server rentan perbedaan versi Node.js dan environment.",
            after: "Dockerfile multi-stage membuat deployment reproducible dengan satu pipeline.",
          },
          {
            id: "bpw-auth",
            name: "Supabase Auth & Storage",
            summary: "Autentikasi terpusat dan penyimpanan berkas organisasi yang aman.",
            before: "Pengelolaan sesi dan upload berkas tersebar tanpa kebijakan akses terstruktur.",
            after: "Autentikasi JWT + PostgreSQL Row-Level policies dan bucket storage terkelola.",
          },
        ],
      },
      {
        group: "Frontend",
        items: [
          {
            id: "bpw-query",
            name: "TanStack Query Caching",
            summary: "Mengoptimalkan pengambilan data tabel dan profil anggota agar terasa instan.",
            before: "Setiap perpindahan halaman memicu ulang request jaringan yang sama.",
            after: "Stale-while-revalidate caching memangkas loading state berulang.",
          },
        ],
      },
    ],
  },
  {
    slug: "inti-jaya-motor",
    title: "Inti Jaya Motor",
    subtitle: "Sistem inventaris bengkel & peringatan stok real-time",
    role: "Full Stack Developer",
    period: "2026 — Sekarang",
    platform: "Web (Laravel + Filament + Firebase)",
    status: "Live",
    category: "Case study",
    accentDark: "#302460",
    accentLight: "#ece8fa",
    link: null,
    summary:
      "Sistem manajemen inventaris Laravel & Filament untuk bengkel sepeda motor dengan QR/barcode otomatis dan notifikasi stok menipis real-time.",
    description:
      "Dibangun untuk tim operasional bengkel (10 pengguna aktif) guna melacak pembelian, stok masuk-keluar, dan komponen suku cadang. Dilengkapi Laravel Jobs untuk generate QR code/barcode serta Firebase Cloud Messaging untuk alert stok rendah.",
    highlights: [
      "Sistem inventaris Laravel & Filament untuk 10 pengguna operasional bengkel.",
      "Otomatisasi pembuatan QR code dan barcode di latar belakang via Laravel Jobs.",
      "Peringatan stok rendah real-time menggunakan Firebase Cloud Messaging (FCM) dengan Laravel Events & Listeners.",
    ],
    slides: [
      {
        id: "ijm-filament",
        label: "01 / Operations",
        title: "Filament Admin & Stock Ledger",
        caption: "Pencatatan pembelian, barang masuk, dan pelacakan komponen suku cadang.",
        metrics: ["10 Staff", "Real-Time", "QR Ready"],
        stack: ["Laravel", "Filament", "MySQL"],
        variant: "ui",
      },
      {
        id: "ijm-fcm",
        label: "02 / Event-Driven",
        title: "Low-Stock FCM Push Alerts",
        caption: "Laravel Events & Listeners memicu push notification saat stok menyentuh batas minimum.",
        metrics: ["< 1s Alert", "FCM Push", "Zero Miss"],
        stack: ["Firebase Cloud Messaging", "Laravel Events"],
        variant: "realtime",
      },
      {
        id: "ijm-jobs",
        label: "03 / Background Jobs",
        title: "Batch QR & Barcode Generator",
        caption: "Proses pembuatan label QR/barcode berjalan asinkron di Laravel Queue tanpa memblokir UI.",
        metrics: ["Async Queue", "Batch Print", "Barcode"],
        stack: ["Laravel Jobs", "Queue Worker"],
        variant: "pipeline",
      },
    ],
    workstreams: [
      {
        group: "Core Inventory",
        items: [
          {
            id: "ijm-stock",
            name: "Stock Tracking & Purchasing",
            summary: "Alur pencatatan stok masuk/keluar berbasis SKU dan riwayat pembelian supplier.",
            before: "Pencatatan manual rawan selisih stok dan sulit melacak suku cadang fast-moving.",
            after: "Dashboard Filament mencatat setiap mutasi stok secara teraudit.",
          },
        ],
      },
      {
        group: "Automation",
        items: [
          {
            id: "ijm-alert",
            name: "FCM Low-Stock Alerts",
            summary: "Notifikasi otomatis ketika stok komponen berada di bawah ambang batas.",
            before: "Kehabisan stok baru disadari saat mekanik membutuhkan barang.",
            after: "Laravel Event memicu Firebase Cloud Messaging ke perangkat pemilik secara instan.",
          },
          {
            id: "ijm-qr",
            name: "Async QR & Barcode Jobs",
            summary: "Pembuatan label QR dan barcode untuk ribuan item tanpa timeout.",
            before: "Generate label massal memperlambat request HTTP.",
            after: "Laravel Jobs memproses rendering label secara paralel di latar belakang.",
          },
        ],
      },
    ],
  },
  {
    slug: "psikometrik-platform",
    title: "Psikometrik Platform",
    subtitle: "4 modul asesmen psikologi untuk 1.000+ pengguna",
    role: "Lead Full Stack Developer",
    period: "Aug 2025 — Sekarang",
    platform: "Web (React + Redux + Laravel)",
    status: "Production",
    category: "Case study",
    accentDark: "#14332b",
    accentLight: "#e3f2ed",
    link: null,
    summary:
      "Memimpin tim 4 developer mengirimkan empat modul tes psikometrik (DISC, Time Management, Quarter Life Crisis, Centrality Religious Scale) untuk 1.000+ pengguna.",
    description:
      "Memegang arsitektur backend REST API Laravel untuk logika asesmen, perhitungan skor, dan manajemen data pengguna, sekaligus mengimplementasikan state management Redux di frontend React.",
    highlights: [
      "Memimpin 4 developer merilis 4 modul asesmen (DISC, Time Management, QLC, CRS).",
      "Melayani 1.000+ pengguna aktif dengan REST API Laravel yang terstruktur.",
      "Mengimplementasikan manajemen state Redux untuk komponen React yang reusable.",
    ],
    slides: [
      {
        id: "psi-modules",
        label: "01 / Modules",
        title: "4 Validated Assessment Engines",
        caption: "DISC, Time Management, Quarter Life Crisis, dan Centrality Religious Scale.",
        metrics: ["1.000+ Users", "4 Modules", "Team of 4"],
        stack: ["React", "Redux", "Laravel"],
        variant: "ui",
      },
      {
        id: "psi-api",
        label: "02 / Backend",
        title: "Laravel Scoring & REST API",
        caption: "Perhitungan skor psikometrik akurat di sisi server dengan validasi ketat.",
        metrics: ["REST API", "Auto Scoring", "Staging CI"],
        stack: ["Laravel", "PHP", "MySQL"],
        variant: "architecture",
      },
    ],
  },
  {
    slug: "enterprise-clean-stack",
    title: "Next.js + Go + Flutter",
    subtitle: "Clean architecture web, API, dan mobile lintas platform",
    role: "Full Stack Developer",
    period: "Jun 2026 — Sekarang",
    platform: "Web, Go API & Flutter",
    status: "Active",
    category: "Project",
    accentDark: "#242429",
    accentLight: "#ebebef",
    link: null,
    summary:
      "Membangun aplikasi web Next.js, REST API Go, dan aplikasi mobile Flutter menggunakan clean architecture serta pipeline CI/CD berbasis Docker.",
    description:
      "Berfokus pada pemisahan layer domain, use-case, dan repository di Next.js, Go, dan Flutter agar kode mudah diuji, dirawat, dan di-deploy aman dengan Docker.",
    highlights: [
      "Menerapkan clean architecture di Next.js, Go REST API, dan Flutter.",
      "Menyiapkan pipeline CI/CD dengan Docker untuk layanan web dan backend.",
      "Meninjau risiko keamanan paket dan image container bersama tim.",
    ],
    slides: [
      {
        id: "ecs-arch",
        label: "01 / Architecture",
        title: "Clean Architecture Across Stacks",
        caption: "Domain-first separation di Go backend, Next.js frontend, dan Flutter mobile.",
        metrics: ["Next.js", "Go API", "Flutter"],
        stack: ["Next.js", "Go", "Flutter", "Docker"],
        variant: "architecture",
      },
    ],
  },
  {
    slug: "laravel-ci-optimization",
    title: "CI/CD & Query Tuning",
    subtitle: "Optimasi deployment -40% & load time -35%",
    role: "Full Stack Developer",
    period: "Oct 2025 — Apr 2026",
    platform: "Laravel + MySQL/PostgreSQL",
    status: "Shipped",
    category: "Project",
    accentDark: "#2d201c",
    accentLight: "#f5eae6",
    link: null,
    summary:
      "Membangun pipeline CI/CD dari nol, membereskan query N+1, mengintegrasikan Midtrans & Fontee, serta memindahkan pembuatan sertifikat ke Laravel Queue.",
    description:
      "Peningkatan performa dan keandalan sistem produksi dengan Eager Loading pada MySQL/PostgreSQL dan pemrosesan latar belakang untuk pembuatan sertifikat PDF.",
    highlights: [
      "Mempercepat deployment 40% dengan workflow Git & CI/CD otomatis.",
      "Meningkatkan kecepatan muat halaman 35% dengan mengatasi query N+1.",
      "Integrasi pembayaran Midtrans, verifikasi WhatsApp Fontee, dan Laravel Queue.",
    ],
    slides: [
      {
        id: "lco-perf",
        label: "01 / Performance",
        title: "N+1 Resolution & Queue Workers",
        caption: "Eager loading dan background jobs menghilangkan waktu tunggu pengguna.",
        metrics: ["-40% Deploy", "-35% Load", "Midtrans"],
        stack: ["Laravel", "PostgreSQL", "Midtrans", "Queue"],
        variant: "pipeline",
      },
    ],
  },
];

export const capabilities = [
  {
    num: "01",
    title: "Clean Architecture & REST API",
    description:
      "Merancang backend yang terstruktur dengan Go, Laravel, dan Express.js—memisahkan domain logic, validasi, dan akses data agar mudah diuji dan dikembangkan jangka panjang.",
  },
  {
    num: "02",
    title: "Full-Stack Web Engineering",
    description:
      "Membangun antarmuka cepat dan aksesibel dengan Next.js, React, TanStack Query, Redux, dan Tailwind CSS yang terhubung rapi ke PostgreSQL, MySQL, maupun Supabase.",
  },
  {
    num: "03",
    title: "Cross-Platform Mobile (Flutter)",
    description:
      "Mengembangkan aplikasi mobile Flutter dan Dart dengan clean architecture untuk pengalaman native yang konsisten di berbagai perangkat.",
  },
  {
    num: "04",
    title: "DevOps, Docker & CI/CD",
    description:
      "Menyiapkan container Docker, workflow CI/CD otomatis, serta deployment ke Google Cloud Platform dan Firebase dengan fokus pada keamanan image dan kecepatan rilis.",
  },
];

export const toolsColumn = [
  {
    name: "Next.js, React & Flutter",
    detail: "Framework utama untuk web SSR/SPA dan aplikasi mobile lintas platform.",
  },
  {
    name: "Go, Laravel & Express.js",
    detail: "Membangun RESTful API yang cepat, aman, dan terstruktur dengan clean architecture.",
  },
  {
    name: "PostgreSQL, MySQL & Supabase",
    detail: "Pemodelan relasional, optimasi query N+1, autentikasi, dan penyimpanan berkas.",
  },
  {
    name: "Docker, GCP & Firebase",
    detail: "Containerization, deployment cloud, serta notifikasi real-time via FCM.",
  },
];

export const methodsColumn = [
  {
    name: "Clean Architecture",
    detail: "Memisahkan lapisan bisnis dari framework dan database agar kode tahan perubahan.",
  },
  {
    name: "Query & Performance Tuning",
    detail: "Mengeliminasi bottleneck N+1 dan memindahkan proses berat ke background queue.",
  },
  {
    name: "CI/CD Automation",
    detail: "Workflow build, test, dan deployment otomatis untuk memangkas human error.",
  },
  {
    name: "Team Leadership & Code Review",
    detail: "Menetapkan standar review, mengelola staging, dan berkolaborasi erat dengan PM.",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Discover & Architect",
    description:
      "Memetakan kebutuhan bisnis, batas sistem, skema database, dan kontrak API sebelum menulis baris kode pertama.",
  },
  {
    num: "02",
    title: "Build with Clean Code",
    description:
      "Mengimplementasikan frontend, backend, dan mobile secara modular dengan tipe data ketat dan komponen yang dapat digunakan ulang.",
  },
  {
    num: "03",
    title: "Optimize & Secure",
    description:
      "Mengaudit query database, memindahkan proses lambat ke queue, serta memeriksa risiko keamanan paket dan container.",
  },
  {
    num: "04",
    title: "Ship & Iterate",
    description:
      "Meluncurkan ke produksi via Docker & CI/CD, memantau umpan balik pengguna, dan merespons kebutuhan produk secara proaktif.",
  },
];

export const companies = [
  "PT MAXXIMA INNOVATIVE ENGINEERING",
  "DRAFTCODING.ID",
  "PT SUKA TEKNOLOGI GLOBAL",
  "BPW PERMIKOMNAS",
  "INTI JAYA MOTOR",
];

export const experience = [
  {
    title: "Full Stack Developer",
    company: "PT Maxxima Innovative Engineering",
    start: "Jun 2026",
    end: "Sekarang",
    location: "On-site / Hybrid",
    description:
      "Membangun aplikasi web dengan Next.js dan REST API dengan Go menggunakan clean architecture, serta aplikasi mobile Flutter dan pipeline CI/CD dalam Docker.",
    highlights: [
      "Membangun aplikasi web Next.js dan REST API Go dengan clean architecture.",
      "Membangun aplikasi mobile Flutter dengan clean architecture.",
      "Menyiapkan pipeline CI/CD untuk deployment dan menjalankan layanan web & backend dalam Docker.",
      "Meninjau risiko teknis seperti keamanan paket dan image container bersama tim.",
      "Merespons feedback product manager secara proaktif pada fitur yang berjalan.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "DraftCoding.ID",
    start: "Aug 2025",
    end: "Sekarang",
    location: "Remote",
    description:
      "Memimpin tim 4 developer yang mengirimkan empat modul tes psikometrik pada platform React dan Laravel yang melayani 1.000+ pengguna.",
    highlights: [
      "Memimpin tim 4 developer untuk 4 modul asesmen (DISC, Time Management, QLC, CRS).",
      "Memegang arsitektur backend dan menjadi titik eskalasi utama untuk masalah produksi.",
      "Membangun REST API Laravel untuk logika tes, penilaian, dan data pengguna.",
      "Mengimplementasikan Redux di seluruh modul front-end menjadi komponen React reusable.",
      "Menetapkan standar code review dan mengelola deployment staging.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "PT Suka Teknologi Global",
    start: "Oct 2025",
    end: "Apr 2026",
    location: "Kota Sukabumi",
    description:
      "Mempercepat waktu deployment 40% dengan CI/CD otomatis, meningkatkan kecepatan muat halaman 35% lewat optimasi query N+1, dan mengintegrasikan Midtrans & Fontee.",
    highlights: [
      "Mempercepat waktu deployment 40% dengan membangun pipeline CI/CD dari awal.",
      "Meningkatkan kecepatan muat halaman 35% dengan mengatasi query N+1 via Eager Loading.",
      "Memindahkan pembuatan sertifikat ke Laravel Queue, menghilangkan waktu tunggu pengguna.",
      "Mengintegrasikan API pembayaran dan verifikasi Midtrans dan Fontee ke aplikasi Laravel.",
    ],
  },
];

export const education = [
  {
    degree: "Diploma 3, Teknik Informatika",
    institution: "Politeknik Negeri Cilacap",
    end: "2025",
  },
];

export const skills = {
  frontend: [
    "Next.js",
    "React.js",
    "Flutter",
    "Redux",
    "TanStack Query",
    "TypeScript / JS",
    "Tailwind CSS",
    "Livewire",
  ],
  backend: [
    "Go",
    "Laravel",
    "PHP",
    "Express.js",
    "Node.js",
    "RESTful API",
    "Clean Architecture",
  ],
  database: ["PostgreSQL", "MySQL", "Supabase"],
  devops: ["Docker", "Google Cloud Platform", "Firebase", "CI/CD", "Git"],
  tools: ["Filament", "Dart", "Midtrans", "Fontee"],
};

export const certifications = [
  "Belajar Pengembangan Web Intermediate",
  "Belajar Fundamental Aplikasi Web dengan React",
  "Junior Web Developer",
];

export const languages = [
  { name: "Indonesian", level: "Native" },
  { name: "English", level: "Professional" },
];

export const faq = [
  {
    q: "Apa yang dilakukan Fardan Nurhidayat?",
    a: "Fardan Nurhidayat adalah Full Stack Developer yang membangun aplikasi web dan mobile menggunakan Next.js, React, Laravel, Flutter, dan Go. Ia merancang REST API dengan clean architecture dan menyiapkan pipeline CI/CD dengan Docker serta Google Cloud Platform.",
  },
  {
    q: "Di mana Fardan Nurhidayat bermukim?",
    a: "Ia bermukim di Kabupaten Tasikmalaya, Indonesia, dan terbuka untuk kolaborasi remote maupun on-site.",
  },
  {
    q: "Bagaimana cara menghubungi Fardan Nurhidayat?",
    a: "Anda dapat menghubunginya melalui email di fardannurhidayat12@gmail.com atau WhatsApp/telepon di +62 859-3709-5388.",
  },
  {
    q: "Teknologi apa yang paling sering digunakan?",
    a: "Stack utamanya meliputi Next.js, React, Flutter, Go, Laravel, Express.js, PostgreSQL, MySQL, Supabase, Docker, Google Cloud Platform, Firebase, dan Tailwind CSS.",
  },
];

export const canvasFrames = [
  {
    id: "bpw-web-apps",
    name: "BPW Web Apps",
    role: "Full Stack Developer",
    year: "2026",
    status: "Live · 50+ Users",
    platform: "React · Express · GCP",
    x: 420,
    y: 48,
    w: 270,
    h: 175,
    accent: "#3b82f6",
    tag: "GCP + Docker",
  },
  {
    id: "inti-jaya-motor",
    name: "Inti Jaya Motor",
    role: "Full Stack Developer",
    year: "2026",
    status: "Live · Real-time FCM",
    platform: "Laravel · Filament",
    x: 720,
    y: 72,
    w: 270,
    h: 185,
    accent: "#8f8bff",
    tag: "Inventory + QR",
  },
  {
    id: "psikometrik-platform",
    name: "Psikometrik Platform",
    role: "Lead Developer (4 devs)",
    year: "2025",
    status: "Production · 1.000+ Users",
    platform: "React · Redux · Laravel",
    x: 430,
    y: 256,
    w: 280,
    h: 180,
    accent: "#10b981",
    tag: "4 Modules",
  },
  {
    id: "enterprise-clean-stack",
    name: "Next.js + Go + Flutter",
    role: "Full Stack Developer",
    year: "2026",
    status: "Active Development",
    platform: "Clean Architecture",
    x: 740,
    y: 288,
    w: 260,
    h: 168,
    accent: "#f59e0b",
    tag: "Web + Mobile",
  },
];
