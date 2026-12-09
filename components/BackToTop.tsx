"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Masqué tout en bas : il recouvrirait le pied de page
    const onScroll = () => {
      const left =
        document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      setShow(window.scrollY > 900 && left > 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-5 right-5 z-40 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 hover:bg-fg hover:ring-2 hover:ring-white ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      Haut de page
    </button>
  );
}
