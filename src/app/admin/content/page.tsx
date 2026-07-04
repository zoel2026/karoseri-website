'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, Plus, Pencil, X, FileText } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface ContentItem {
  id: string;
  key: string;
  title: string;
  content: string;
}

export default function AdminContentPage() {
  const [contents, setContents] = useState<ContentItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContents();
  }, []);

  const loadContents = async () => {
    try {
      const { data } = await supabase.from('site_content').select('*').order('key');
      if (data) setContents(data);
    } catch (err) {
      console.error('Gagal memuat konten:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: ContentItem) => {
    setEditingId(item.id);
    setEditValue(item.content);
  };

  const handleSave = async (id: string) => {
    setSaving(true);
    try {
      const { error } = await supabase.from('site_content').update({ content: editValue }).eq('id', id);
      if (error) throw error;
      setContents((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, content: editValue } : item
        )
      );
      setEditingId(null);
    } catch (err) {
      console.error('Gagal menyimpan:', err);
      alert('Gagal menyimpan konten');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      for (const item of contents) {
        await supabase.from('site_content').update({ content: item.content }).eq('id', item.id);
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Gagal menyimpan semua:', err);
      alert('Gagal menyimpan konten');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Kelola Konten</h1>
          <p className="text-gray-500 text-sm mt-1">Edit konten statis website</p>
        </div>
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Menyimpan...' : saved ? 'Tersimpan!' : 'Simpan Semua'}
        </button>
      </div>

      <div className="space-y-4">
        {contents.map((item) => (
          <motion.div
            key={item.id}
            layout
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-gold-dark" />
                <h3 className="font-semibold text-gray-800">{item.title}</h3>
              </div>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                {item.key}
              </span>
            </div>

            {editingId === item.id ? (
              <div className="space-y-3">
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all resize-none"
                  rows={3}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(item.id)}
                    className="px-4 py-2 bg-gold text-primary text-sm font-medium rounded-lg hover:bg-gold-light transition-colors"
                  >
                    Simpan
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div className="group flex items-start justify-between">
                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  {item.content}
                </p>
                <button
                  onClick={() => handleEdit(item)}
                  className="ml-4 p-2 text-gray-400 hover:text-gold-dark transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Pencil className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
