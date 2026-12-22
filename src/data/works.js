import { PenLine, Code, Video, Palette, Award } from "lucide-react";

// Lima kategori karya. id harus sama dengan kunci di translations.js → works.categories
export const categories = [
  { id: "writing", labelKey: "works.categories.writing", icon: PenLine },
  { id: "web", labelKey: "works.categories.web", icon: Code },
  { id: "video", labelKey: "works.categories.video", icon: Video },
  { id: "design", labelKey: "works.categories.design", icon: Palette },
  {
    id: "certificates",
    labelKey: "works.categories.certificates",
    icon: Award,
  },
];

// Mencari gambar di folder src/assets/images/works/ dan src/assets/images/certificates/
const images = import.meta.glob(
  "../assets/images/{works,certificates}/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

// Mengubah nama file (misalnya 'situs-saya.png') menjadi gambar yang siap tampil
function findImage(fileName) {
  if (!fileName) return null;
  const path = Object.keys(images).find((p) => p.endsWith("/" + fileName));
  return path ? images[path] : null;
}

// ============================================================
// DAFTAR KARYA — TAMBAHKAN KARYA BARU DI SINI
// ============================================================
const rawWorks = [
  {
    id: "digital-identity",
    category: "web",
    title: {
      id: "Digital Identity AnaaThaalebID",
      en: "Digital Identity of AnaaThaalebID",
    },
    description: {
      id: "Situs identitas digital pribadi Sederhana yang dibangun dengan HTML,Java Script dan Tailwind CSS.",
      en: "A personal digital identity website built with HTML,Java Script and Tailwind CSS.",
    },
    year: "2026",
    thumbnail: "digital-identity.png",
    url: "https://digital-identity-of-ali-zulfiqar.vercel.app/",
  },
  {
    id: "habitly",
    category: "web",
    title: "Habitly",
    description: {
      id: "Aplikasi habit tracker untuk membangun kebiasaan baik dan memantau perkembangan diri. Dibuat dengan React.js, HTML, CSS, JavaScript, dan sistem akun.",
      en: "A habit tracker to build good habits and track personal progress. Built with React.js, HTML, CSS, JavaScript, and an account system.",
    },
    thumbnail: "Habitly.png",
    url: "https://app-habitly.vercel.app",
  },
  {
    id: "mcu-voting",
    category: "web",
    title: "MCU Hero Voting",
    description: {
      id: "Game voting karakter MCU favorit. Pengunjung memilih hingga 7 kali untuk membuka pemenang dan persentase hasil. Dibuat dengan HTML, CSS, dan JavaScript.",
      en: "A voting game for favorite MCU heroes. Visitors vote up to 7 times to reveal the winner and result percentages. Built with HTML, CSS, and JavaScript.",
    },
    thumbnail: "mcu-voting.png",
    url: "https://voting-mcu-game.vercel.app/",
  },
  {
    id: "product-explorer",
    category: "web",
    title: "HSI Product Explorer",
    description: {
      id: "Demo pembelajaran Coders Club HSI Boarding School: menampilkan data produk dari API publik dengan JavaScript, lengkap dengan pencarian, filter kategori, dan pengurutan.",
      en: "A learning demo from the HSI Boarding School Coders Club: shows product data from a public API using JavaScript, with search, category filter, and sorting.",
    },
    thumbnail: "product-explorer.png",
    url: "https://hsiproductexplorer.vercel.app/",
  },
  {
    id: "Recipe-Finder", // nama unik, tanpa spasi
    category: "web", // tetap 'web' untuk karya website
    title: {
      id: "Finder Resep Makanan",
      en: "Recipe Finder",
    },
    description: {
      id: "Finder resep makanan berbasis web.",
      en: "A web-based recipe finder.",
    },
    year: "2026",
    thumbnail: "recipe-finder.png", // file di src/assets/images/works/
    url: "https://skl-2favorite-food.vercel.app/", // boleh dikosongkan jika belum ada
  },
  {
    id: "student-management",
    category: "web",
    title: "HSI Student Management",
    description: {
      id: "Aplikasi pengelolaan data siswa: tambah siswa dan nilai, lihat rata-rata, nilai tertinggi dan terendah, serta jumlah siswa yang lulus.",
      en: "A student records app: add students and scores, then see the average, highest and lowest scores, and how many students passed.",
    },
    thumbnail: "student-management.png",
    url: "https://studen-tmanagement.vercel.app/",
  },
  {
    id: "dashboard-kantin",
    category: "web",
    title: "Dashboard Kantin HSI-BS",
    description: {
      id: "Dashboard penjualan kantin HSI Boarding School untuk memantau omzet harian, item terjual, transaksi, produk, dan promo mingguan, lengkap dengan mode gelap.",
      en: "A sales dashboard for the HSI Boarding School canteen to track daily revenue, items sold, transactions, products, and weekly promos, with a dark mode.",
    },
    thumbnail: "dashboard-kantin.png",
    url: "https://dashbord-kantin.vercel.app/",
  },
  {
    id: "sertifikat-contoh",
    category: "certificates",
    title: {
      id: "NAMA SERTIFIKAT DI SINI",
      en: "CERTIFICATE NAME HERE",
    },
    description: {
      id: "Diselenggarakan oleh NAMA PENYELENGGARA.",
      en: "Issued by ORGANIZER NAME.",
    },
    year: "2026",
    thumbnail: "sertifikat-coders-club.jpg",
    url: "",
  },
    {
    id: "video-pertama",
    category: "video",
    title: {
      id: "JUDUL VIDEO DI SINI",
      en: "VIDEO TITLE HERE",
    },
    description: {
      id: "Satu kalimat tentang isi video.",
      en: "One sentence about the video.",
    },
    year: "2026",
    thumbnail: "video-pertama.jpg",
    url: "https://www.youtube.com/watch?v=ID_VIDEO",
  },
];

// Jangan diubah: bagian ini yang memasangkan nama file dengan gambarnya
export const works = rawWorks.map((work) => ({
  ...work,
  thumbnail: findImage(work.thumbnail),
}));
