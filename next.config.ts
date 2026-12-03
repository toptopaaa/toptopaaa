import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Situs dibuat sebagai file statis di folder out/. Tidak perlu server atau database.
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Export statis tidak punya server gambar. Gambar sudah dalam WebP, jadi dipakai apa adanya.
    unoptimized: true,
  },
};

export default nextConfig;
