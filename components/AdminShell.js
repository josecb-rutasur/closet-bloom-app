'use client';
import { useRouter, usePathname } from 'next/navigation';
import { ArrowLeft, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { C } from '@/lib/palette';

export default function AdminShell({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const isProducts = pathname.startsWith('/admin/productos');
  const isSettings = pathname.startsWith('/admin/configuracion');

  return (
    <div className="min-h-screen" style={{ backgroundColor: C.cream }}>
      <header className="border-b sticky top-0 z-20" style={{ backgroundColor: C.cream, borderColor: C.fog }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <p className="font-display text-lg" style={{ color: C.green }}>
            Panel · Closet Bloom
          </p>
          <div className="flex items-center gap-3">
            <a href="/" className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100">
              <ArrowLeft size={14} /> Ver tienda
            </a>
            <button onClick={logout} className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100">
              <LogOut size={14} /> Salir
            </button>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex gap-4">
          <a
            href="/admin/productos"
            className="text-sm pb-3 border-b-2"
            style={{
              borderColor: isProducts ? C.blossom : 'transparent',
              color: isProducts ? C.green : C.ink,
              opacity: isProducts ? 1 : 0.55,
              fontWeight: isProducts ? 600 : 400,
            }}
          >
            Productos
          </a>
          <a
            href="/admin/configuracion"
            className="text-sm pb-3 border-b-2"
            style={{
              borderColor: isSettings ? C.blossom : 'transparent',
              color: isSettings ? C.green : C.ink,
              opacity: isSettings ? 1 : 0.55,
              fontWeight: isSettings ? 600 : 400,
            }}
          >
            Configuración
          </a>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
