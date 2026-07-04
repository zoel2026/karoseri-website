'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Mail, Bus, AlertTriangle, Timer, KeyRound, ArrowLeft, CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const MAX_ATTEMPTS = 5;
const COOLDOWN_MINUTES = 5;

interface LoginAttempts {
  count: number;
  lastAttempt: number;
  lockedUntil: number;
}

function getAttempts(): LoginAttempts {
  if (typeof window === 'undefined') return { count: 0, lastAttempt: 0, lockedUntil: 0 };
  try {
    const stored = localStorage.getItem('admin_login_attempts');
    if (stored) return JSON.parse(stored);
  } catch {}
  return { count: 0, lastAttempt: 0, lockedUntil: 0 };
}

function saveAttempts(attempts: LoginAttempts) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('admin_login_attempts', JSON.stringify(attempts));
}

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [attempts, setAttempts] = useState<LoginAttempts>({ count: 0, lastAttempt: 0, lockedUntil: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const [expiredMessage, setExpiredMessage] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetError, setResetError] = useState('');
  const [showSetPassword, setShowSetPassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirm, setNewPasswordConfirm] = useState('');
  const [passwordSet, setPasswordSet] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Listen for password recovery from email link
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setShowSetPassword(true);
      }
    });

    // Check for session expired message
    const params = new URLSearchParams(window.location.search);
    if (params.get('expired') === '1') {
      setExpiredMessage('Sesi Anda berakhir karena tidak ada aktivitas. Silakan login kembali.');
    }

    const stored = getAttempts();
    setAttempts(stored);

    // Check if currently locked
    if (stored.lockedUntil > Date.now()) {
      const remaining = Math.ceil((stored.lockedUntil - Date.now()) / 1000);
      setCooldown(remaining);
    }

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  // Cooldown countdown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          // Reset attempts after cooldown
          const reset: LoginAttempts = { count: 0, lastAttempt: 0, lockedUntil: 0 };
          saveAttempts(reset);
          setAttempts(reset);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Check if locked
    if (cooldown > 0) {
      setError(`Terlalu banyak percobaan. Coba lagi dalam ${formatTime(cooldown)}.`);
      return;
    }

    // Check if max attempts reached
    if (attempts.count >= MAX_ATTEMPTS) {
      const lockUntil = Date.now() + COOLDOWN_MINUTES * 60 * 1000;
      const locked: LoginAttempts = { count: MAX_ATTEMPTS, lastAttempt: Date.now(), lockedUntil: lockUntil };
      saveAttempts(locked);
      setAttempts(locked);
      setCooldown(COOLDOWN_MINUTES * 60);
      setError(`Terlalu banyak percobaan. Silakan coba lagi dalam ${COOLDOWN_MINUTES} menit.`);
      return;
    }

    // Validate input
    if (!email.trim() || !password.trim()) {
      setError('Email dan password harus diisi.');
      return;
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    setLoading(true);

    try {
      // Add small random delay to prevent timing attacks
      await new Promise(r => setTimeout(r, 200 + Math.random() * 300));

      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (authError) {
        // Track failed attempt
        const updated: LoginAttempts = {
          count: attempts.count + 1,
          lastAttempt: Date.now(),
          lockedUntil: 0,
        };
        saveAttempts(updated);
        setAttempts(updated);

        const remaining = MAX_ATTEMPTS - updated.count;

        if (remaining <= 0) {
          const lockUntil = Date.now() + COOLDOWN_MINUTES * 60 * 1000;
          const locked: LoginAttempts = { count: MAX_ATTEMPTS, lastAttempt: Date.now(), lockedUntil: lockUntil };
          saveAttempts(locked);
          setAttempts(locked);
          setCooldown(COOLDOWN_MINUTES * 60);
          setError(`Akun terkunci sementara. Silakan coba lagi dalam ${COOLDOWN_MINUTES} menit.`);
        } else {
          // Generic error message - don't reveal if email exists or not
          setError(`Email atau password salah. Sisa percobaan: ${remaining}x`);
        }
      } else {
        // Success - reset attempts
        const reset: LoginAttempts = { count: 0, lastAttempt: 0, lockedUntil: 0 };
        saveAttempts(reset);
        router.push('/admin');
      }
    } catch (err) {
      setError('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    if (m > 0) return `${m} menit ${s} detik`;
    return `${s} detik`;
  };

  const isLocked = cooldown > 0;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary-light to-secondary p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center mx-auto mb-4">
            <Bus className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-text-light/70 text-sm mt-1">Indra Karoseri</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          {isLocked ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Akun Terkunci Sementara</h3>
              <p className="text-sm text-gray-500 mb-4">
                Terlalu banyak percobaan login gagal. Silakan tunggu.
              </p>
              <div className="flex items-center justify-center gap-2 text-gold-dark font-semibold">
                <Timer className="w-5 h-5" />
                <span className="text-lg">{formatTime(cooldown)}</span>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                    placeholder="admin@indra-karoseri.com"
                    required
                    autoComplete="email"
                    disabled={loading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    className="w-full pl-10 pr-12 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                    placeholder="Masukkan password"
                    required
                    autoComplete="current-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
                  >
                    {showPassword ? 'Sembunyi' : 'Lihat'}
                  </button>
                </div>
              </div>

              {expiredMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg text-sm bg-blue-50 border border-blue-200 text-blue-700"
                >
                  {expiredMessage}
                </motion.div>
              )}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-lg text-sm ${
                    error.toLowerCase().includes('terkunci')
                      ? 'bg-red-50 border border-red-200 text-red-600'
                      : 'bg-amber-50 border border-amber-200 text-amber-700'
                  }`}
                >
                  {error}
                </motion.div>
              )}

              {attempts.count > 0 && !error && (
                <p className="text-xs text-gray-400 text-center">
                  Sisa percobaan: {MAX_ATTEMPTS - attempts.count}x
                </p>
              )}

              <button
                type="submit"
                disabled={loading || isLocked}
                className={`w-full py-3 font-semibold rounded-lg transition-all disabled:opacity-50 ${
                  loading
                    ? 'bg-gray-300 text-gray-500 cursor-wait'
                    : 'bg-gold text-primary hover:bg-gold-light'
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    Memverifikasi...
                  </span>
                ) : (
                  'Masuk'
                )}
              </button>

              {/* Lupa Password */}
              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    setResetEmail(email);
                  }}
                  className="text-sm text-gold-dark hover:text-gold transition-colors"
                >
                  Lupa Password?
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>

      {/* Set New Password (setelah klik link reset dari email) */}
      <AnimatePresence>
        {showSetPassword && !passwordSet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full"
            >
              {passwordSet ? (
                <div className="text-center py-6">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Password Berhasil Diubah!</h3>
                  <p className="text-sm text-gray-500 mb-4">Silakan login dengan password baru Anda.</p>
                  <button
                    onClick={() => { setShowSetPassword(false); setPasswordSet(false); }}
                    className="px-6 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-colors"
                  >
                    Login Sekarang
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <KeyRound className="w-6 h-6 text-gold-dark" />
                    <h3 className="text-lg font-bold text-primary">Buat Password Baru</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-5">
                    Masukkan password baru untuk akun admin Anda.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Password Baru</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                          placeholder="Minimal 6 karakter"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Konfirmasi Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="password"
                          value={newPasswordConfirm}
                          onChange={(e) => setNewPasswordConfirm(e.target.value)}
                          className="w-full pl-9 pr-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                          placeholder="Ulangi password"
                        />
                      </div>
                    </div>

                    {resetError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                        {resetError}
                      </div>
                    )}

                    <button
                      onClick={async () => {
                        if (newPassword.length < 6) {
                          setResetError('Password minimal 6 karakter.');
                          return;
                        }
                        if (newPassword !== newPasswordConfirm) {
                          setResetError('Konfirmasi password tidak sesuai.');
                          return;
                        }
                        setResetLoading(true);
                        setResetError('');
                        try {
                          const { error } = await supabase.auth.updateUser({ password: newPassword });
                          if (error) throw error;
                          setPasswordSet(true);
                        } catch (err: any) {
                          setResetError(err.message || 'Gagal mengubah password.');
                        } finally {
                          setResetLoading(false);
                        }
                      }}
                      disabled={resetLoading}
                      className="w-full py-3 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
                    >
                      {resetLoading ? 'Menyimpan...' : 'Simpan Password Baru'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Forgot Password Modal */}
      <AnimatePresence>
        {showForgotPassword && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] p-4"
            onClick={() => setShowForgotPassword(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full"
            >
              {resetSent ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Email Terkirim!</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Link reset password telah dikirim ke <strong>{resetEmail}</strong>. Cek inbox atau folder spam Anda.
                  </p>
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setResetSent(false);
                    }}
                    className="px-6 py-2.5 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-colors"
                  >
                    Kembali ke Login
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      onClick={() => setShowForgotPassword(false)}
                      className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <KeyRound className="w-6 h-6 text-gold-dark" />
                    <h3 className="text-lg font-bold text-primary">Reset Password</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-5">
                    Masukkan email admin Anda. Kami akan mengirimkan link untuk mereset password.
                  </p>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Admin</label>
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(e) => {
                          setResetEmail(e.target.value);
                          setResetError('');
                        }}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-all"
                        placeholder="admin@indra-karoseri.com"
                      />
                    </div>

                    {resetError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                        {resetError}
                      </div>
                    )}

                    <button
                      onClick={async () => {
                        if (!resetEmail.trim()) {
                          setResetError('Masukkan email admin.');
                          return;
                        }
                        setResetLoading(true);
                        setResetError('');
                        try {
                          const { error } = await supabase.auth.resetPasswordForEmail(
                            resetEmail.trim().toLowerCase(),
                            { redirectTo: `${window.location.origin}/admin/login` }
                          );
                          if (error) throw error;
                          setResetSent(true);
                        } catch (err: any) {
                          setResetError(err.message || 'Gagal mengirim email reset. Coba lagi.');
                        } finally {
                          setResetLoading(false);
                        }
                      }}
                      disabled={resetLoading}
                      className="w-full py-3 bg-gold text-primary font-semibold rounded-lg hover:bg-gold-light transition-all disabled:opacity-50"
                    >
                      {resetLoading ? 'Mengirim...' : 'Kirim Link Reset'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
