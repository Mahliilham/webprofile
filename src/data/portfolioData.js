// ==========================================================================
// PORTFOLIO MASTER DATA - MAHLI (FRONTEND ENGINEER)
// ==========================================================================

export const personalInfo = {
  name: "Ilham Farras",
  title: "Frontend Developer & UI Engineer",
  tagline: "Crafting High-Performance, Accessible & Futuristic Web Experiences",
  status: "Available for Hire / Freelance",
  isAvailable: true,
  location: "Indonesia",
  experienceYears: "3+",
  completedProjects: "28+",
  codeCommits: "1.4k+",
  clientSatisfaction: "99%",
  about: "I am a passionate Frontend Developer specializing in React, Next.js, and modern TypeScript ecosystems. I bridge the gap between design fidelity and robust, accessible engineering with responsive glassmorphic interfaces, snappy micro-interactions, and state-of-the-art web performance.",
  bioShort: "Frontend Developer focused on building clean UI/UX, reactive architectures, and silky smooth user experiences.",
  socials: {
    github: "https://github.com/Mahliilham",
    linkedin: "https://www.linkedin.com/in/ilham-farras-baiquni-0449ab287/",
    twitter: "https://twitter.com/MahliDibalik",
    instagram: "https://instagram.com/mahli.fb",
    email: "ilhamfarras341@gmail.com",
  },
  roles: [
    "Frontend Developer",
    "React / Next.js Specialist",
    "UI/UX Interaction Engineer",
    "TypeScript & Performance Enthusiast"
  ]
};

export const statsData = [
  { label: "Years Experience", value: "3+", suffix: "Years", desc: "Crafting modern web apps" },
  { label: "Projects Delivered", value: "5+", suffix: "Projects", desc: "Production & open-source" },
  { label: "Code Commits", value: "1k+", suffix: "Commits", desc: "Continuous shipping" },
  { label: "Client Satisfaction", value: "99%", suffix: "Rating", desc: "Across global clients" }
];

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Core & Frameworks" },
  { id: "styling", label: "UI & Styling" },
  { id: "state", label: "State & Architecture" },
  { id: "tools", label: "Workflow & Tools" }
];

export const skillsData = [
  // Core & Frameworks
  {
    name: "antigravity",
    category: "frontend",
    proficiency: 95,
    level: "Advanced",
    icon: "Atom",
    color: "#06b6d4",
    highlight: "Hooks, Suspense, Concurrent Mode & Custom Hooks"
  },
  {
    name: "cursor",
    category: "frontend",
    proficiency: 90,
    level: "Advanced",
    icon: "Layers",
    color: "#ffffff",
    highlight: "App Router, SSR, ISR, Server Actions & Turbopack"
  },
  {
    name: "chatgpt",
    category: "frontend",
    proficiency: 88,
    level: "Advanced",
    icon: "FileCode",
    color: "#3178c6",
    highlight: "Generics, Utility Types, Strict Typing & Interfaces"
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    proficiency: 96,
    level: "Expert",
    icon: "Code",
    color: "#f7df1e",
    highlight: "Async/Await, Closures, DOM Engine, Performance"
  },

  // UI & Styling
  {
    name: "Tailwind CSS",
    category: "styling",
    proficiency: 94,
    level: "Expert",
    icon: "Palette",
    color: "#38bdf8",
    highlight: "Custom Theme Tokens, Responsive Design & Plugins"
  },
  {
    name: "Modern CSS3 & Vanilla",
    category: "styling",
    proficiency: 95,
    level: "Expert",
    icon: "Sparkles",
    color: "#264de4",
    highlight: "Glassmorphism, CSS Grid, Flexbox, Keyframes, Custom Props"
  },
  {
    name: "Framer Motion / Lucide",
    category: "styling",
    proficiency: 85,
    level: "Proficient",
    icon: "Flame",
    color: "#ec4899",
    highlight: "Micro-interactions, Layout Animations & Gestures"
  },

  // State & Architecture
  {
    name: "Redux Toolkit & Zustand",
    category: "state",
    proficiency: 88,
    level: "Advanced",
    icon: "Boxes",
    color: "#764abc",
    highlight: "Global State Slices, Middleware, Optimistic UI"
  },
  {
    name: "REST API & TanStack Query",
    category: "state",
    proficiency: 92,
    level: "Advanced",
    icon: "RefreshCw",
    color: "#ff4154",
    highlight: "Caching, Background Sync, Mutation & Axios"
  },

  // Workflow & Tools
  {
    name: "Vite & Webpack",
    category: "tools",
    proficiency: 90,
    level: "Advanced",
    icon: "Zap",
    color: "#bd34fe",
    highlight: "Fast HMR, Build Optimizations, Code Splitting"
  },
  {
    name: "Git & GitHub CI/CD",
    category: "tools",
    proficiency: 92,
    level: "Advanced",
    icon: "GitBranch",
    color: "#f05032",
    highlight: "Branching workflows, PR reviews, GitHub Actions"
  },
  {
    name: "Figma to React",
    category: "tools",
    proficiency: 90,
    level: "Advanced",
    icon: "Layout",
    color: "#a259ff",
    highlight: "Pixel-perfect Design Tokens to Component Translation"
  }
];

export const githubConfig = {
  username: "Mahliilham",
  profileUrl: "https://github.com/Mahliilham",
  reposUrl: "https://github.com/Mahliilham?tab=repositories",
  apiUrl: "https://api.github.com/users/Mahliilham/repos?sort=updated&per_page=100"
};

export const curatedGithubProjects = {
  Tomihonk: {
    id: "Tomihonk",
    name: "Tomihonk",
    title: "Website Profil Perusahaan PT. Tomihonk Nusantara",
    category: "Company Profile",
    badge: "Company Profile & Chatbot",
    tagline: "Website profil perusahaan berbasis React & TypeScript dengan backend Python dan chatbot otomatis n8n",
    bannerGradient: "linear-gradient(135deg, #1e293b 0%, #312e81 50%, #3b82f6 100%)",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React", "TypeScript", "Python", "n8n", "REST API"],
    overview: "Website profil perusahaan PT. Tomihonk Nusantara (2026) yang dibangun menggunakan React dan TypeScript. Dilengkapi sistem pemeliharaan data pengguna berbasis Python serta chatbot otomatis menggunakan n8n untuk mendukung layanan pengguna.",
    challenge: "Menyajikan profil perusahaan yang profesional dan responsif sekaligus mengotomatisasi layanan informasi pelanggan agar lebih cepat dan efisien.",
    solution: "Mengembangkan frontend modern dengan React & TypeScript, membangun layanan backend Python untuk pemeliharaan data pengguna, serta mengintegrasikan workflow chatbot otomatis berbasis n8n.",
    highlights: [
      "Website profil perusahaan responsif dengan React dan TypeScript",
      "Sistem pemeliharaan data pengguna menggunakan Python sebagai backend",
      "Integrasi chatbot otomatis berbasis n8n untuk layanan pengguna",
      "Tersedia di repositori GitHub @Mahliilham"
    ],
    liveUrl: "https://github.com/Mahliilham/Tomihonk",
    githubUrl: "https://github.com/Mahliilham/Tomihonk",
    cloneUrl: "https://github.com/Mahliilham/Tomihonk.git",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    year: "2026",
    company: "PT. Tomihonk Nusantara",
    isCvProject: true
  },
  "love-web": {
    id: "love-web",
    name: "love-web",
    title: "love-web",
    category: "HTML / Web",
    badge: "Live on GitHub Pages",
    tagline: "Interactive creative web application deployed live on GitHub Pages",
    bannerGradient: "linear-gradient(135deg, #4c0519 0%, #831843 50%, #f43f5e 100%)",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop",
    techStack: ["HTML5", "CSS3 Animations", "JavaScript", "GitHub Pages"],
    overview: "An expressive and interactive creative web application designed by Mahli Ilham, featuring fluid visual animations, responsive layout, and deployed live to GitHub Pages.",
    challenge: "Achieving silky smooth responsive animations and transitions across all viewports without heavy framework overhead.",
    solution: "Engineered pure modern CSS3 keyframe animations and semantic HTML structure, published seamlessly with GitHub Pages.",
    highlights: [
      "Live deployment accessible on GitHub Pages",
      "Creative responsive UI with smooth keyframe animations",
      "Zero-dependency pure web standards architecture",
      "Instant page load and fast mobile performance"
    ],
    liveUrl: "https://mahliilham.github.io/love-web/",
    githubUrl: "https://github.com/Mahliilham/love-web",
    cloneUrl: "https://github.com/Mahliilham/love-web.git",
    stars: 0,
    forks: 0,
    language: "HTML"
  }
};

export const fallbackGithubRepos = Object.values(curatedGithubProjects);

export const projectCategories = [
  { id: "all", label: "Semua Proyek" },
  { id: "Full-Stack", label: "Full-Stack" },
  { id: "E-Commerce", label: "E-Commerce" },
  { id: "Company Profile", label: "Company Profile" },
  { id: "Web App", label: "Web App" },
  { id: "HTML / Web", label: "HTML / Web" }
];

export const projectsData = [
  {
    id: "sekapahouse-pos",
    name: "sekapahouse-pos",
    title: "Sistem POS & Portal Member SekapaHouse",
    category: "Full-Stack",
    tagline: "Aplikasi Point of Sale (POS) full-stack kedai kopi & portal member dengan cetak struk Bluetooth dan loyalitas",
    featured: true,
    year: "2026",
    company: "SekapaHouse",
    bannerGradient: "linear-gradient(135deg, #271710 0%, #78350f 50%, #d97706 100%)",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React", "TypeScript", "REST API", "Bluetooth Printing", "Excel Export", "SEO"],
    overview: "Aplikasi web Point of Sale (POS) full-stack dan Portal Member untuk kedai kopi SekapaHouse (2026). Mencakup manajemen kasir menyeluruh, landing page responsif, hingga sistem keanggotaan digital terintegrasi.",
    challenge: "Menghadirkan pengalaman kasir yang cepat dan andal untuk operasional kedai kopi harian, termasuk cetak struk langsung ke printer thermal Bluetooth dan pelaporan transaksi.",
    solution: "Membangun fitur POS lengkap dengan pengelolaan produk/varian, tagihan terbuka, pengembalian dana, cetak struk via Bluetooth, dan ekspor laporan ke Excel, serta Portal Member dengan optimasi SEO.",
    highlights: [
      "Pengelolaan produk dan varian menu kedai kopi",
      "Fitur tagihan terbuka (open bill) dan pengembalian dana (refund)",
      "Pencetakan struk transaksi langsung melalui Bluetooth",
      "Ekspor laporan penjualan ke format Excel",
      "Landing page responsif & Portal Member dengan kartu keanggotaan digital, poin loyalitas, integrasi GoFood/ShopeeFood, dan optimasi SEO"
    ],
    badge: "Full-Stack Web App",
    language: "TypeScript",
    isCvProject: true
  },
  {
    id: "babamarket",
    name: "babamarket",
    title: "BabaMarket",
    category: "E-Commerce",
    tagline: "Perancangan UI/UX & implementasi frontend e-commerce React terintegrasi backend Laravel",
    featured: true,
    year: "2025",
    company: "CV. Projo Teknologi Nusantara",
    bannerGradient: "linear-gradient(135deg, #1e1b4b 0%, #6366f1 100%)",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React", "JavaScript", "Laravel", "REST API", "UI/UX Design", "Responsive Design"],
    overview: "Aplikasi e-commerce BabaMarket yang dikembangkan bersama CV. Projo Teknologi Nusantara (2025). Berfokus pada perancangan dan implementasi UI/UX frontend menggunakan React serta integrasi REST API ke backend Laravel.",
    challenge: "Menerjemahkan kebutuhan bisnis e-commerce menjadi antarmuka pengguna yang intuitif dan responsif sekaligus menjaga sinkronisasi data dengan layanan backend Laravel.",
    solution: "Merancang antarmuka modern menggunakan React, menghubungkan seluruh alur data melalui REST API Laravel, serta berkontribusi dalam perencanaan proyek dan penyusunan dokumentasi.",
    highlights: [
      "Perancangan dan implementasi UI/UX aplikasi e-commerce dengan React",
      "Integrasi frontend dengan backend Laravel melalui REST API",
      "Desain responsif yang optimal di berbagai ukuran layar",
      "Kontribusi dalam perencanaan proyek dan penyusunan dokumentasi teknis"
    ],
    badge: "E-Commerce UI/UX",
    language: "JavaScript",
    isCvProject: true
  },
  {
    id: "absensiprojo",
    name: "absensiprojo",
    title: "AbsensiProjo",
    category: "Web App",
    tagline: "Aplikasi web admin untuk pengelolaan dan monitoring absensi di CV. Projo Teknologi Nusantara",
    featured: false,
    year: "2025",
    company: "CV. Projo Teknologi Nusantara",
    bannerGradient: "linear-gradient(135deg, #0f172a 0%, #0284c7 50%, #06b6d4 100%)",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React", "JavaScript", "REST API", "Responsive Design"],
    overview: "Aplikasi admin absensi bernama AbsensiProjo yang dikembangkan untuk mendukung kebutuhan pencatatan dan pengelolaan kehadiran di CV. Projo Teknologi Nusantara (2025).",
    challenge: "Mempermudah admin dalam memantau, mengelola, dan merekap data kehadiran secara rapi dan efisien melalui satu dashboard terpusat.",
    solution: "Membangun antarmuka panel admin yang bersih, responsif, dan mudah digunakan untuk operasional absensi harian.",
    highlights: [
      "Dashboard admin terpusat untuk monitoring data absensi",
      "Alur pengelolaan kehadiran yang praktis dan terstruktur",
      "Antarmuka responsif dan nyaman digunakan di berbagai perangkat"
    ],
    badge: "Admin Web App",
    language: "JavaScript",
    isCvProject: true
  },
  {
    id: "Tomihonk",
    name: "Tomihonk",
    title: "Website Profil Perusahaan PT. Tomihonk Nusantara",
    category: "Company Profile",
    tagline: "Website profil perusahaan berbasis React & TypeScript dengan backend Python dan chatbot otomatis n8n",
    featured: true,
    year: "2026",
    company: "PT. Tomihonk Nusantara",
    bannerGradient: "linear-gradient(135deg, #1e293b 0%, #312e81 50%, #3b82f6 100%)",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
    techStack: ["React", "TypeScript", "Python", "n8n", "REST API"],
    overview: "Website profil perusahaan PT. Tomihonk Nusantara (2026) yang dibangun menggunakan React dan TypeScript. Dilengkapi sistem pemeliharaan data pengguna berbasis Python serta chatbot otomatis menggunakan n8n untuk mendukung layanan pengguna.",
    challenge: "Menyajikan profil perusahaan yang profesional dan responsif sekaligus mengotomatisasi layanan informasi pelanggan agar lebih cepat dan efisien.",
    solution: "Mengembangkan frontend modern dengan React & TypeScript, membangun layanan backend Python untuk pemeliharaan data pengguna, serta mengintegrasikan workflow chatbot otomatis berbasis n8n.",
    highlights: [
      "Website profil perusahaan responsif dengan React dan TypeScript",
      "Sistem pemeliharaan data pengguna menggunakan Python sebagai backend",
      "Integrasi chatbot otomatis berbasis n8n untuk layanan pengguna"
    ],
    liveUrl: "https://github.com/Mahliilham/Tomihonk",
    githubUrl: "https://github.com/Mahliilham/Tomihonk",
    cloneUrl: "https://github.com/Mahliilham/Tomihonk.git",
    badge: "Company Profile & Chatbot",
    language: "TypeScript",
    isCvProject: true
  },
  {
    id: "smk-muhammadiyah-admin",
    name: "smk-muhammadiyah-admin",
    title: "Aplikasi Web Administrasi SMK Muhammadiyah 2 Kota Tegal",
    category: "Web App",
    tagline: "Aplikasi web berbasis PHP & MySQL untuk mendukung kegiatan administrasi sekolah",
    featured: false,
    year: "2023",
    company: "SMK Muhammadiyah 2 Kota Tegal",
    bannerGradient: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
    techStack: ["PHP", "MySQL", "HTML", "CSS"],
    overview: "Pengembangan aplikasi web untuk mendukung kegiatan administrasi di SMK Muhammadiyah 2 Kota Tegal (2023) menggunakan stack web klasik PHP, MySQL, HTML, dan CSS.",
    challenge: "Menyederhanakan proses administrasi sekolah yang sebelumnya dilakukan secara manual agar data lebih rapi, terstruktur, dan mudah diakses.",
    solution: "Membangun aplikasi web administrasi dengan basis data MySQL dan antarmuka berbasis HTML & CSS yang ringan serta mudah digunakan.",
    highlights: [
      "Mendigitalisasi alur kegiatan administrasi sekolah",
      "Pengelolaan basis data terstruktur menggunakan MySQL",
      "Antarmuka web yang ringan dan mudah digunakan dengan HTML & CSS",
      "Backend aplikasi menggunakan PHP"
    ],
    badge: "Web Administration",
    language: "PHP",
    isCvProject: true
  }
];

export const experienceTimeline = [
  {
    type: "work",
    period: "2026",
    role: "Web and App Developer",
    company: "SekapaHouse",
    location: "Tegal, Jawa Tengah",
    description: "Membangun aplikasi web Point of Sale (POS) full-stack dan Portal Member untuk kedai kopi. Mengembangkan fitur kasir (produk & varian, tagihan terbuka, pengembalian dana, cetak struk via Bluetooth, ekspor laporan ke Excel), serta merancang Landing Page responsif dengan kartu keanggotaan digital, poin loyalitas, integrasi GoFood/ShopeeFood, dan optimasi SEO.",
    skills: ["React", "TypeScript", "REST API", "Bluetooth Printing", "Excel Export", "SEO"]
  },
  {
    type: "work",
    period: "2026",
    role: "Web Developer",
    company: "PT. Tomihonk Nusantara",
    location: "Tegal, Jawa Tengah",
    description: "Mengembangkan website profil perusahaan PT. Tomihonk menggunakan React dan TypeScript. Membangun sistem pemeliharaan data pengguna menggunakan Python sebagai backend, serta membuat chatbot otomatis menggunakan n8n untuk mendukung layanan pengguna.",
    skills: ["React", "TypeScript", "Python", "n8n", "REST API"]
  },
  {
    type: "work",
    period: "2025",
    role: "Frontend Developer",
    company: "CV. Projo Teknologi Nusantara",
    location: "Tegal, Jawa Tengah",
    description: "Merancang dan mengimplementasikan UI/UX aplikasi e-commerce BabaMarket menggunakan React serta mengintegrasikan frontend dengan backend Laravel melalui REST API. Juga mengembangkan aplikasi web admin absensi AbsensiProjo serta berkontribusi dalam perencanaan proyek dan penyusunan dokumentasi.",
    skills: ["React", "JavaScript", "Laravel", "REST API", "UI/UX Design", "Documentation"]
  },
  {
    type: "work",
    period: "2023",
    role: "Pengembang Aplikasi Web",
    company: "SMK Muhammadiyah 2 Kota Tegal",
    location: "Kota Tegal, Jawa Tengah",
    description: "Mengembangkan aplikasi web untuk mendukung kegiatan administrasi sekolah menggunakan PHP, MySQL, HTML, dan CSS.",
    skills: ["PHP", "MySQL", "HTML", "CSS"]
  },
  {
    type: "education",
    period: "2022 - 2026",
    role: "D4 Teknik Informatika",
    company: "Universitas Harkat Negeri",
    location: "Tegal, Jawa Tengah",
    description: "Menempuh pendidikan Sarjana Terapan (D4) Teknik Informatika dengan fokus karier sebagai Frontend Developer, mencakup pengembangan aplikasi web, perancangan UI/UX, integrasi REST API, serta optimasi SEO.",
    skills: ["React", "TypeScript", "JavaScript", "UI/UX Design", "Web Development", "REST API"]
  }
];

export const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Product Lead at CloudScale",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    content: "Mahli is an exceptional frontend developer. He turned our complex dashboard wireframes into a blazing fast, silky smooth React application ahead of schedule.",
    rating: 5,
    project: "Nova Dashboard"
  },
  {
    id: 2,
    name: "Alexandre Moreau",
    role: "Founder at Lumina Merchandise",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    content: "The level of attention to visual details and micro-interactions Mahli delivered was mind-blowing. Our conversion rates increased by 28% after the redesign.",
    rating: 5,
    project: "Lumina Store"
  },
  {
    id: 3,
    name: "David Kurniawan",
    role: "Engineering Manager at FinPulse",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    content: "Strong TypeScript fundamentals, clean component architecture, and great communication. Working with Mahli was an absolute pleasure for our team.",
    rating: 5,
    project: "FinPulse Portal"
  }
];

export const playgroundPresets = [
  {
    name: "Cyber Neon Glow",
    blur: 16,
    opacity: 65,
    borderGlow: "cyan",
    radius: 18,
    gradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)",
    accentColor: "#06b6d4"
  },
  {
    name: "Emerald Glass",
    blur: 24,
    opacity: 50,
    borderGlow: "emerald",
    radius: 24,
    gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)",
    accentColor: "#10b981"
  },
  {
    name: "Ultra Indigo Frost",
    blur: 20,
    opacity: 70,
    borderGlow: "indigo",
    radius: 14,
    gradient: "linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.2) 100%)",
    accentColor: "#6366f1"
  }
];
