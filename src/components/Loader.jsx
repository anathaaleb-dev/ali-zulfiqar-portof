import { useEffect, useState } from "react";
import Logo from "./Logo";

export default function Loader({ loading }) {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setMounted(false), 600);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-500 ${
        loading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="animate-pulse">
        <Logo className="h-20 w-20" />
      </div>
    </div>
  );
}
