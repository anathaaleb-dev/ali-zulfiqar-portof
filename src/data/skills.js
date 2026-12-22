import { SiPython, SiDjango, SiJavascript, SiReact } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

// id harus sama dengan kunci di translations.js → skills.items
// category harus sama dengan kunci di translations.js → skills.categories
export const skills = [
  { id: "python", name: "Python", category: "language", icon: SiPython },
  { id: "django", name: "Django", category: "backend", icon: SiDjango },
  {
    id: "javascript",
    name: "JavaScript",
    category: "language",
    icon: SiJavascript,
  },
  { id: "react", name: "React.js", category: "frontend", icon: SiReact },
  { id: "html", name: "HTML", category: "web", icon: FaHtml5 },
  { id: "css", name: "CSS", category: "web", icon: FaCss3Alt },
];
