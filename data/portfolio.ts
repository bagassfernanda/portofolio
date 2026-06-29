export type CharacterStats = {
  frontend: number;
  uiux: number;
  creativity: number;
  performance: number;
};

export type Character = {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  model3d?: string;
  accentColor: string;
  glowColor: string;
  skills: string[];
  stats: CharacterStats;
  animationPreset: "tactical" | "reactor" | "neon" | "cosmic" | "sentinel";
};

export const characters: Character[] = [
  {
    id: "digital-vanguard",
    name: "Digital Vanguard",
    role: "Tactical Tech Warrior",
    description:
      "Mode eksekusi untuk menyelesaikan project dengan rapi, adaptif, dan siap dipakai.",
    image: "/images/bagas-digital-vanguard-clean.png",
    model3d: "/models/bagas-digital-vanguard.glb",
    accentColor: "#5cffb1",
    glowColor: "rgba(92, 255, 177, 0.45)",
    skills: ["Laravel", "MySQL", "Git", "Deployment"],
    stats: { frontend: 82, uiux: 78, creativity: 84, performance: 90 },
    animationPreset: "tactical"
  },
  {
    id: "code-titan",
    name: "Code Titan",
    role: "Frontend Exosuit Developer",
    description:
      "Mode stabil untuk membangun antarmuka modern, cepat, dan scalable dengan presisi engineering.",
    image: "/images/bagas-code-titan.png",
    model3d: "/models/bagas-code-titan.glb",
    accentColor: "#39f6ff",
    glowColor: "rgba(57, 246, 255, 0.45)",
    skills: ["React", "Next.js", "TypeScript", "Performance"],
    stats: { frontend: 95, uiux: 86, creativity: 84, performance: 92 },
    animationPreset: "reactor"
  },
  {
    id: "neon-architect",
    name: "Neon Architect",
    role: "Cyberpunk UI Builder",
    description:
      "Mode kreatif untuk merancang UI berkarakter kuat, responsif, dan nyaman digunakan.",
    image: "/images/bagas-neon-architect-clean.png",
    model3d: "/models/bagas-neon-architect.glb",
    accentColor: "#ff3fd8",
    glowColor: "rgba(255, 63, 216, 0.45)",
    skills: ["UI/UX", "Tailwind", "Animation", "Design Systems"],
    stats: { frontend: 90, uiux: 94, creativity: 96, performance: 86 },
    animationPreset: "neon"
  },
  {
    id: "galaxy-engineer",
    name: "Galaxy Engineer",
    role: "Cosmic Product Builder",
    description:
      "Mode eksploratif untuk mengubah ide menjadi pengalaman digital yang terasa hidup.",
    image: "/images/bagas-galaxy-engineer-clean-v2.png",
    model3d: "/models/bagas-galaxy-engineer.glb",
    accentColor: "#9f6bff",
    glowColor: "rgba(159, 107, 255, 0.45)",
    skills: ["Three.js", "R3F", "Frontend", "Interaction"],
    stats: { frontend: 88, uiux: 86, creativity: 95, performance: 84 },
    animationPreset: "cosmic"
  },
  {
    id: "ai-sentinel",
    name: "AI Sentinel",
    role: "Intelligent Systems Guardian",
    description:
      "Mode analitis untuk menjaga struktur, kualitas, dan logika aplikasi tetap jelas.",
    image: "/images/bagas-ai-sentinel.png",
    model3d: "/models/bagas-ai-sentinel.glb",
    accentColor: "#8defff",
    glowColor: "rgba(141, 239, 255, 0.45)",
    skills: ["Logic", "APIs", "Data", "Automation"],
    stats: { frontend: 84, uiux: 80, creativity: 86, performance: 91 },
    animationPreset: "sentinel"
  }
];

export const skills = [
  { name: "HTML", level: 95 },
  { name: "CSS", level: 92 },
  { name: "JavaScript", level: 88 },
  { name: "TypeScript", level: 82 },
  { name: "React", level: 88 },
  { name: "Next.js", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "PHP", level: 78 },
  { name: "Laravel", level: 80 },
  { name: "MySQL", level: 76 },
  { name: "Git", level: 84 },
  { name: "UI/UX", level: 86 }
];

export const projects = [
  {
    title: "Madura Mart",
    role: "Frontend UI + e-commerce flow",
    focus: "Local product storefront",
    proof: "Catalog, checkout concept, payment stack",
    shortDescription: "Website e-commerce produk lokal Madura.",
    description:
      "Website e-commerce untuk kebutuhan harian dan produk lokal khas Madura dengan tampilan merah, hitam, dan aksen putih yang modern, profesional, serta nyaman digunakan.",
    background:
      "Project ini dibuat karena banyak produk lokal dan kebutuhan harian yang sebenarnya memiliki potensi besar untuk dijual secara digital, tetapi belum semuanya memiliki tampilan website yang rapi, modern, dan mudah digunakan. Madura Mart hadir sebagai gambaran toko online yang mengangkat produk lokal Madura agar terlihat lebih profesional dan mampu bersaing dengan e-commerce modern.",
    philosophy:
      "Filosofi Madura Mart adalah menggabungkan identitas lokal dengan teknologi digital. Warna merah melambangkan semangat dan keberanian, warna hitam memberi kesan elegan dan premium, sedangkan aksen putih memberikan kesan bersih, jelas, dan mudah dibaca.",
    benefits:
      "Project ini bertujuan untuk mempermudah pengguna dalam mencari dan membeli kebutuhan harian secara online. Selain itu, website ini juga dapat membantu pelaku usaha lokal untuk menampilkan produk mereka dengan lebih menarik, rapi, dan terpercaya.",
    vision:
      "Menjadi platform e-commerce lokal yang mampu memperkenalkan produk Madura secara lebih luas melalui tampilan digital yang modern dan profesional.",
    mission:
      "Menyediakan pengalaman belanja online yang mudah digunakan, menampilkan produk lokal dengan visual yang menarik, mendukung transaksi digital yang aman, serta membantu UMKM lokal agar lebih siap bersaing di era digital.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL", "Midtrans"],
    status: "Prototype",
    theme: {
      primary: "#ff2737",
      secondary: "#7f0710",
      dark: "#120307"
    },
    image: "/images/projects/madura-mart.png",
    imageFull: "/images/projects/madura-mart.png",
    live: "#",
    detail: "#"
  },
  {
    title: "B3 Tour",
    role: "Frontend UI + travel booking concept",
    focus: "Travel service landing page",
    proof: "Package layout, consultation CTA, trust sections",
    shortDescription: "Website travel umroh, haji, wisata halal, dan open trip.",
    description:
      "B3 Tour adalah website travel yang menyediakan layanan perjalanan umroh, haji, wisata halal ke berbagai negara, dan open trip. Nama B3 Tour merupakan singkatan dari Berangkat Bersama Bagas Tour.",
    background:
      "Project ini dibuat karena kebutuhan masyarakat terhadap layanan perjalanan tidak hanya terbatas pada umroh saja, tetapi juga mencakup haji, wisata halal, perjalanan keluarga, dan open trip ke berbagai destinasi. B3 Tour dibuat sebagai konsep website travel yang lengkap, profesional, dan mudah dipahami oleh calon pelanggan.",
    philosophy:
      "B3 Tour memiliki arti Berangkat Bersama Bagas Tour. Filosofinya adalah perjalanan yang dilakukan bersama dengan rasa aman, nyaman, terarah, dan berkesan. Tema biru dipilih untuk memberikan kesan kepercayaan, ketenangan, dan profesionalitas, sedangkan aksen emas memberikan kesan premium dan bernilai.",
    benefits:
      "Project ini bertujuan untuk memudahkan calon pelanggan dalam melihat paket perjalanan, jadwal keberangkatan, fasilitas, destinasi, serta melakukan konsultasi sebelum memilih layanan travel. Website ini juga membantu perusahaan terlihat lebih terpercaya dan siap melayani perjalanan ibadah maupun wisata.",
    vision:
      "Menjadi perusahaan travel yang terpercaya dalam menyediakan layanan umroh, haji, wisata halal, dan open trip dengan pelayanan profesional dan pengalaman perjalanan yang berkesan.",
    mission:
      "Menyediakan informasi perjalanan yang jelas, memberikan pilihan paket yang sesuai kebutuhan pelanggan, menjaga kenyamanan dan keamanan perjalanan, serta menghadirkan layanan konsultasi yang mudah diakses secara online.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL"],
    status: "In Progress",
    theme: {
      primary: "#38a7ff",
      secondary: "#d6a84a",
      dark: "#06172f"
    },
    image: "/images/projects/b3-tour.png",
    imageFull: "/images/projects/b3-tour.png",
    live: "#",
    detail: "#"
  },
  {
    title: "NgajiYuk",
    role: "Frontend UI + content platform",
    focus: "Religious event information",
    proof: "Schedule, speaker data, article structure",
    shortDescription: "Website pengajian, jadwal kajian, dan artikel islami.",
    description:
      "Website informasi pengajian yang menampilkan jadwal kajian, data ustadz, artikel islami, dan kegiatan keagamaan dengan nuansa hijau ketupat khas Ramadan.",
    background:
      "Project ini dibuat karena informasi pengajian sering tersebar di banyak tempat seperti grup WhatsApp, poster, atau media sosial, sehingga terkadang sulit ditemukan kembali. NgajiYuk hadir sebagai website yang menyatukan informasi kajian, artikel islami, dan kegiatan keagamaan dalam satu tempat yang rapi dan mudah diakses.",
    philosophy:
      "NgajiYuk membawa filosofi belajar, berbagi, dan bertumbuh dalam ilmu agama. Warna hijau ketupat dipilih karena identik dengan suasana Ramadan, ketenangan, kesucian, dan kebersamaan. Elemen visual Ramadan digunakan untuk memberikan kesan islami yang hangat dan dekat dengan masyarakat.",
    benefits:
      "Website ini bertujuan untuk memudahkan jamaah dalam mencari jadwal pengajian, mengenal pemateri, membaca artikel islami, dan mengikuti kegiatan keagamaan. Project ini juga dapat membantu panitia kajian untuk menyampaikan informasi secara lebih terstruktur.",
    vision:
      "Menjadi media digital yang membantu masyarakat dalam mengakses informasi pengajian dan ilmu keislaman secara mudah, rapi, dan terpercaya.",
    mission:
      "Menyediakan jadwal kajian yang informatif, menghadirkan artikel islami yang bermanfaat, menampilkan data pemateri secara jelas, serta membangun ruang digital yang mendukung kegiatan belajar agama.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Sanity CMS", "Vercel"],
    status: "Local",
    theme: {
      primary: "#2fbf67",
      secondary: "#e5c76a",
      dark: "#061d12"
    },
    image: "/images/projects/ngajiyuk.png",
    imageFull: "/images/projects/ngajiyuk.png",
    live: "#",
    detail: "#"
  },
  {
    title: "Wedlify.id",
    role: "Frontend UI + product catalog",
    focus: "Digital invitation service",
    proof: "Template browsing, demo flow, order concept",
    shortDescription: "Website katalog undangan digital pernikahan.",
    description:
      "Website katalog dan layanan template undangan online untuk memilih desain, menyesuaikan data acara, melihat demo, dan membagikan undangan digital.",
    background:
      "Project ini dibuat karena undangan digital semakin banyak digunakan karena lebih praktis, hemat biaya, mudah dibagikan, dan dapat disesuaikan dengan konsep acara. Wedlify.id hadir sebagai website katalog template undangan online yang memudahkan calon pengantin memilih desain sesuai selera.",
    philosophy:
      "Wedlify.id menggabungkan konsep wedding dan simplify, yaitu membuat proses pembuatan undangan pernikahan menjadi lebih sederhana, indah, dan modern. Tema cream dan pink dipilih untuk menghadirkan kesan romantis, lembut, elegan, dan premium.",
    benefits:
      "Website ini bertujuan untuk membantu calon pengantin memilih undangan digital dengan mudah, melihat demo template, menyesuaikan informasi acara, dan membagikan undangan secara online tanpa proses yang rumit. Project ini juga cocok digunakan sebagai platform bisnis jasa undangan digital.",
    vision:
      "Menjadi platform katalog undangan online yang elegan, mudah digunakan, dan mampu membantu pasangan membuat undangan digital yang berkesan.",
    mission:
      "Menyediakan berbagai pilihan template undangan, memberikan pengalaman pemesanan yang sederhana, menghadirkan tampilan desain yang menarik, serta membantu pengguna membagikan undangan secara praktis dan modern.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Framer Motion", "PostgreSQL"],
    status: "Prototype",
    theme: {
      primary: "#f6c8b6",
      secondary: "#ee7fa4",
      dark: "#2a151c"
    },
    image: "/images/projects/wedlify-id.png",
    imageFull: "/images/projects/wedlify-id.png",
    live: "#",
    detail: "#"
  },
  {
    title: "BGS Store",
    role: "Frontend UI + premium store concept",
    focus: "Apple product storefront",
    proof: "Product categories, promo sections, commerce stack",
    shortDescription: "Website toko gadget dan produk Apple.",
    description:
      "Website toko gadget untuk produk Apple seperti MacBook, iPhone, iPad, Apple Watch, dan aksesoris dengan tema hitam serta aksen ungu yang premium dan futuristik.",
    background:
      "Project ini dibuat karena produk teknologi, khususnya produk Apple, membutuhkan tampilan website yang premium, bersih, dan meyakinkan. BGS Store dirancang sebagai toko gadget online yang menampilkan produk secara elegan, informatif, dan mudah digunakan oleh pelanggan.",
    philosophy:
      "BGS Store membawa konsep premium technology store. Warna hitam melambangkan kesan eksklusif dan profesional, sedangkan warna ungu memberikan nuansa futuristik, kreatif, dan modern. Desainnya dibuat agar sesuai dengan karakter produk Apple yang minimalis dan premium.",
    benefits:
      "Project ini bertujuan untuk menampilkan produk gadget secara rapi, memudahkan pelanggan melihat kategori produk, detail harga, promo, dan proses pembelian. Website ini juga dapat meningkatkan kepercayaan pelanggan terhadap toko karena tampilannya terlihat profesional.",
    vision:
      "Menjadi toko gadget digital yang menghadirkan pengalaman belanja produk teknologi secara modern, premium, dan terpercaya.",
    mission:
      "Menyediakan katalog produk Apple yang informatif, menghadirkan tampilan toko online yang elegan, mendukung transaksi yang aman, serta memberikan pengalaman belanja yang mudah dan nyaman bagi pelanggan.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Prisma", "PostgreSQL", "Midtrans"],
    status: "Private",
    theme: {
      primary: "#b875ff",
      secondary: "#4c168f",
      dark: "#08050f"
    },
    image: "/images/projects/bgs-store.png",
    imageFull: "/images/projects/bgs-store.png",
    live: "#",
    detail: "#"
  },
  {
    title: "B.tech",
    role: "Frontend UI + tech company profile",
    focus: "AI and digital solution brand",
    proof: "Service sections, futuristic identity, motion UI",
    shortDescription: "Website perusahaan teknologi dan solusi AI.",
    description:
      "B.tech adalah website perusahaan teknologi yang berfokus pada solusi berbasis AI, otomasi digital, software development, data intelligence, computer vision, cloud system, dan transformasi digital. Nama B.tech merupakan singkatan dari Bagas Technology.",
    background:
      "Project ini dibuat karena perkembangan teknologi AI semakin cepat dan banyak bisnis mulai membutuhkan solusi digital yang cerdas, otomatis, dan efisien. B.tech dirancang sebagai konsep website perusahaan teknologi modern yang menawarkan layanan berbasis kecerdasan buatan dan inovasi digital.",
    philosophy:
      "B.tech memiliki filosofi teknologi masa depan yang cerdas, kuat, dan visioner. Tema galaxy dengan warna hitam, biru neon, ungu, dan cyan menggambarkan luasnya dunia teknologi, inovasi tanpa batas, serta nuansa futuristik seperti sistem hologram AI. Konsep visualnya terinspirasi dari tampilan teknologi modern seperti interface futuristik dan sistem digital berlapis.",
    benefits:
      "Project ini bertujuan untuk menampilkan identitas perusahaan teknologi yang profesional dan inovatif. Website ini dapat digunakan untuk memperkenalkan layanan AI, software development, otomasi, cloud, data, dan solusi digital kepada calon klien atau perusahaan yang membutuhkan transformasi teknologi.",
    vision:
      "Menjadi perusahaan teknologi yang mampu menghadirkan solusi digital berbasis AI untuk membantu bisnis berkembang lebih cepat, efisien, dan siap menghadapi masa depan.",
    mission:
      "Mengembangkan solusi AI yang bermanfaat, menyediakan layanan software yang sesuai kebutuhan bisnis, membantu perusahaan melakukan otomasi proses kerja, mengolah data menjadi insight yang bernilai, serta menghadirkan teknologi yang mudah digunakan dan berdampak nyata.",
    stack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Framer Motion", "Prisma", "PostgreSQL"],
    status: "Prototype",
    theme: {
      primary: "#1d5cff",
      secondary: "#8b4dff",
      dark: "#040a24"
    },
    image: "/images/projects/b-tech.png",
    imageFull: "/images/projects/b-tech.png",
    live: "#",
    detail: "#"
  }
];

export const journey = [
  "Started learning web development",
  "Built responsive frontend projects",
  "Developed interactive web experiences",
  "Improved modern UI and performance"
];
