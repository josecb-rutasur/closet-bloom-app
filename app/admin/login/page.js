'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { C } from '@/lib/palette';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInError) {
      setError('Correo o contraseña incorrectos.');
      return;
    }
    router.push('/admin/productos');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: C.fog }}>
      <div className="w-full max-w-sm rounded-3xl p-8 text-center" style={{ backgroundColor: C.cream }}>
        <div
          className="mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-4"
          style={{ backgroundColor: C.green }}
        >
          <Lock size={20} color="#fff" />
        </div>
        <p className="font-display text-2xl" style={{ color: C.green }}>
          Panel del administrador
        </p>
        <p className="text-xs mt-1 mb-6" style={{ color: C.ink, opacity: 0.7 }}>
          Inicia sesión para gestionar el catálogo de Closet Bloom.
        </p>
        <form onSubmit={submit} className="text-left flex flex-col gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Correo electrónico"
            className="w-full rounded-full px-4 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="w-full rounded-full px-4 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
          {error && <p className="text-xs" style={{ color: '#B23A3A' }}>{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-1 rounded-full py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            style={{ backgroundColor: C.blossom }}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <a href="/" className="text-xs mt-5 inline-flex items-center gap-1 opacity-60 hover:opacity-100">
          <ArrowLeft size={14} /> Volver a la tienda
        </a>
      </div>
    </div>
  );
}
