'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const sampleNews = [
  {
    id: '1',
    title: 'Tren Karoseri Bus 2025: Desain Aerodinamis & Ramah Lingkungan',
    content: `Industri karoseri bus terus mengalami perkembangan pesat seiring dengan meningkatnya kebutuhan transportasi yang efisien dan ramah lingkungan. Tahun 2025 membawa berbagai inovasi baru dalam dunia karoseri yang patut diperhatikan.

## Desain Aerodinamis

Desain aerodinamis menjadi fokus utama dalam pengembangan karoseri bus modern. Bentuk bodi yang dirancang dengan aerodinamika yang baik dapat mengurangi hambatan angin hingga 15%, yang berdampak langsung pada efisiensi bahan bakar.

### Material Ringan

Penggunaan material ringan seperti aluminium alloy dan material komposit semakin meluas. Material-material ini tidak hanya lebih ringan tetapi juga memiliki ketahanan yang lebih baik terhadap korosi.

## Teknologi Ramah Lingkungan

Integrasi teknologi ramah lingkungan dalam karoseri bus menjadi tren yang semakin dominan. Mulai dari penggunaan cat berbasis air hingga sistem manajemen energi yang cerdas.

### Sistem Keselamatan Aktif

Bus modern kini dilengkapi dengan berbagai sistem keselamatan aktif seperti Lane Departure Warning System (LDWS), Advanced Emergency Braking System (AEBS), dan kamera 360 derajat.

Indra Karoseri selalu mengikuti perkembangan tren terkini untuk memberikan produk terbaik kepada pelanggan. Dengan pengalaman lebih dari 10 tahun, kami siap mewujudkan karoseri impian Anda.`,
    author: 'Tim Indra Karoseri',
    created_at: '2025-12-15T10:00:00Z',
    image_url: '',
    excerpt: '',
  },
  {
    id: '2',
    title: 'Pentingnya Standar Keselamatan dalam Pembuatan Karoseri Bus',
    content: `Keselamatan penumpang adalah prioritas utama dalam setiap pembuatan karoseri bus. Standar keselamatan yang ketat harus diterapkan di setiap tahap produksi untuk memastikan kendaraan yang aman dan nyaman.

## Standar Regulasi

Setiap karoseri bus harus memenuhi standar regulasi yang ditetapkan oleh pemerintah. Di Indonesia, Kementerian Perhubungan telah menetapkan berbagai persyaratan teknis yang harus dipenuhi.

### Struktur Rangka

Rangka bus harus dirancang dengan kekuatan yang memadai untuk menahan beban dan benturan. Penggunaan material berkualitas tinggi dan teknik pengelasan yang tepat sangat penting.

## Sistem Keselamatan

### Tabung Pemadam Kebakaran
Setiap bus wajib dilengkapi dengan tabung pemadam kebakaran yang mudah dijangkau.

### Pintu Darurat
Pintu darurat dengan mekanisme pembukaan yang mudah sangat penting untuk situasi evakuasi.

### Sabuk Keselamatan
Semua kursi penumpang harus dilengkapi dengan sabuk keselamatan yang berfungsi dengan baik.

## Quality Control

Indra Karoseri menerapkan quality control ketat di setiap tahap produksi untuk memastikan setiap unit memenuhi standar keselamatan tertinggi.`,
    author: 'Tim Indra Karoseri',
    created_at: '2025-11-28T08:30:00Z',
    image_url: '',
    excerpt: '',
  },
  {
    id: '3',
    title: 'Tips Memilih Karoseri Truk yang Tepat untuk Bisnis Logistik',
    content: `Memilih karoseri truk yang tepat adalah keputusan penting yang dapat mempengaruhi efisiensi dan profitabilitas bisnis logistik Anda. Berikut adalah tips lengkap dalam memilih karoseri truk.

## Kenali Kebutuhan Anda

### Jenis Muatan
Pertimbangkan jenis barang yang akan diangkut. Apakah berupa barang umum, cairan, atau barang khusus?

### Kapasitas Angkut
Tentukan kapasitas angkut yang dibutuhkan untuk mengoptimalkan efisiensi operasional.

## Pilih Material yang Tepat

### Baja
Kokoh dan tahan lama, cocok untuk muatan berat.

### Aluminium
Ringan dan tahan karat, cocok untuk muatan ringan hingga sedang.

## Pertimbangkan Kualitas Pengerjaan

Pastikan karoseri dikerjakan oleh tenaga ahli yang berpengalaman dengan quality control yang ketat.

## Garansi dan After Sales

Pilih karoseri yang menawarkan garansi dan layanan after sales yang memadai.

Indra Karoseri menyediakan berbagai pilihan karoseri truk berkualitas dengan garansi 3 tahun.`,
    author: 'Tim Indra Karoseri',
    created_at: '2025-11-10T14:00:00Z',
    image_url: '',
    excerpt: '',
  },
  {
    id: '4',
    title: 'Inovasi Material Ringan untuk Karoseri: Lebih Kuat & Efisien',
    content: `Inovasi material ringan telah membawa revolusi dalam industri karoseri. Material modern menawarkan kombinasi sempurna antara kekuatan tinggi dan bobot ringan.

## Aluminium Alloy

Aluminium alloy menjadi pilihan utama untuk karoseri modern karena:
- Bobot 40% lebih ringan dari baja
- Tahan korosi
- Mudah dibentuk
- Dapat didaur ulang

## Material Komposit

Material komposit seperti fiberglass dan carbon fiber memberikan keunggulan:
- Rasio kekuatan terhadap berat yang sangat baik
- Fleksibilitas desain yang tinggi
- Isolasi termal yang baik
- Ketahanan terhadap cuaca ekstrem

## Dampak pada Efisiensi

Penggunaan material ringan dapat mengurangi konsumsi bahan bakar hingga 10-15% dan meningkatkan kapasitas muatan.

Indra Karoseri terus mengadopsi inovasi material terbaru untuk memberikan produk terbaik kepada pelanggan.`,
    author: 'Tim Indra Karoseri',
    created_at: '2025-10-22T09:15:00Z',
    image_url: '',
    excerpt: '',
  },
  {
    id: '5',
    title: 'Perawatan Rutin Karoseri Bus agar Lebih Awet',
    content: `Perawatan rutin adalah kunci untuk memperpanjang usia karoseri bus dan menjaga performa optimal. Berikut panduan perawatan lengkap dari Indra Karoseri.

## Perawatan Harian

### Pemeriksaan Visual
Lakukan pemeriksaan visual setiap hari sebelum bus dioperasikan. Perhatikan kondisi cat, bodi, dan komponen eksterior lainnya.

### Kebersihan
Jaga kebersihan bodi bus dengan mencucinya secara rutin untuk mencegah korosi dan kerusakan cat.

## Perawatan Mingguan

### Pengecekan Sambungan
Periksa semua sambungan dan baut untuk memastikan tidak ada yang kendor.

### Pelumasan
Lakukan pelumasan pada bagian-bagian yang memerlukan seperti engsel pintu dan sliding door.

## Perawatan Bulanan

### Inspeksi Detail
Lakukan inspeksi detail pada struktur rangka, sambungan las, dan area yang rawan korosi.

### Cat Touch-up
Segera lakukan touch-up pada area cat yang terkelupas untuk mencegah karat.

## Perawatan Tahunan

### Overhaul
Lakukan overhaul menyeluruh setiap tahun untuk memastikan semua komponen dalam kondisi optimal.

Dengan perawatan yang tepat, karoseri bus Anda dapat bertahan hingga 15-20 tahun.`,
    author: 'Tim Indra Karoseri',
    created_at: '2025-10-05T11:45:00Z',
    image_url: '',
    excerpt: '',
  },
  {
    id: '6',
    title: 'Indra Karoseri Selesaikan 50 Project di Tahun 2024',
    content: `Tahun 2024 menjadi tahun yang luar biasa bagi Indra Karoseri. Kami berhasil menyelesaikan 50 project karoseri dengan berbagai jenis kendaraan.

## Capaian Tahun 2024

### 20 Unit Bus
- 10 Bus AKAP Eksekutif
- 5 Bus Pariwisata
- 3 Bus Sekolah
- 2 Mini Bus

### 15 Unit Truk
- 5 Truk Wingbox
- 4 Dump Truck
- 3 Truk Bak
- 3 Truk Tangki

### 15 Kendaraan Khusus
- 5 Mobil Box
- 4 Ambulans
- 3 Mobil Operasional
- 3 Modifikasi Khusus

## Kepuasan Pelanggan

Tingkat kepuasan pelanggan mencapai 98% dengan banyak testimoni positif dari berbagai instansi dan perusahaan.

## Rencana 2025

Tahun 2025 kami menargetkan 60+ project dengan peningkatan kapasitas produksi dan pengembangan layanan baru.

Terima kasih atas kepercayaan yang telah diberikan kepada Indra Karoseri.`,
    author: 'Tim Indra Karoseri',
    created_at: '2024-12-30T16:00:00Z',
    image_url: '',
    excerpt: '',
  },
];

export default function NewsDetailPage() {
  const params = useParams();
  const [article, setArticle] = useState<(typeof sampleNews)[0] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = sampleNews.find((n) => n.id === params.id);
    setArticle(found || null);
    setLoading(false);
  }, [params.id]);

  if (loading) return null;
  if (!article) return notFound();

  const date = new Date(article.created_at).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  // Simple markdown-like rendering for content
  const renderContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('## ')) {
        return <h2 key={i} className="text-xl font-bold text-primary mt-8 mb-4">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={i} className="text-lg font-bold text-primary mt-6 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="text-gray-600 ml-4 list-disc mb-1">{line.replace('- ', '')}</li>;
      }
      if (line.trim() === '') {
        return <div key={i} className="h-2" />;
      }
      return <p key={i} className="text-gray-600 leading-relaxed mb-2">{line}</p>;
    });
  };

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary-light to-secondary overflow-hidden">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Link href="/berita" className="inline-flex items-center gap-1 text-gold hover:text-gold-light transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Kembali ke Berita</span>
              </Link>
              <div className="flex items-center gap-4 text-xs text-gold/70 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5" />
                  {article.author}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="prose max-w-none"
            >
              <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-md">
                {article.image_url && (
                  <img src={article.image_url} alt={article.title} className="w-full rounded-xl mb-8" />
                )}
                {renderContent(article.content)}
              </div>
            </motion.article>

            {/* Share */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-400 mb-4">Bagikan artikel ini</p>
              <div className="flex justify-center gap-3">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-light transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-primary text-white text-sm rounded-lg hover:bg-primary-light transition-colors"
                >
                  Twitter
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(article.title + ' - ' + (typeof window !== 'undefined' ? window.location.href : ''))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
