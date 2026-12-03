// Daftar karya portofolio. Semua project ditulis di file ini.
// Untuk menambah project: salin satu object, ubah isinya, lalu taruh gambar cover di public/work/.
// Kolom yang dikosongkan ("") atau array kosong akan disembunyikan otomatis di halaman project.

export type ProcessStep = {
  title: string;
  body: string;
};

export type ImageAsset = {
  path: string;
  url: string;
  width: number;
  height: number;
  alt: string;
};

// Blok konten seperti Behance: gambar tunggal, grid foto, atau teks.
export type Block =
  | { id: string; type: "image"; asset: ImageAsset; caption: string }
  | { id: string; type: "grid"; items: ImageAsset[] }
  | { id: string; type: "text"; text: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  role: string;
  summary: string;
  deliverables: string[];
  process: ProcessStep[];
  result: string;
  blocks: Block[];
  coverUrl: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  // Format YYYY-MM-DD. Dipakai untuk tanggal di sitemap.
  updatedAt: string;
};

// TODO pemilik: judul, kategori, dan slug di bawah diambil dari nama file gambar.
// Isi client, year, role, summary, deliverables, dan alt text, lalu cek ulang judul dan kategori.
export const projects: readonly Project[] = [
  {
    slug: "brand-identity-project",
    title: "Brand Identity Project",
    client: "",
    year: "",
    category: "Brand Identity",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/brand-identity-project.webp",
    coverAlt: "Brand Identity Project cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
  {
    slug: "canva-template-kit",
    title: "Canva Template Kit",
    client: "",
    year: "",
    category: "Canva Template Design",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/canva-template-kit.webp",
    coverAlt: "Canva Template Kit cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
  {
    slug: "lanbulan-online-creative-content",
    title: "Lanbulan Online Creative Content",
    client: "",
    year: "",
    category: "Creative Content",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/lanbulan-online-creative-content.webp",
    coverAlt: "Lanbulan Online Creative Content cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
  {
    slug: "logo-design-project",
    title: "Logo Design Project",
    client: "",
    year: "",
    category: "Logo Design",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/logo-design-project.webp",
    coverAlt: "Logo Design Project cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
  {
    slug: "marketing-collateral-set",
    title: "Marketing Collateral Set",
    client: "",
    year: "",
    category: "Marketing Collateral",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/marketing-collateral-set.webp",
    coverAlt: "Marketing Collateral Set cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
  {
    slug: "social-media-campaign-system",
    title: "Social Media Campaign System",
    client: "",
    year: "",
    category: "Social Media Design",
    role: "",
    summary: "",
    deliverables: [],
    process: [],
    result: "",
    blocks: [],
    coverUrl: "/work/social-media-campaign-system.webp",
    coverAlt: "Social Media Campaign System cover",
    coverWidth: 1600,
    coverHeight: 1200,
    updatedAt: "2026-11-30",
  },
];
