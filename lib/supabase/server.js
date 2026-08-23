import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

// Usar SIEMPRE esta función dentro de Server Components, Server Actions
// o Route Handlers (nunca en un archivo con 'use client').
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Se llamó desde un Server Component: no se pueden escribir
            // cookies aquí. El middleware se encarga de refrescar la sesión.
          }
        },
      },
    }
  );
}
