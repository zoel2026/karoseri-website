'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import {
  LayoutDashboard,
  FileText,
  Image,
  Users,
  MessageSquare,
  Shield,
  LogOut,
  Menu,
  X,
  Bus,
  AlertTriangle,
} from 'lucide-react';

const sidebarLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/content', label: 'Konten', icon: FileText },
  { href: '/admin/gallery', label: 'Galeri', icon: Image },
  { href: '/admin/customers', label: 'Customer', icon: Users },
  { href: '/admin/messages', label: 'Pesan Masuk', icon: MessageSquare },
  { href: '/admin/admins', label: 'Admin', icon: Shield },
];

const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 menit
const WARNING_BEFORE_MS = 60 * 1000; // peringatan 1 menit sebelum logout

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessionWarning, setSessionWarning] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // SEMUA hooks harus dipanggil duluan sebelum return early
  // Check auth on mount
  useEffect(() => {
    // Skip auth check for login page
    if (pathname === '/admin/login') {
      setLoading(false);
      return;
    }
    
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push('/admin/login');
        return;
      }
      setUser(user);
      setLoading(false);
    };
    checkUser();
  }, [router, pathname]);

  // Session timeout tracking (hanya di halaman non-login)
  useEffect(() => {
    if (pathname === '/admin/login' || loading || !user) return;

    let timeoutId: ReturnType<typeof setTimeout>;
    let warningId: ReturnType<typeof setTimeout>;
    let lastActivity = Date.now();

    const resetTimer = () => {
      lastActivity = Date.now();
      setSessionWarning(false);
      clearTimeout(warningId);
      clearTimeout(timeoutId);

      warningId = setTimeout(() => {
        setSessionWarning(true);
      }, SESSION_TIMEOUT_MS - WARNING_BEFORE_MS);

      timeoutId = setTimeout(async () => {
        await supabase.auth.signOut();
        router.push('/admin/login?expired=1');
      }, SESSION_TIMEOUT_MS);
    };

    // Track user activity
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
    const handleActivity = () => {
      const now = Date.now();
      if (now - lastActivity > 5000) {
        lastActivity = now;
        resetTimer();
        supabase.auth.refreshSession().catch(() => {});
      }
    };

    events.forEach((event) => window.addEventListener(event, handleActivity));
    resetTimer();

    return () => {
      events.forEach((event) => window.removeEventListener(event, handleActivity));
      clearTimeout(warningId);
      clearTimeout(timeoutId);
    };
  }, [pathname, loading, user, router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  // === RENDER ===
  // Login page: render tanpa sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Memuat...</p>
        </div>
      </div>
    );
  }

  // Admin layout with sidebar
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar fixed lg:sticky top-0 left-0 z-50 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-6">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center">
                <Bus className="w-5 h-5 text-primary" />
              </div>
              <div>
                <span className="text-white font-bold text-sm">Indra Karoseri</span>
                <span className="text-gold text-[10px] block -mt-0.5">Admin Panel</span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/70 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav */}
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-gold/20 text-gold font-medium'
                      : 'text-text-light/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User info & Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="text-gold text-xs font-bold">
                {user?.email?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar (mobile) */}
        <div className="sticky top-0 z-30 bg-white border-b border-gray-200 lg:hidden">
          <div className="flex items-center justify-between px-4 h-14">
            <button onClick={() => setSidebarOpen(true)} className="text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="text-sm text-gray-400 hover:text-gold transition-colors">
              Lihat Website
            </Link>
          </div>
        </div>

        <div className="flex-1 p-4 lg:p-8">
          {/* Session Timeout Warning */}
          {sessionWarning && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="fixed top-4 right-4 z-50 bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-xl max-w-sm"
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-800 text-sm">Sesi Akan Berakhir</h4>
                  <p className="text-xs text-amber-600 mt-1">
                    Anda akan logout otomatis dalam 1 menit karena tidak ada aktivitas. Gerakkan mouse untuk melanjutkan.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
