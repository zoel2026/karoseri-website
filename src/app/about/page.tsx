'use client';

import { motion } from 'framer-motion';
import { Shield, Target, Eye, Users, Award, CheckCircle, Bus } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const values = [
  {
    icon: Award,
    title: 'Kualitas',
    description: 'Mengedepankan standar kualitas tertinggi dalam setiap pengerjaan dengan material terbaik.',
  },
  {
    icon: Users,
    title: 'Profesionalisme',
    description: 'Tim ahli yang berpengalaman dan berdedikasi tinggi dalam setiap project.',
  },
  {
    icon: Target,
    title: 'Ketepatan',
    description: 'Komitmen terhadap deadline dan spesifikasi yang telah disepakati.',
  },
  {
    icon: Shield,
    title: 'Integritas',
    description: 'Menjalankan bisnis dengan jujur, transparan, dan bertanggung jawab.',
  },
];

const timeline = [
  { year: '2014', event: 'Indra Karoseri didirikan di Jakarta Timur' },
  { year: '2016', event: 'Perluasan bengkel dan penambahan kapasitas produksi' },
  { year: '2018', event: 'Menerima sertifikasi ISO 9001:2015' },
  { year: '2020', event: 'Kerjasama dengan 5 perusahaan bus AKAP nasional' },
  { year: '2022', event: 'Perluasan layanan ke modifikasi kendaraan khusus' },
  { year: '2024', event: '50+ project selesai dengan kepuasan klien 98%' },
];

export default function AboutPage() {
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="text-gold font-semibold text-sm uppercase tracking-widest">Tentang Kami</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Mengenal Indra Karoseri
              </h1>
              <p className="text-text-light/80 max-w-2xl mx-auto text-lg">
                Mitra terpercaya dalam industri karoseri Indonesia yang berkomitmen 
                menghadirkan solusi transportasi berkualitas tinggi.
              </p>
            </motion.div>
          </div>
        </section>

        {/* History */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-gold-dark font-semibold text-sm uppercase tracking-widest">Sejarah</span>
                <h2 className="text-3xl font-bold text-primary mt-2 mb-6">Perjalanan Kami</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Berawal dari bengkel kecil di Jakarta Timur pada tahun 2014, Indra Karoseri tumbuh 
                    menjadi salah satu perusahaan karoseri terpercaya di Indonesia. Dengan pengalaman 
                    lebih dari satu dekade, kami telah menyelesaikan puluhan project karoseri untuk 
                    berbagai jenis kendaraan.
                  </p>
                  <p>
                    Komitmen kami terhadap kualitas dan kepuasan pelanggan menjadi fondasi utama 
                    dalam setiap langkah perkembangan perusahaan. Setiap unit yang kami produksi 
                    adalah hasil dari dedikasi dan keahlian tim kami.
                  </p>
                </div>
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
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/30 rounded-br-xl" />
              </motion.div>
            </div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-primary text-center mb-12">Perjalanan Kami</h3>
              <div className="relative max-w-3xl mx-auto">
                {/* Timeline line */}
                <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gold/30 -translate-x-1/2" />
                {timeline.map((item, i) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`relative flex items-center gap-6 mb-8 ${
                      i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} hidden lg:block`}>
                      <div className="bg-white rounded-xl p-4 shadow-md">
                        <p className="text-gray-600 text-sm">{item.event}</p>
                      </div>
                    </div>
                    <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow" />
                    <div className="flex-1 lg:hidden">
                      <div className="bg-white rounded-xl p-4 shadow-md ml-8">
                        <span className="text-gold-dark font-bold">{item.year}</span>
                        <p className="text-gray-600 text-sm mt-1">{item.event}</p>
                      </div>
                    </div>
                    <div className="hidden lg:block text-center w-20">
                      <span className="text-gold-dark font-bold">{item.year}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-20 bg-accent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-xl"
              >
                <Eye className="w-10 h-10 text-gold-dark mb-4" />
                <h3 className="text-xl font-bold text-primary mb-4">Visi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi perusahaan karoseri terdepan di Indonesia yang dikenal akan kualitas, 
                  inovasi, dan pelayanan terbaik dalam memenuhi kebutuhan transportasi nasional.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-8 shadow-xl"
              >
                <Target className="w-10 h-10 text-gold-dark mb-4" />
                <h3 className="text-xl font-bold text-primary mb-4">Misi</h3>
                <ul className="space-y-3">
                  {[
                    'Menghasilkan produk karoseri berkualitas tinggi dengan standar internasional',
                    'Mengembangkan inovasi desain dan teknologi dalam setiap pengerjaan',
                    'Memberikan pelayanan terbaik dan tepat waktu kepada setiap pelanggan',
                    'Menciptakan lingkungan kerja yang profesional dan kondusif bagi karyawan',
                    'Berkontribusi dalam pengembangan industri karoseri nasional',
                  ].map((m, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                      <span className="text-sm">{m}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-gold-dark font-semibold text-sm uppercase tracking-widest">Nilai-Nilai</span>
              <h2 className="text-3xl font-bold text-primary mt-2">Nilai Perusahaan</h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 rounded-2xl bg-accent hover:bg-gold/5 transition-colors"
                >
                  <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <v.icon className="w-7 h-7 text-gold-dark" />
                  </div>
                  <h3 className="font-bold text-primary mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500">{v.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
