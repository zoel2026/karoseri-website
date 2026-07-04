'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Lightbox, { GalleryGrid } from '@/components/GallerySection';

// Sample gallery data
const PLACEHOLDER = 'https://placehold.co/600x400/0a1628/d4a843?text=';

const sampleImages = [
  { id: '1', title: 'Bus AKAP Eksekutif', description: 'Bus AKAP dengan konfigurasi 54 kursi eksekutif', image_url: PLACEHOLDER + 'Bus+AKAP+Eksekutif', category: 'Bus' },
  { id: '2', title: 'Bus Pariwisata', description: 'Bus pariwisata 2 lantai dengan 60 kursi', image_url: PLACEHOLDER + 'Bus+Pariwisata', category: 'Bus' },
  { id: '3', title: 'Mini Bus Elf', description: 'Mini bus untuk angkutan karyawan', image_url: PLACEHOLDER + 'Mini+Bus', category: 'Mini Bus' },
  { id: '4', title: 'Truk Wingbox', description: 'Truk wingbox kapasitas 8 ton', image_url: PLACEHOLDER + 'Truk+Wingbox', category: 'Truk' },
  { id: '5', title: 'Bus Sekolah', description: 'Bus sekolah dengan standar keamanan tinggi', image_url: PLACEHOLDER + 'Bus+Sekolah', category: 'Bus' },
  { id: '6', title: 'Mobil Box', description: 'Mobil box untuk distribusi barang', image_url: PLACEHOLDER + 'Mobil+Box', category: 'Khusus' },
  { id: '7', title: 'Dump Truck', description: 'Dump truck kapasitas 10 ton', image_url: PLACEHOLDER + 'Dump+Truck', category: 'Truk' },
  { id: '8', title: 'Ambulans', description: 'Ambulans dengan perlengkapan medis lengkap', image_url: PLACEHOLDER + 'Ambulans', category: 'Khusus' },
  { id: '9', title: 'Bus AKDP', description: 'Bus AKDP 40 kursi untuk trayek antar kota', image_url: PLACEHOLDER + 'Bus+AKDP', category: 'Bus' },
  { id: '10', title: 'Truk Tangki', description: 'Truk tangki kapasitas 15.000 liter', image_url: PLACEHOLDER + 'Truk+Tangki', category: 'Truk' },
  { id: '11', title: 'Mini Bus Travel', description: 'Mini bus travel 14 kursi premium', image_url: PLACEHOLDER + 'Mini+Bus+Travel', category: 'Mini Bus' },
  { id: '12', title: 'Modifikasi Mobil Operasional', description: 'Mobil operasional lapangan custom', image_url: PLACEHOLDER + 'Modifikasi', category: 'Khusus' },
];

const categories = [...new Set(sampleImages.map((img) => img.category))];

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const lightboxImages = sampleImages.map((img) => ({
    url: img.image_url,
    title: img.title,
  }));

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
              <span className="text-gold font-semibold text-sm uppercase tracking-widest">Galeri</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Portofolio Kami
              </h1>
              <p className="text-text-light/80 max-w-2xl mx-auto text-lg">
                Lihat hasil karya terbaik kami dalam berbagai project karoseri
              </p>
            </motion.div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GalleryGrid
              images={sampleImages}
              categories={categories}
              onImageClick={(index) => {
                setLightboxIndex(index);
                setLightboxOpen(true);
              }}
            />
          </div>
        </section>
      </main>

      {/* Lightbox */}
      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setLightboxIndex(index)}
      />
      <Footer />
    </>
  );
}
