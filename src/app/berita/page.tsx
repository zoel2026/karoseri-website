'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NewsCard from '@/components/NewsCard';

const PLACEHOLDER = 'https://placehold.co/600x400/0a1628/d4a843?text=';

const sampleNews = [
  {
    id: '1',
    title: 'Tren Karoseri Bus 2025: Desain Aerodinamis & Ramah Lingkungan',
    slug: 'tren-karoseri-bus-2025',
    excerpt: 'Industri karoseri bus terus berkembang dengan tren terbaru yang mengutamakan efisiensi bahan bakar, desain aerodinamis, dan material ramah lingkungan.',
    image_url: PLACEHOLDER + 'Berita+1',
    author: 'Tim Indra Karoseri',
    created_at: '2025-12-15T10:00:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
  {
    id: '2',
    title: 'Pentingnya Standar Keselamatan dalam Pembuatan Karoseri Bus',
    slug: 'standar-keselamatan-karoseri-bus',
    excerpt: 'Standar keselamatan merupakan aspek krusial dalam pembuatan karoseri bus. Simak panduan lengkapnya dari para ahli Indra Karoseri.',
    image_url: PLACEHOLDER + 'Berita+2',
    author: 'Tim Indra Karoseri',
    created_at: '2025-11-28T08:30:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
  {
    id: '3',
    title: 'Tips Memilih Karoseri Truk yang Tepat untuk Bisnis Logistik',
    slug: 'tips-memilih-karoseri-truk',
    excerpt: 'Memilih karoseri truk yang tepat sangat penting untuk efisiensi bisnis logistik. Berikut tips lengkap dari para ahli.',
    image_url: PLACEHOLDER + 'Berita+3',
    author: 'Tim Indra Karoseri',
    created_at: '2025-11-10T14:00:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
  {
    id: '4',
    title: 'Inovasi Material Ringan untuk Karoseri: Lebih Kuat & Efisien',
    slug: 'inovasi-material-ringan-karoseri',
    excerpt: 'Penggunaan material ringan seperti aluminium alloy dan komposit semakin populer dalam industri karoseri karena menawarkan kekuatan tinggi dengan bobot lebih ringan.',
    image_url: PLACEHOLDER + 'Berita+4',
    author: 'Tim Indra Karoseri',
    created_at: '2025-10-22T09:15:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
  {
    id: '5',
    title: 'Perawatan Rutin Karoseri Bus agar Lebih Awet',
    slug: 'perawatan-rutin-karoseri-bus',
    excerpt: 'Perawatan rutin sangat penting untuk menjaga kualitas dan memperpanjang usia karoseri bus. Pelajari tips perawatannya di sini.',
    image_url: PLACEHOLDER + 'Berita+5',
    author: 'Tim Indra Karoseri',
    created_at: '2025-10-05T11:45:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
  {
    id: '6',
    title: 'Indra Karoseri Selesaikan 50 Project di Tahun 2024',
    slug: 'indra-karoseri-50-project-2024',
    excerpt: 'Indra Karoseri berhasil menyelesaikan 50 project karoseri di tahun 2024 dengan tingkat kepuasan pelanggan mencapai 98%.',
    image_url: PLACEHOLDER + 'Berita+6',
    author: 'Tim Indra Karoseri',
    created_at: '2024-12-30T16:00:00Z',
    content: '',
    published: true,
    updated_at: '',
  },
];

export default function NewsPage() {
  const featuredNews = sampleNews[0];
  const restNews = sampleNews.slice(1);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-primary via-primary-light to-secondary overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-gold rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold/50 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-gold font-semibold text-sm uppercase tracking-widest">Berita</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Berita & Artikel
              </h1>
              <p className="text-text-light/80 max-w-2xl mx-auto text-lg">
                Informasi terbaru seputar dunia karoseri dan transportasi
              </p>
            </motion.div>
          </div>
        </section>

        {/* News Grid */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Featured News */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-primary mb-6">Berita Utama</h2>
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="lg:col-span-2">
                  <NewsCard {...featuredNews} featured />
                </div>
              </div>
            </div>

            {/* All News */}
            <h2 className="text-2xl font-bold text-primary mb-6">Berita Lainnya</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {restNews.map((news) => (
                <NewsCard key={news.id} {...news} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
