import { BookOpen, PenLine, PawPrint, Film, Waves } from "lucide-react";

export const profile = {
  firstName: "B.F Ali",
  lastName: "Zulfiqar",

  // id harus sama dengan kunci di translations.js bagian "hobbies"
  hobbies: [
    { id: "reading", icon: BookOpen },
    { id: "writing", icon: PenLine },
    { id: "husbandry", icon: PawPrint },
    { id: "movies", icon: Film },
    { id: "swimming", icon: Waves },
  ],
};

// Mencari foto di folder src/assets/images/profile/
// Cukup taruh satu foto di sana (JPG, JPEG, PNG, atau WebP), nama file bebas.
const photos = import.meta.glob(
  "../assets/images/profile/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

// Jika folder kosong, nilainya null dan bingkai pengganti yang tampil
export const profilePhoto = Object.values(photos)[0] ?? null;
