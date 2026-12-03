"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// URL seperti /work memakai isi beranda, lalu halaman menggulir ke bagian yang sesuai.
const SECTION_PATHS = ["work", "services", "toolkit", "contact"];

function scrollToSection(pathname: string) {
  const id = pathname.replace(/^\//, "");
  if (!SECTION_PATHS.includes(id)) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

export function SectionScroll() {
  const pathname = usePathname();

  // Saat berpindah halaman lewat menu, atau saat URL section dibuka langsung.
  useEffect(() => {
    scrollToSection(pathname);
  }, [pathname]);

  // Saat menu diklik di halaman yang sama, pathname tidak berubah, jadi ditangani di sini.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a");
      if (!anchor || anchor.origin !== window.location.origin) return;
      // Hanya link path biasa (misalnya /work), bukan link hash seperti #main.
      if (anchor.getAttribute("href") !== anchor.pathname) return;
      if (anchor.pathname !== window.location.pathname) return;

      scrollToSection(anchor.pathname);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
