import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

// Isinya sama dengan beranda. SectionScroll menggulir ke bagian yang sesuai setelah halaman terbuka.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
