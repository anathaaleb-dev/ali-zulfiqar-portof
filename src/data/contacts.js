import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaTiktok,
  FaGithub,
  FaThreads,
} from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

// CARA MENGISI:
//   url    = alamat lengkap profil Anda (diawali https://)
//   handle = tulisan yang tampil di kartu, misalnya @namaakun
// Kosongkan url ('') jika belum ada. Kartunya akan tampil redup.
export const contacts = [
  {
    id: "github",
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/anathaaleb-dev",
    handle: "Ali zulfiqarr",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/anaathaaleb/",
    handle: "anaathaaleb",
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: FaYoutube,
    url: "", // contoh: 'https://www.youtube.com/@namaakun'
    handle: "",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: FaFacebook,
    url: "", // contoh: 'https://www.facebook.com/namaakun'
    handle: "",
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: FaTiktok,
    url: "", // contoh: 'https://www.tiktok.com/@namaakun'
    handle: "",
  },
  {
    id: "gmail",
    name: "Gmail",
    icon: SiGmail,
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=anathaaleb@gmail.com",
    handle: "anathaaleb@gmail.com",
  },
  {
    id: "threads",
    name: "Threads",
    icon: FaThreads,
    url: "", // contoh: 'https://www.threads.net/@namaakun'
    handle: "",
  },
];
