'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Download, Mail, Phone, Building, Calendar, ChevronDown, ChevronUp, Eye, Check, Trash2 } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  vehicle_type: string;
  quantity: number;
  message: string;
  status: 'new' | 'read' | 'replied';
  created_at: string;
}

const initialCustomers: Customer[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    phone: '081234567890',
    email: 'budi@transjaya.com',
    company: 'PT. Transportasi Jaya',
    vehicle_type: 'Bus Besar',
    quantity: 3,
    message: 'Kami membutuhkan 3 unit bus AKAP untuk rute Jakarta-Surabaya. Mohon info spesifikasi dan harga.',
    status: 'new',
    created_at: '2025-12-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Siti Rahmawati',
    phone: '087654321098',
    email: 'siti@logistik-nusantara.com',
    company: 'CV. Logistik Nusantara',
    vehicle_type: 'Truk',
    quantity: 5,
    message: 'Membutuhkan 5 unit truk wingbox untuk armada distribusi. Mohon penawaran harga terbaik.',
    status: 'new',
    created_at: '2025-12-14T14:30:00Z',
  },
  {
    id: '3',
    name: 'Ahmad Hidayat',
    phone: '085678901234',
    email: 'ahmad@dishub.go.id',
    company: 'Dinas Perhubungan',
    vehicle_type: 'Bus Sekolah',
    quantity: 10,
    message: 'Pengadaan 10 unit bus sekolah untuk program transportasi siswa. Mohon draft spesifikasi teknis.',
    status: 'read',
    created_at: '2025-12-12T09:15:00Z',
  },
  {
    id: '4',
    name: 'Dewi Lestari',
    phone: '082345678901',
    email: 'dewi@pariwisata-indah.com',
    company: 'PT. Pariwisata Indah',
    vehicle_type: 'Mini Bus',
    quantity: 2,
    message: 'Butuh 2 unit mini bus pariwisata untuk tour Jakarta-Bandung. Interior premium.',
    status: 'replied',
    created_at: '2025-12-10T16:45:00Z',
  },
  {
    id: '5',
    name: 'Rudi Hermawan',
    phone: '089012345678',
    email: 'rudi@ekspedisi.com',
    company: 'CV. Ekspedisi Cepat',
    vehicle_type: 'Mobil Box',
    quantity: 4,
    message: 'Membutuhkan 4 unit mobil box untuk pengiriman barang di area Jabodetabek.',
    status: 'read',
    created_at: '2025-12-08T11:00:00Z',
  },
];

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = customers.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleStatusChange = (id: string, status: Customer['status']) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  const handleDelete = (id: string) => {
    if (confirm('Hapus data customer ini?')) {
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Data Customer</h1>
          <p className="text-gray-500 text-sm mt-1">Rekapan pemesanan dan pertanyaan customer</p>
        </div>
        <button
          onClick={() => alert('Export CSV akan diimplementasikan')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors text-sm"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari customer..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-gray-200 focus:border-gold outline-none text-sm bg-white"
        >
          <option value="all">Semua Status</option>
          <option value="new">Baru</option>
          <option value="read">Sudah Dibaca</option>
          <option value="replied">Sudah Dibalas</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-2xl font-bold text-primary">{customers.length}</div>
          <div className="text-xs text-gray-500">Total Customer</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-2xl font-bold text-green-600">{customers.filter((c) => c.status === 'new').length}</div>
          <div className="text-xs text-gray-500">Pesan Baru</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-2xl font-bold text-blue-600">{customers.filter((c) => c.status === 'read').length}</div>
          <div className="text-xs text-gray-500">Dibaca</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="text-2xl font-bold text-gold-dark">{customers.filter((c) => c.status === 'replied').length}</div>
          <div className="text-xs text-gray-500">Sudah Dibalas</div>
        </div>
      </div>

      {/* Customer List */}
      <div className="space-y-3">
        {filtered.map((customer) => (
          <motion.div
            key={customer.id}
            layout
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <div
              className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setExpandedId(expandedId === customer.id ? null : customer.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    customer.status === 'new' ? 'bg-green-500' : customer.status === 'read' ? 'bg-gray-400' : 'bg-blue-400'
                  }`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800 truncate">{customer.name}</span>
                      {customer.status === 'new' && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-medium rounded-full">Baru</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400 mt-0.5">
                      <span>{customer.company}</span>
                      <span>{customer.vehicle_type}</span>
                      <span>{customer.quantity} unit</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 hidden sm:block">{formatDate(customer.created_at)}</span>
                  {expandedId === customer.id ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </div>
              </div>
            </div>

            {expandedId === customer.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="border-t border-gray-100 px-4 py-4"
              >
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{customer.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{customer.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Building className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{customer.company}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">{formatDate(customer.created_at)}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">Detail Pemesanan:</p>
                    <p className="text-sm text-gray-600">Tipe: {customer.vehicle_type}</p>
                    <p className="text-sm text-gray-600">Jumlah: {customer.quantity} unit</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-sm text-gray-500 mb-1 font-medium">Pesan:</p>
                  <p className="text-sm text-gray-700">{customer.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs text-gray-400 mr-2">Status:</span>
                  <button
                    onClick={() => handleStatusChange(customer.id, 'new')}
                    className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                      customer.status === 'new' ? 'bg-green-100 text-green-700 font-medium' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    Baru
                  </button>
                  <button
                    onClick={() => handleStatusChange(customer.id, 'read')}
                    className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                      customer.status === 'read' ? 'bg-blue-100 text-blue-700 font-medium' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    Dibaca
                  </button>
                  <button
                    onClick={() => handleStatusChange(customer.id, 'replied')}
                    className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                      customer.status === 'replied' ? 'bg-purple-100 text-purple-700 font-medium' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    Dibalas
                  </button>
                  <button
                    onClick={() => handleDelete(customer.id)}
                    className="ml-auto px-3 py-1.5 text-xs text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p>Tidak ada data customer</p>
          </div>
        )}
      </div>
    </div>
  );
}
