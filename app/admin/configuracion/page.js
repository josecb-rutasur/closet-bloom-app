'use client';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { C } from '@/lib/palette';
import AdminShell from '@/components/AdminShell';
import Field from '@/components/Field';

export default function ConfiguracionPage() {
  const supabase = createClient();
  const [form, setForm] = useState({ store_name: '', whatsapp_number: '', whatsapp_default_message: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('site_settings').select('*').single();
      if (data) setForm(data);
      setLoading(false);
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const { error: updErr } = await supabase
      .from('site_settings')
      .update({
        store_name: form.store_name,
        whatsapp_number: form.whatsapp_number,
        whatsapp_default_message: form.whatsapp_default_message,
      })
      .eq('id', 1);
    setSaving(false);
    if (updErr) setError('No se pudo guardar: ' + updErr.message);
    else setSaved(true);
  };

  if (loading) {
    return (
      <AdminShell>
        <p className="text-sm opacity-60">Cargando...</p>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <form onSubmit={submit} className="max-w-md">
        <p className="font-display text-2xl mb-6" style={{ color: C.green }}>
          Configuración
        </p>

        {error && (
          <div className="rounded-2xl p-3 mb-4 text-xs" style={{ backgroundColor: '#F3D9D8', color: '#7A2E2E' }}>
            {error}
          </div>
        )}

        <Field label="Nombre de la tienda">
          <input
            value={form.store_name || ''}
            onChange={(e) => set('store_name', e.target.value)}
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
        </Field>

        <Field label="Número de WhatsApp (con código de país, sin +)" className="mt-5">
          <input
            value={form.whatsapp_number || ''}
            onChange={(e) => set('whatsapp_number', e.target.value)}
            placeholder="51987654321"
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
          <p className="text-[11px] mt-1 opacity-60">Este es el número al que llegarán las consultas de tus clientes.</p>
        </Field>

        <Field label="Mensaje predeterminado" className="mt-5">
          <textarea
            value={form.whatsapp_default_message || ''}
            onChange={(e) => set('whatsapp_default_message', e.target.value)}
            rows={3}
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none resize-none"
            style={{ borderColor: C.fog }}
          />
        </Field>

        <button
          type="submit"
          disabled={saving}
          className="mt-6 rounded-full px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          style={{ backgroundColor: C.blossom }}
        >
          {saving ? 'Guardando...' : 'Guardar configuración'}
        </button>
        {saved && <span className="ml-3 text-xs" style={{ color: C.mauve }}>Guardado ✓</span>}
      </form>
    </AdminShell>
  );
}
