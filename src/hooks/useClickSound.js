import { useCallback, useEffect, useRef, useState } from "react";
import clickFile from "../assets/sounds/click.wav";
import { settings } from "../data/settings";

const STORAGE_KEY = "sound";

export default function useClickSound() {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch {
      return true;
    }
  });
  const audioRef = useRef(null);

  // Siapkan audio sekali saja. Belum berbunyi apa pun di sini.
  useEffect(() => {
    const audio = new Audio(clickFile);
    audio.preload = "auto";
    audio.volume = settings.clickVolume;
    audioRef.current = audio;
  }, []);

  const playSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }, []);

  // Dipanggil saat menu diklik
  const play = useCallback(() => {
    if (enabled) playSound();
  }, [enabled, playSound]);

  // Dipanggil saat tombol speaker diklik
  const toggle = useCallback(() => {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      // abaikan jika tidak bisa menyimpan
    }
    if (next) playSound(); // bunyi contoh saat dinyalakan
  }, [enabled, playSound]);

  return { enabled, play, toggle };
}
