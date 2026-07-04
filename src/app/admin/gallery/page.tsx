'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Trash2, Image, Plus, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
}

const categories = ['Bus', 'Mini Bus', 'Truk', 'Khusus'];

export default function AdminGalleryPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', description: '', category: 'Bus' });
  const [saving, setSaving] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const { data } = await supabase.from('gallery_images').select('*').order('created_at', { ascending: false });
      if (data) setGallery(data);
    } catch (err) {
      console.error('Gagal memuat galeri:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus gambar ini?')) return;
    try {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id);
      if (error) throw error;
      setGallery((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Gagal menghapus:', err);
      alert('Gagal menghapus gambar');
    }
  };

  const handleAdd = async () => {
    if (!newItem.title) return;
    setSaving(true);
    try {
      const { data, error } = await supabase.from('gallery_images').insert([
        { title: newItem.title, description: newItem.description, category: newItem.category, image_url: '' },
      ]).select();
      if (error) throw error;
      if (data) setGallery((prev) => [data[0], ...prev]);
      setNewItem({ title: '', description: '', category: 'Bus' });
      setShowAddForm(false);
      setUploaded(true);
      setTimeout(() => setUploaded(false), 2000);
    } catch (err) {
      console.error('Gagal menambah:', err);
      alert('Gagal menambah gambar');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Galeri Foto</h1>
          <p className="text-gray-500 text-sm mt-1">Kelola foto portfolio</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all"
        >
          {showAddForm ? (
            <>
              <X className="w-4 h-4" /> Batal
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" /> Tambah Foto
            </>
          )}
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-6"
        >
          <h3 className="font-semibold text-primary mb-4">Tambah Foto Baru</h3>
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Judul</label>
                <input
                  type="text"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none"
                  placeholder="Nama project"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
                <select
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none bg-white"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none resize-none"
                rows={2}
                placeholder="Deskripsi singkat"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Gambar</label>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-gold transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-400">Klik untuk upload gambar</p>
                <p className="text-xs text-gray-300 mt-1">Format: JPG, PNG, WebP (max 5MB)</p>
              </div>
            </div>
            <button
              onClick={handleAdd}
              disabled={saving || !newItem.title}
              className="px-6 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
            >
              {saving ? 'Menambahkan...' : uploaded ? 'Ditambahkan!' : 'Tambah ke Galeri'}
            </button>
          </div>
        </motion.div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      ) : gallery.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden group"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-gold/10 to-primary/5 flex items-center justify-center relative">
                <Image className="w-12 h-12 text-gray-300" />
                <button
                  onClick={() => handleDelete(item.id)}
                  className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <span className="absolute top-2 left-2 px-2 py-1 bg-gold/90 text-primary text-xs font-medium rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-primary text-sm">{item.title}</h3>
                {item.description && (
                  <p className="text-xs text-gray-400 mt-1">{item.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <Image className="w-12 h-12 mx-auto mb-3" />
          <p>Belum ada foto di galeri</p>
        </div>
      )}

    </div>
  );
}
