export interface GalleryItem {
  id: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
}

export interface TrustPoint {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface LocationArea {
  name: string;
  description: string;
}

export const WHATSAPP_NUMBER = "6281234567890";

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const heroContent = {
  title: "Satu Gorden Bisa Mengubah Suasana Rumah",
  subtitle: "Lihat langsung hasil pemasangan gorden kami di rumah pelanggan. Geser untuk melihat perbedaannya.",
  ctaText: "Konsultasi Gratis via WhatsApp",
  ctaSubtext: "Respon cepat dalam 5-10 menit saat jam kerja.",
  heroBeforeSrc: "/images/hero_before.jpg",
  heroAfterSrc: "/images/hero_after.jpg",
  heroBeforeAlt: "Ruang tamu yang sama namun tanpa gorden, terlihat lebih dingin dan kurang privasi, grayscale",
  heroAfterAlt: "Ruang tamu modern yang hangat dengan gorden beige terpasang rapi dan pencahayaan lembut",
};

export const trustPoints: TrustPoint[] = [
  {
    icon: "straighten",
    title: "Pemasangan Rapi",
    description: "Detail pengerjaan presisi",
  },
  {
    icon: "home",
    title: "Sesuai Ruangan",
    description: "Harmonis dengan interior",
  },
  {
    icon: "forum",
    title: "Konsultasi Gratis",
    description: "Tanya jawab tanpa biaya",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "kamar-tidur",
    beforeSrc: "/images/gallery1_before.png",
    afterSrc: "/images/gallery1_after.png",
    beforeAlt: "Kamar tidur anak tanpa gorden, dinding terlihat kosong",
    afterAlt: "Kamar tidur anak dengan gorden warna pastel lembut",
    title: "Kamar Tidur - Soft Beige",
  },
  {
    id: "ruang-makan",
    beforeSrc: "/images/gallery2_before.jpg",
    afterSrc: "/images/gallery2_after.jpg",
    beforeAlt: "Ruang makan kosong tanpa gorden vitrase",
    afterAlt: "Ruang makan elegan dengan gorden vitrase putih transparan",
    title: "Ruang Makan - Vitrase Putih",
  },
  {
    id: "ruang-kerja",
    beforeSrc: "/images/gallery3_before.jpg",
    afterSrc: "/images/gallery3_after.jpg",
    beforeAlt: "Ruang kerja silau cahaya matahari tanpa gorden blackout",
    afterAlt: "Ruang kerja minimalis dengan gorden blackout abu-abu",
    title: "Ruang Kerja - Blackout Grey",
  },
];

export const whyItWorksPoints: string[] = [
  "Disesuaikan dengan ukuran dan cahaya ruangan spesifik Anda.",
  "Dibantu pemilihan bahan dan model yang paling pas dengan furniture.",
  "Ada gambaran hasil dan estimasi sebelum proses pemasangan.",
];

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: "Konsultasi via WhatsApp",
    description: "Diskusikan kebutuhan dan kirim foto jendela Anda.",
  },
  {
    number: 2,
    title: "Survei & Pengukuran",
    description: "Tim kami datang untuk mengukur detail presisi.",
  },
  {
    number: 3,
    title: "Produksi & Pasang",
    description: "Gorden dijahit rapi dan dipasang di rumah Anda.",
  },
];

export const testimonial: Testimonial = {
  quote: "Hasilnya sesuai bayangan, rapi, dan rumah jadi lebih nyaman. Anak-anak jadi betah main di ruang tengah.",
  author: "IBU RINA, JAKARTA SELATAN",
};

export const finalCTAContent = {
  title: "Masih Bingung Pilih Gorden?",
  subtitle: "Kami bantu dari awal sampai terpasang rapi.",
  buttonText: "Konsultasi Gratis Sekarang",
};

export const locationContent = {
  title: "Melayani Area Tasikmalaya",
  subtitle: "Kami melayani pemasangan gorden untuk wilayah Tasikmalaya dan sekitarnya.",
  areas: [
    { name: "Tasikmalaya Kota", description: "Pusat kota dan sekitarnya" },
    { name: "Tasikmalaya Selatan", description: "Cipatujah, Karangnunggal" },
    { name: "Tasikmalaya Utara", description: "Rajapolah, Jamanis" },
    { name: "Tasikmalaya Timur", description: "Cibeureum, Cihideung" },
    { name: "Tasikmalaya Barat", description: "Parungponteng, Sodonghilir" },
    { name: "Kab. Ciamis", description: "Banjar, Pangandaran" },
  ] as LocationArea[],
  address: "Jl. Sutisna Senjaya No. 123, Tasikmalaya, Jawa Barat",
  phone: "+62 812-3456-7890",
  mapCoordinates: {
    lat: -7.3273,
    lng: 108.2208,
  },
};
