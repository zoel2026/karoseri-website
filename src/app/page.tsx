'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, Wrench, Palette, HeadphonesIcon, CheckCircle, ArrowRight, Star, ChevronRight, Bus } from 'lucide-react';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';

const services = [
  {
    icon: Bus,
    title: 'Karoseri Bus',
    description: 'Bus besar, sedang, maupun mini bus dengan desain modern dan kenyamanan maksimal.',
    features: ['Bus AKAP & AKDP', 'Bus Pariwisata', 'Bus Sekolah', 'Mini Bus'],
  },
  {
    icon: Wrench,
    title: 'Karoseri Truk',
    description: 'Truk bak, wingbox, dan dump truck dengan konstruksi kokoh dan daya tahan tinggi.',
    features: ['Truk Bak', 'Wingbox', 'Dump Truck', 'Truk Tangki'],
  },
  {
    icon: Palette,
    title: 'Modifikasi Khusus',
    description: 'Kustomisasi sesuai kebutuhan spesifik untuk kendaraan khusus dan niaga.',
    features: ['Mobil Box', 'Ambulans', 'Mobil Operasional', 'Kendaraan Khusus'],
  },
  {
    icon: Shield,
    title: 'Garansi Kualitas',
    description: 'Setiap unit melalui quality control ketat dengan garansi pengerjaan terjamin.',
    features: ['Quality Control', 'Garansi 3 Tahun', 'After Sales Service', 'Spare Part Original'],
  },
];

const testimonials = [
  {
    name: 'PT. Transportasi Jaya',
    role: 'Perusahaan Bus AKAP',
    text: 'Kualitas karoseri Indra Karoseri sangat memuaskan. Bus kami mendapat banyak pujian dari penumpang.',
    rating: 5,
  },
  {
    name: 'CV. Logistik Nusantara',
    role: 'Perusahaan Logistik',
    text: 'Truk wingbox pesanan kami selesai tepat waktu dengan kualitas pengerjaan yang rapi dan kokoh.',
    rating: 5,
  },
  {
    name: 'Dinas Perhubungan',
    role: 'Instansi Pemerintah',
    text: 'Profesional dan terpercaya. Kami sudah bekerjasama untuk pengadaan bus sekolah.',
    rating: 4,
  },
];

const partners = [
  'Mercedes-Benz', 'Hino', 'Isuzu', 'Mitsubishi Fuso',
  'Scania', 'Volvo', 'Toyota', 'Daihatsu',
];

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  const [showContent, setShowContent] = useState(false);

  const handleSplashFinish = () => {
    setShowContent(true);
  };

  useEffect(() => {
    // Hide splash after 3 seconds regardless
    const timer = setTimeout(() => {
      setShowSplash(false);
      setShowContent(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      {showContent && (
        <>
          <Navbar />
          <main className="flex-1">
            {/* Hero Section */}
            <HeroSection />

            {/* Services Section */}
            <section className="py-20 lg:py-28 bg-accent">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <span className="text-gold-dark font-semibold text-sm uppercase tracking-widest">Layanan Kami</span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2">
                    Solusi Karoseri Lengkap
                  </h2>
                  <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                    Berbagai layanan karoseri untuk memenuhi kebutuhan transportasi Anda
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                  {services.map((service, i) => (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold transition-colors duration-300">
                        <service.icon className="w-7 h-7 text-gold-dark group-hover:text-white transition-colors duration-300" />
                      </div>
                      <h3 className="text-lg font-bold text-primary mb-2">{service.title}</h3>
                      <p className="text-sm text-gray-500 mb-4">{service.description}</p>
                      <ul className="space-y-1.5">
                        {service.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                            <CheckCircle className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* About Preview Section */}
            <section className="py-20 lg:py-28 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                    <span className="text-gold-dark font-semibold text-sm uppercase tracking-widest">Tentang Kami</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary mt-2 mb-6">
                      Mitra Terpercaya Industri Karoseri Indonesia
                    </h2>
                    <div className="space-y-4 text-gray-600 leading-relaxed">
                      <p>
                        Indra Karoseri adalah perusahaan karoseri yang berdedikasi menghadirkan solusi transportasi 
                        berkualitas tinggi. Dengan pengalaman lebih dari 10 tahun, kami telah dipercaya oleh berbagai 
                        perusahaan dan instansi di seluruh Indonesia.
                      </p>
                      <p>
                        Kami mengutamakan kualitas pengerjaan, ketepatan waktu, dan kepuasan pelanggan. 
                        Setiap unit yang kami produksi melalui proses quality control yang ketat untuk memastikan 
                        hasil terbaik.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-8 mt-8">
                      <div>
                        <div className="text-3xl font-bold text-gold-dark">50+</div>
                        <div className="text-sm text-gray-500">Project Selesai</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-gold-dark">30+</div>
                        <div className="text-sm text-gray-500">Karyawan Ahli</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-gold-dark">10+</div>
                        <div className="text-sm text-gray-500">Tahun Pengalaman</div>
                      </div>
                    </div>
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 mt-8 text-gold-dark font-semibold hover:text-gold transition-colors"
                    >
                      Selengkapnya Tentang Kami
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-gold/20 via-primary/5 to-gold/10 flex items-center justify-center shadow-2xl">
                      <Bus className="w-32 h-32 text-gold/60" />
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/30 rounded-br-xl" />
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/30 rounded-tl-xl" />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 lg:py-28 bg-primary">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center mb-16"
                >
                  <span className="text-gold font-semibold text-sm uppercase tracking-widest">Testimoni</span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
                    Apa Kata Klien Kami
                  </h2>
                </motion.div>
                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                  {testimonials.map((t, i) => (
                    <motion.div
                      key={t.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
                    >
                      <div className="flex gap-1 mb-4">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            className={`w-4 h-4 ${
                              j < t.rating ? 'text-gold fill-gold' : 'text-gray-500'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-text-light/80 text-sm mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                      <div>
                        <div className="text-white font-semibold text-sm">{t.name}</div>
                        <div className="text-gold text-xs">{t.role}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Partners */}
            <section className="py-16 bg-white border-y border-gray-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-sm text-gray-400 uppercase tracking-wider mb-8">
                  Bekerjasama Dengan Brand Terpercaya
                </p>
                <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
                  {partners.map((p) => (
                    <div
                      key={p}
                      className="text-gray-300 font-bold text-lg hover:text-gold-dark transition-colors"
                    >
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 lg:py-28 bg-gradient-to-r from-primary via-primary-light to-secondary">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                    Siap Memulai Project Anda?
                  </h2>
                  <p className="text-text-light/80 max-w-lg mx-auto mb-8">
                    Hubungi kami untuk konsultasi gratis dan dapatkan penawaran terbaik untuk kebutuhan karoseri Anda.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all shadow-lg shadow-gold/25"
                  >
                    Hubungi Kami Sekarang
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </section>
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
