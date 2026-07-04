'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Plus, X, Mail, Key, User, CheckCircle, AlertTriangle, Users as UsersIcon } from 'lucide-react';

interface AdminUser {
  id: string;
  email: string;
  created_at: string;
  role?: string;
}

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newName, setNewName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setAdmins(data.users || []);
    } catch (err: any) {
      setError('Gagal memuat daftar admin: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAdmin = async () => {
    setError('');
    setSuccess('');

    if (!newEmail.trim() || !newPassword.trim() || !newName.trim()) {
      setError('Semua field harus diisi.');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newEmail.trim().toLowerCase(),
          password: newPassword,
          name: newName.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccess(`Admin berhasil ditambahkan! Email: ${newEmail.trim().toLowerCase()}`);
      setNewEmail('');
      setNewPassword('');
      setNewName('');
      setShowAddForm(false);
      loadAdmins();
    } catch (err: any) {
      setError(err.message || 'Gagal menambah admin.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAdmin = async (userId: string, userEmail: string) => {
    if (!confirm(`Hapus admin "${userEmail}"? Tindakan ini tidak bisa dibatalkan.`)) return;
    
    try {
      const res = await fetch(`/api/admin/users/${userId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setAdmins(prev => prev.filter(a => a.id !== userId));
      setSuccess(`Admin ${userEmail} berhasil dihapus.`);
    } catch (err: any) {
      setError(err.message || 'Gagal menghapus admin.');
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary">Kelola Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Tambah dan kelola pengguna admin</p>
        </div>
        <button
          onClick={() => { setShowAddForm(!showAddForm); setError(''); setSuccess(''); }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all"
        >
          {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showAddForm ? 'Batal' : 'Tambah Admin'}
        </button>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-xl mb-6"
        >
          <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
          <p className="text-sm text-green-700">{success}</p>
        </motion.div>
      )}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl mb-6"
        >
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </motion.div>
      )}

      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-6"
        >
          <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold-dark" />
            Tambah Admin Baru
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none"
                  placeholder="Nama admin"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none"
                  placeholder="admin@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none"
                  placeholder="Minimal 6 karakter"
                />
              </div>
            </div>
            <button
              onClick={handleAddAdmin}
              disabled={saving}
              className="px-6 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
            >
              {saving ? 'Menyimpan...' : 'Tambah Admin'}
            </button>
          </div>
        </motion.div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <UsersIcon className="w-4 h-4" />
              Total Admin: {admins.length}
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {admins.map((admin) => (
              <div key={admin.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-gold-dark font-bold text-sm">
                      {admin.email?.charAt(0)?.toUpperCase() || '?'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{admin.email}</p>
                    <p className="text-xs text-gray-400">
                      Admin · Bergabung {formatDate(admin.created_at)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteAdmin(admin.id, admin.email)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Hapus admin"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
