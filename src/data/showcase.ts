export type ShowcaseCategory =
  | "all"
  | "video"
  | "cover"
  | "flyer"
  | "carousel"
  | "analytics";

export type ShowcaseItem = {
  id: string;
  type: "video" | "image";
  category: Exclude<ShowcaseCategory, "all">;
  src: string;
  poster?: string;
  slides?: string[];
  animated?: boolean;
  aspect?: "portrait" | "square" | "wide";
  client: string;
  title: {
    id: string;
    en: string;
  };
  tag: {
    id: string;
    en: string;
  };
};

const materialItems: ShowcaseItem[] = [
  {
    id: "reel-hl-goat",
    type: "video",
    category: "video",
    src: "/assets/videos/reels/HL-GOAT.mp4",
    poster: "/assets/gallery/posters/hl-goat.webp",
    aspect: "portrait",
    client: "RK Group Property",
    title: { id: "Kebersamaan Tim RK Group", en: "RK Group Team Reel" },
    tag: { id: "Video Reels", en: "Video Reel" },
  },
  {
    id: "reel-alzafa3-tanahkavling",
    type: "video",
    category: "video",
    src: "/assets/videos/reels/alzafa3-tanahkavling.mp4",
    poster: "/assets/gallery/posters/alzafa3-tanahkavling.webp",
    aspect: "portrait",
    client: "Alzafa Residence Tahap 3",
    title: { id: "Promo Tanah Kavling", en: "Land Plot Promotion" },
    tag: { id: "Video Reels", en: "Video Reel" },
  },
  {
    id: "reel-alzafa3-tarik",
    type: "video",
    category: "video",
    src: "/assets/videos/reels/alzafa3-tarik.mp4",
    poster: "/assets/gallery/posters/alzafa3-tarik.webp",
    aspect: "portrait",
    client: "Alzafa Residence Tahap 3",
    title: { id: "Tarik Promo Besar Alzafa 3", en: "Alzafa 3 Big Promotion" },
    tag: { id: "Video Reels", en: "Video Reel" },
  },
  {
    id: "reel-bir2-modal100rb",
    type: "video",
    category: "video",
    src: "/assets/videos/reels/bir2-modal100rb.mp4",
    poster: "/assets/gallery/posters/bir2-modal100rb.webp",
    aspect: "portrait",
    client: "Bukit Intan Residence 2",
    title: { id: "Rumah Subsidi Modal 100 Ribu", en: "Rp100K Down Payment for a Subsidized Home" },
    tag: { id: "Video Reels", en: "Video Reel" },
  },
  ...[
    ["alzafa3-artimerdeka", "Promo Kemerdekaan Alzafa 3", "Alzafa 3 Independence Day Offer", "Alzafa Residence Tahap 3"],
    ["avana-mannequin", "Mannequin Challenge Avana", "Avana Mannequin Challenge", "Avana Hills Palembang"],
    ["bir4-sogokduit", "Tanya Alamat, Bukan Tarifnya", "Ask the Address, Not the Price", "Bukit Intan Residence 4"],
  ].map(([id, titleId, titleEn, client]) => ({
    id: `cover-${id.toLowerCase().replaceAll(" ", "-")}`,
    type: "image" as const,
    category: "cover" as const,
    src: `/assets/gallery/covers/${id}.png`,
    aspect: "portrait" as const,
    client,
    title: { id: titleId, en: titleEn },
    tag: { id: "Desain Cover", en: "Cover Design" },
  })),
  ...[
    {
      id: "eltech-cctv-promotion-carousel",
      title: { id: "Kampanye Paket CCTV", en: "CCTV Package Campaign" },
      client: "CV Eltech Sriwijaya Abadi",
      slides: [
        "/assets/gallery/eltech/cctv-package-ahd.png",
        "/assets/gallery/eltech/cctv-package-hikvision-red.png",
        "/assets/gallery/eltech/cctv-package-hikvision-blue.png",
      ],
      aspect: "square" as const,
    },
    {
      id: "eltech-product-catalog-carousel",
      title: { id: "Katalog Produk CCTV & Aksesori", en: "CCTV & Accessories Catalog" },
      client: "CV Eltech Sriwijaya Abadi",
      slides: [
        "/assets/gallery/eltech/catalog-cables-micro-sd.png",
        "/assets/gallery/eltech/catalog-lan-bnc-accessories.png",
        "/assets/gallery/eltech/catalog-cameras-power-adapters.png",
      ],
      aspect: "wide" as const,
    },
    {
      id: "alzafa3-social-carousel",
      title: { id: "Carousel Edukasi & Promo Alzafa 3", en: "Alzafa 3 Campaign Carousel" },
      client: "Alzafa Residence Tahap 3",
      slides: Array.from({ length: 5 }, (_, index) => `/assets/gallery/carousel/Alzafa-3/${index + 1}.jpg`),
    },
    {
      id: "bir2-social-carousel",
      title: { id: "Carousel Rumah Subsidi BIR2", en: "BIR2 Affordable Homes Carousel" },
      client: "Bukit Intan Residence 2",
      slides: Array.from({ length: 5 }, (_, index) => `/assets/gallery/carousel/BIR2/wm (${index + 1}).jpg`),
    },
    {
      id: "bir4-social-carousel",
      title: { id: "Carousel Rumah Subsidi BIR4", en: "BIR4 Affordable Homes Carousel" },
      client: "Bukit Intan Residence 4",
      slides: Array.from({ length: 5 }, (_, index) => `/assets/gallery/carousel/BIR4/crsl-bir4-${index + 1}.jpg`),
    },
  ].map(({ id, title, client, slides, aspect }) => ({
    id,
    type: "image" as const,
    category: "carousel" as const,
    src: slides[0],
    slides,
    aspect: aspect ?? ("portrait" as const),
    client,
    title,
    tag: { id: `${slides.length} Slide Carousel`, en: `${slides.length}-Slide Carousel` },
  })),
  ...[
    ["adha2026-v1.jpg", "Ucapan Iduladha 1447 H — Versi 1", "Eid al-Adha 1447 AH Greeting — V1", "RK Group Property"],
    ["adha2026-v2.jpg", "Ucapan Iduladha 1447 H — Versi 2", "Eid al-Adha 1447 AH Greeting — V2", "RK Group Property"],
    ["alzafa-cetak (P).jpg", "Flyer Cetak Alzafa Residence Tahap 3", "Alzafa Residence Phase 3 Print Flyer", "Alzafa Residence Tahap 3"],
    ["Alzafa3-81merdeka.jpg", "Promo Kemerdekaan Alzafa 3", "Alzafa 3 Independence Day Offer", "Alzafa Residence Tahap 3"],
    ["avam-9gift-aug.jpg", "Promo Hadiah Avana", "Avana Gift Promotion", "Avana Hills Palembang"],
    ["avam-choice-aug-foot-blue.jpg", "Pilih Hunian Avana", "Choose Your Avana Home", "Avana Hills Palembang"],
    ["banner-bir2-belakang (1.75x2).jpg", "Banner Bukit Intan Residence 2", "Bukit Intan Residence 2 Banner", "Bukit Intan Residence 2"],
    ["buat-capcut.jpg", "Promo Bukit Intan Residence 2 Tahap 2", "BIR2 Phase 2 Promotion", "Bukit Intan Residence 2"],
    ["flyer-libur-ammaia.jpg", "Informasi Libur The Ammaia Hills", "The Ammaia Hills Holiday Notice", "The Ammaia Hills"],
    ["simple-ads.jpg", "Promo Alzafa Residence Tahap 3", "Alzafa Residence Phase 3 Offer", "Alzafa Residence Tahap 3"],
  ].map(([file, titleId, titleEn, client]) => ({
    id: `flyer-${file.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`,
    type: "image" as const,
    category: "flyer" as const,
    src: `/assets/gallery/flyers/${file}`,
    aspect: file.includes("banner") ? ("wide" as const) : ("portrait" as const),
    client,
    title: { id: titleId, en: titleEn },
    tag: { id: "Flyer & Materi Promosi", en: "Flyer & Promotion" },
  })),
  {
    id: "eltech-storefront",
    type: "image",
    category: "analytics",
    src: "/assets/gallery/eltech/rumah-elektronik-storefront.png",
    aspect: "wide",
    client: "CV Eltech Sriwijaya Abadi",
    title: { id: "Tampilan Toko Marketplace", en: "Marketplace Storefront" },
    tag: { id: "Operasional E-Commerce", en: "E-Commerce Operations" },
  },
  {
    id: "eltech-store-performance",
    type: "image",
    category: "analytics",
    src: "/assets/gallery/eltech/store-performance-funnel.webp",
    aspect: "wide",
    animated: true,
    client: "CV Eltech Sriwijaya Abadi",
    title: { id: "Performa & Funnel Toko", en: "Store Performance & Funnel" },
    tag: { id: "Dashboard Toko", en: "Store Dashboard" },
  },
  {
    id: "eltech-sales-dashboard",
    type: "image",
    category: "analytics",
    src: "/assets/gallery/eltech/store-sales-dashboard.png",
    aspect: "wide",
    client: "CV Eltech Sriwijaya Abadi",
    title: { id: "Dashboard Penjualan", en: "Sales Dashboard" },
    tag: { id: "Analitik Penjualan", en: "Sales Analytics" },
  },
];

export const showcaseItems: ShowcaseItem[] = [
  ...materialItems,
  {
    id: "video-walkthrough-avana",
    type: "video",
    category: "video",
    src: "/assets/videos/real-estate-walkthrough.mp4",
    poster: "/assets/gallery/posters/avana-walkthrough.webp",
    aspect: "portrait",
    client: "RK Group Property",
    title: {
      id: "House Tour & Cinematic Walkthrough",
      en: "House Tour & Cinematic Walkthrough",
    },
    tag: {
      id: "Video Reels 9:16",
      en: "9:16 Video Reels",
    },
  },
  {
    id: "avana-1m-hook",
    type: "image",
    category: "cover",
    src: "/assets/images/avana-1m-aja.png",
    aspect: "portrait",
    client: "Avana Hills Palembang",
    title: {
      id: "Cluster Mewah 1M-an — Ad Hook",
      en: "1M Luxury Cluster — Ad Hook",
    },
    tag: {
      id: " Kampanye Properti",
      en: "Property Campaign",
    },
  },
  {
    id: "avana-cinematic-poster",
    type: "image",
    category: "cover",
    src: "/assets/images/cine-avan-100826.png",
    aspect: "portrait",
    client: "Avana Hills Palembang",
    title: {
      id: "Rumah Idaman Masa Kini",
      en: "Modern Dream Residence",
    },
    tag: {
      id: "Key Visual",
      en: "Key Visual",
    },
  },
  {
    id: "ammaia-cinematic-cover",
    type: "image",
    category: "cover",
    src: "/assets/images/ammaia-cine.png",
    aspect: "portrait",
    client: "The Ammaia Hills",
    title: {
      id: "Where Nature Meets Comfort",
      en: "Where Nature Meets Comfort",
    },
    tag: {
      id: "Cinematic Cover",
      en: "Cinematic Cover",
    },
  },
  {
    id: "ammaia-call-me",
    type: "image",
    category: "cover",
    src: "/assets/images/ammaia-callme.png",
    aspect: "portrait",
    client: "The Ammaia Hills",
    title: {
      id: "So, Call Me Maybe — Lead Gen",
      en: "So, Call Me Maybe — Lead Gen",
    },
    tag: {
      id: "Meta Ads Creative",
      en: "Meta Ads Creative",
    },
  },
  {
    id: "ammaia-secret-promo",
    type: "image",
    category: "cover",
    src: "/assets/images/ammaia-pesansekalilihat.png",
    aspect: "portrait",
    client: "The Ammaia Hills",
    title: {
      id: "Pesan Rahasia Promo Bulan Depan",
      en: "Secret Next-Month Promo Hook",
    },
    tag: {
      id: "Interactive Hook",
      en: "Interactive Hook",
    },
  },
  {
    id: "alzafa-subsidi-komersil",
    type: "image",
    category: "cover",
    src: "/assets/images/alzafa3-udahgila.png",
    aspect: "portrait",
    client: "Alzafa Residence Tahap 3",
    title: {
      id: "Rumah Subsidi Rasa Komersil",
      en: "Commercial-Grade Subsidized Home",
    },
    tag: {
      id: "High-CTR Ad",
      en: "High-CTR Ad",
    },
  },
  {
    id: "rk-tarik-promo",
    type: "image",
    category: "cover",
    src: "/assets/images/alzafa3-tarik.png",
    aspect: "portrait",
    client: "RK Group Property",
    title: {
      id: "Tarik Promo Besar Kemerdekaan",
      en: "Independence Day Mega Promo",
    },
    tag: {
      id: "Seasonal Campaign",
      en: "Seasonal Campaign",
    },
  },
  {
    id: "rk-jangan-flexing",
    type: "image",
    category: "cover",
    src: "/assets/images/flexing.png",
    aspect: "portrait",
    client: "RK Group Property",
    title: {
      id: "Jangan Flexing Kalo Belum Lihat Ini",
      en: "Don't Flex Before Seeing This",
    },
    tag: {
      id: "Reels Thumbnail",
      en: "Reels Thumbnail",
    },
  },
  {
    id: "viral-yang-difoto-kalah",
    type: "image",
    category: "cover",
    src: "/assets/images/bir2-fotokalah.png",
    aspect: "portrait",
    client: "Bukit Intan Residence 2",
    title: {
      id: "Challenge: Yang Difoto Kalah!",
      en: "Challenge: Caught on Camera Loses!",
    },
    tag: {
      id: "Konten Viral",
      en: "Viral Content",
    },
  },
  {
    id: "proof-avana-dashboard",
    type: "image",
    category: "analytics",
    src: "/assets/images/dashboard-avana.jpg",
    aspect: "portrait",
    client: "Meta Ads — Avana Hills",
    title: {
      id: "168 Prospek WA @ Rp 3.420 CPR",
      en: "168 WA Leads @ Rp 3,420 CPR",
    },
    tag: {
      id: "Performa Iklan",
      en: "Ad Performance",
    },
  },
  {
    id: "proof-ammaia-dashboard",
    type: "image",
    category: "analytics",
    src: "/assets/images/dashboard-ammaia.jpg",
    aspect: "portrait",
    client: "Meta Ads — Ammaia Ecoforest",
    title: {
      id: "342 Leads & 3.92% CTR",
      en: "342 Leads & 3.92% CTR",
    },
    tag: {
      id: "Performa Iklan",
      en: "Ad Performance",
    },
  },
  {
    id: "proof-alzafa-dashboard",
    type: "image",
    category: "analytics",
    src: "/assets/images/dashboard-alzafa.jpg",
    aspect: "portrait",
    client: "Meta Ads — Alzafa 3",
    title: {
      id: "680+ Qualified Leads @ Rp 2.850",
      en: "680+ Qualified Leads @ Rp 2,850",
    },
    tag: {
      id: "Scaling Funnel",
      en: "Scaling Funnel",
    },
  },
  {
    id: "proof-meta-ads-manager",
    type: "image",
    category: "analytics",
    src: "/assets/images/meta-dashboard-2.jpg",
    aspect: "wide",
    client: "Meta Ads Manager",
    title: {
      id: "Dashboard Kampanye Aktif — CPC Rp 336",
      en: "Live Campaign Dashboard — Rp 336 CPC",
    },
    tag: {
      id: "Ads Manager",
      en: "Ads Manager",
    },
  },
  {
    id: "proof-gtm-tags",
    type: "image",
    category: "analytics",
    src: "/assets/images/meta-dashboard-1.jpg",
    aspect: "wide",
    client: "Google Tag Manager",
    title: {
      id: "Arsitektur Tag GA4 & Meta Pixel",
      en: "GA4 & Meta Pixel Tag Architecture",
    },
    tag: {
      id: "GTM Tracking",
      en: "GTM Tracking",
    },
  },
  {
    id: "proof-gtm-triggers",
    type: "image",
    category: "analytics",
    src: "/assets/images/meta-analytics-2.jpg",
    aspect: "wide",
    client: "Google Tag Manager",
    title: {
      id: "Custom Regex Triggers — WhatsApp Funnel",
      en: "Custom Regex Triggers — WhatsApp Funnel",
    },
    tag: {
      id: "Event Attribution",
      en: "Event Attribution",
    },
  },
  {
    id: "proof-gtm-variables",
    type: "image",
    category: "analytics",
    src: "/assets/images/meta-analytics-1.jpg",
    aspect: "wide",
    client: "Google Tag Manager",
    title: {
      id: "Data Layer Variables Configuration",
      en: "Data Layer Variables Configuration",
    },
    tag: {
      id: "Data Layer",
      en: "Data Layer",
    },
  },
];
