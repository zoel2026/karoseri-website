'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail, MapPin, Clock, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  company: string;
  vehicle_type: string;
  quantity: number;
  message: string;
}

const vehicleTypes = [
  'Bus Besar',
  'Bus Sedang',
  'Mini Bus',
  'Truk',
  'Mobil Box',
  'Kendaraan Khusus',
  'Lainnya',
];

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    company: '',
    vehicle_type: '',
    quantity: 1,
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('contact_messages').insert([
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          company: formData.company,
          vehicle_type: formData.vehicle_type,
          quantity: formData.quantity,
          message: formData.message,
          status: 'new',
        },
      ]);

      if (error) throw error;
      setSubmitted(true);
    } catch (err) {
      console.error('Gagal mengirim pesan:', err);
      alert('Gagal mengirim pesan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16"
      >
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-primary mb-2">Pesan Terkirim!</h3>
        <p className="text-gray-500 mb-6">
          Terima kasih! Tim kami akan menghubungi Anda dalam 1x24 jam.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: '',
              phone: '',
              email: '',
              company: '',
              vehicle_type: '',
              quantity: 1,
              message: '',
            });
          }}
          className="px-6 py-3 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-colors"
        >
          Kirim Pesan Lagi
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="Masukkan nama Anda"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            No. Telepon <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="08xxxxxxxxxx"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="email@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Nama Perusahaan
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
            placeholder="Nama perusahaan"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Tipe Kendaraan <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={formData.vehicle_type}
            onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all bg-white"
          >
            <option value="">Pilih tipe kendaraan</option>
            {vehicleTypes.map((vt) => (
              <option key={vt} value={vt}>{vt}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Jumlah Unit
          </label>
          <input
            type="number"
            min={1}
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Pesan / Kebutuhan <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
          placeholder="Jelaskan kebutuhan kendaraan Anda..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
      >
        {loading ? (
          'Mengirim...'
        ) : (
          <>
            Kirim Pesanan
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}

// Contact Info Cards
export function ContactInfo() {
  const infos = [
    { icon: Phone, label: 'Telepon', value: '(021) 1234-5678', detail: 'Sen-Sab, 08:00 - 17:00' },
    { icon: Mail, label: 'Email', value: 'info@indra-karoseri.com', detail: 'Kami balas dalam 1x24 jam' },
    { icon: MapPin, label: 'Lokasi', value: 'Jl. Raya Industri No. 123', detail: 'Jakarta Timur, Indonesia' },
    { icon: Clock, label: 'Jam Operasional', value: 'Senin - Sabtu', detail: '08:00 - 17:00 WIB' },
  ];

  return (
    <div className="space-y-4">
      {infos.map((info, i) => (
        <motion.div
          key={info.label}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
            <info.icon className="w-5 h-5 text-gold-dark" />
          </div>
          <div>
            <h4 className="font-semibold text-primary text-sm">{info.label}</h4>
            <p className="text-gray-700 font-medium">{info.value}</p>
            <p className="text-xs text-gray-400">{info.detail}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// Map Section
export function MapSection() {
  return (
    <div className="rounded-xl overflow-hidden shadow-lg">
      <div className="aspect-[16/9] bg-gray-200 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.8650!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4f1b1b1b1b1%3A0x0!2zNsKwMTInMzEuNyJTIDEwNsKwNTEnNTQuMCJF!5e0!3m2!1sen!2sid!4v1"
          width="100%"
          height="100%"
          style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Lokasi Indra Karoseri"
        />
      </div>
    </div>
  );
}
