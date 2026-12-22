import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";

export default function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage harus dipakai di dalam LanguageProvider");
  }
  return ctx;
}
