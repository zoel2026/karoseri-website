'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FileText, Image, Users, MessageSquare, TrendingUp, Clock, Eye, ArrowRight } from 'lucide-react';

const statsCards = [
  { label: 'Total Konten', value: '6', icon: FileText, color: 'bg-blue-500' },
  { label: 'Galeri Foto', value: '12', icon: Image, color: 'bg-purple-500' },
  { label: 'Total Customer', value: '50+', icon: Users, color: 'bg-green-500' },
  { label: 'Pesan Baru', value: '3', icon: MessageSquare, color: 'bg-amber-500' },
];

const recentMessages = [
  { name: 'PT. Transportasi Jaya', email: 'info@transjaya.com', date: '2 jam lalu', status: 'new' },
  { name: 'CV. Logistik Nusantara', email: 'admin@logistik-nusantara.com', date: '5 jam lalu', status: 'new' },
  { name: 'Dinas Perhubungan', email: 'dishub@jakarta.go.id', date: '1 hari lalu', status: 'read' },
  { name: 'PT. Pariwisata Indah', email: 'contact@pariwisata-indah.com', date: '2 hari lalu', status: 'replied' },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Overview website Indra Karoseri</p>
        </div>
        <Link
          href="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1 px-4 py-2 text-sm text-gold-dark hover:text-gold transition-colors"
        >
          <Eye className="w-4 h-4" />
          Lihat Website
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        {statsCards.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-lg ${stat.color} bg-opacity-10 flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color.replace('bg-', 'text-').replace('-500', '-600')}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-primary">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-primary">Pesan Terbaru</h2>
            <Link href="/admin/messages" className="text-sm text-gold-dark hover:text-gold transition-colors">
              Lihat Semua
            </Link>
          </div>
          <div className="space-y-3">
            {recentMessages.map((msg) => (
              <div key={msg.email} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    msg.status === 'new' ? 'bg-green-500' : msg.status === 'read' ? 'bg-gray-400' : 'bg-blue-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-gray-800">{msg.name}</p>
                    <p className="text-xs text-gray-400">{msg.email}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{msg.date}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <h2 className="font-semibold text-primary mb-4">Aksi Cepat</h2>
          <div className="space-y-3">
            {[
              { href: '/admin/content', label: 'Kelola Konten', desc: 'Edit halaman about, hero, dll', icon: FileText },
              { href: '/admin/gallery', label: 'Tambah Galeri', desc: 'Upload foto portfolio baru', icon: Image },
              { href: '/admin/customers', label: 'Lihat Customer', desc: 'Data dan rekapan pelanggan', icon: Users },
              { href: '/admin/messages', label: 'Pesan Masuk', desc: 'Lihat pesan dari pengunjung', icon: MessageSquare },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <link.icon className="w-5 h-5 text-gold-dark" />
                  <div>
                    <p className="text-sm font-medium text-gray-800 group-hover:text-gold-dark transition-colors">{link.label}</p>
                    <p className="text-xs text-gray-400">{link.desc}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-gold-dark transition-colors" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
