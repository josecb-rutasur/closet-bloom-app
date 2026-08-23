'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Check, Loader2, Upload } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { C } from '@/lib/palette';
import Field from './Field';

const MAX_FILE_MB = 8;
const BUCKET = 'product-images';

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

// Genera un slug (identificador de URL) a partir del título, ej:
// "Vestido Rojo H&M" -> "vestido-rojo-hm-a1b2c3"
// Se agrega un sufijo random al final para garantizar que sea único,
// incluso si dos productos tienen el mismo título.
function slugify(text) {
  const base = text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita tildes
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${base || 'producto'}-${Math.random().toString(36).slice(2, 8)}`;
}

// Si la URL es de nuestro bucket, extrae el "path" interno para poder borrarla
// de Storage más adelante. Si es una URL externa, devuelve null (no se toca).
function pathFromPublicUrl(url) {
  const marker = `/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i === -1 ? null : url.slice(i + marker.length);
}

const emptyForm = {
  title: '',
  categoryId: '',
  description: '',
  price: '',
  hasDiscount: false,
  discountPercent: '',
  isSoldOut: false,
  colorIds: [],
  sizeIds: [],
};

export default function ProductForm({ productId }) {
  const router = useRouter();
  const supabase = createClient();

  // folder dentro del bucket para organizar las fotos de este producto
  const [folderId] = useState(() => productId || crypto.randomUUID());

  const [categories, setCategories] = useState([]);
  const [colorOptions, setColorOptions] = useState([]);
  const [sizeOptions, setSizeOptions] = useState([]);
  const [form, setForm] = useState(emptyForm);
  // cada slot: { key, url, path, uploading, error }
  const [images, setImages] = useState([{ key: uid(), url: '', path: null, uploading: false, error: '' }]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    async function loadOptionsAndProduct() {
      const [{ data: cats }, { data: colors }, { data: sizes }] = await Promise.all([
        supabase.from('categories').select('id, name').order('sort_order'),
        supabase.from('colors').select('id, name, hex_code').order('name'),
        supabase.from('sizes').select('id, label, sort_order').order('sort_order'),
      ]);
      setCategories(cats || []);
      setColorOptions(colors || []);
      setSizeOptions(sizes || []);

      if (productId) {
        const { data: p } = await supabase
          .from('products')
          .select(
            `
            *,
            product_images ( image_url, display_order ),
            product_colors ( color_id ),
            product_sizes ( size_id )
          `
          )
          .eq('id', productId)
          .single();

        if (p) {
          setForm({
            title: p.title,
            categoryId: p.category_id || '',
            description: p.description || '',
            price: String(p.price),
            hasDiscount: p.has_discount,
            discountPercent: p.discount_percentage ? String(p.discount_percentage) : '',
            isSoldOut: p.is_sold_out || false,
            colorIds: (p.product_colors || []).map((c) => c.color_id),
            sizeIds: (p.product_sizes || []).map((s) => s.size_id),
          });
          if (p.product_images?.length) {
            setImages(
              p.product_images.map((img) => ({
                key: uid(),
                url: img.image_url,
                path: pathFromPublicUrl(img.image_url),
                uploading: false,
                error: '',
              }))
            );
          }
        }
      } else if (cats && cats.length) {
        setForm((f) => ({ ...f, categoryId: cats[0].id }));
      }
      setLoading(false);
    }
    loadOptionsAndProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const setSlot = (key, patch) => {
    setImages((prev) => prev.map((s) => (s.key === key ? { ...s, ...patch } : s)));
  };

  const addImageSlot = () => setImages((prev) => [...prev, { key: uid(), url: '', path: null, uploading: false, error: '' }]);

  const removeImageSlot = async (key) => {
    const slot = images.find((s) => s.key === key);
    setImages((prev) => (prev.length > 1 ? prev.filter((s) => s.key !== key) : [{ key: uid(), url: '', path: null, uploading: false, error: '' }]));
    if (slot?.path) {
      supabase.storage.from(BUCKET).remove([slot.path]).catch(() => {});
    }
  };

  const uploadFile = async (key, file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setSlot(key, { error: 'Ese archivo no es una imagen.' });
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setSlot(key, { error: `La foto pesa demasiado (máximo ${MAX_FILE_MB} MB).` });
      return;
    }

    setSlot(key, { uploading: true, error: '' });

    const ext = file.name.includes('.') ? file.name.split('.').pop() : 'jpg';
    const path = `${folderId}/${crypto.randomUUID()}.${ext}`;

    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    });

    if (uploadError) {
      setSlot(key, { uploading: false, error: 'No se pudo subir la foto: ' + uploadError.message });
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    setSlot(key, { uploading: false, url: data.publicUrl, path, error: '' });
  };

  const toggleColor = (id) =>
    set('colorIds', form.colorIds.includes(id) ? form.colorIds.filter((c) => c !== id) : [...form.colorIds, id]);
  const toggleSize = (id) =>
    set('sizeIds', form.sizeIds.includes(id) ? form.sizeIds.filter((s) => s !== id) : [...form.sizeIds, id]);

  const validate = () => {
    const errs = [];
    if (!form.title.trim()) errs.push('El título es obligatorio.');
    const priceNum = parseFloat(form.price);
    if (!form.price || isNaN(priceNum) || priceNum <= 0) errs.push('Ingresa un precio válido, mayor a 0.');
    if (form.hasDiscount) {
      const dNum = parseFloat(form.discountPercent);
      if (!form.discountPercent || isNaN(dNum) || dNum <= 0 || dNum > 90)
        errs.push('El descuento debe ser un número entre 1 y 90.');
    }
    if (images.some((s) => s.uploading)) errs.push('Espera a que terminen de subirse las fotos.');
    const readyImages = images.filter((s) => s.url).map((s) => s.url);
    if (readyImages.length === 0) errs.push('Agrega al menos una foto de la prenda.');
    if (form.colorIds.length === 0) errs.push('Selecciona al menos un color.');
    if (form.sizeIds.length === 0) errs.push('Selecciona al menos una talla.');
    if (!form.categoryId) errs.push('Selecciona una categoría.');
    return { errs, cleanImages: readyImages, priceNum };
  };

  const submit = async (e) => {
    e.preventDefault();
    const { errs, cleanImages, priceNum } = validate();
    if (errs.length) {
      setErrors(errs);
      return;
    }
    setErrors([]);
    setSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const payload = {
      title: form.title.trim(),
      category_id: form.categoryId,
      description: form.description.trim(),
      price: priceNum,
      has_discount: form.hasDiscount,
      discount_percentage: form.hasDiscount ? parseFloat(form.discountPercent) : 0,
      is_sold_out: form.isSoldOut,
    };

    let id = productId;

    if (id) {
      const { error: updErr } = await supabase.from('products').update(payload).eq('id', id);
      if (updErr) {
        setErrors(['No se pudo guardar el producto: ' + updErr.message]);
        setSaving(false);
        return;
      }
    } else {
      const { data: inserted, error: insErr } = await supabase
        .from('products')
        .insert({ ...payload, slug: slugify(form.title), created_by: user?.id })
        .select('id')
        .single();
      if (insErr) {
        setErrors(['No se pudo crear el producto: ' + insErr.message]);
        setSaving(false);
        return;
      }
      id = inserted.id;
    }

    // Nota: por simplicidad, las tablas de relación (imágenes, colores, tallas)
    // se reemplazan por completo en cada guardado: se borran y se vuelven a
    // insertar con la selección actual del formulario.
    await supabase.from('product_images').delete().eq('product_id', id);
    await supabase.from('product_colors').delete().eq('product_id', id);
    await supabase.from('product_sizes').delete().eq('product_id', id);

    const imgRows = cleanImages.map((url, i) => ({ product_id: id, image_url: url, display_order: i, is_primary: i === 0 }));
    const colorRows = form.colorIds.map((color_id) => ({ product_id: id, color_id }));
    const sizeRows = form.sizeIds.map((size_id) => ({ product_id: id, size_id }));

    const [imgRes, colorRes, sizeRes] = await Promise.all([
      imgRows.length ? supabase.from('product_images').insert(imgRows) : Promise.resolve({ error: null }),
      colorRows.length ? supabase.from('product_colors').insert(colorRows) : Promise.resolve({ error: null }),
      sizeRows.length ? supabase.from('product_sizes').insert(sizeRows) : Promise.resolve({ error: null }),
    ]);

    const relErr = imgRes.error || colorRes.error || sizeRes.error;
    if (relErr) {
      setErrors(['El producto se guardó, pero hubo un problema con imágenes/colores/tallas: ' + relErr.message]);
      setSaving(false);
      return;
    }

    router.push('/admin/productos');
    router.refresh();
  };

  if (loading) return <p className="text-sm opacity-60">Cargando...</p>;

  return (
    <form onSubmit={submit}>
      <a href="/admin/productos" className="text-xs flex items-center gap-1 opacity-70 hover:opacity-100 mb-4 w-fit">
        <ArrowLeft size={14} /> Volver al listado
      </a>
      <p className="font-display text-2xl mb-6" style={{ color: C.green }}>
        {productId ? 'Editar producto' : 'Nuevo producto'}
      </p>

      {errors.length > 0 && (
        <div className="rounded-2xl p-4 mb-5 text-xs" style={{ backgroundColor: '#F3D9D8', color: '#7A2E2E' }}>
          <ul className="list-disc pl-4 space-y-0.5">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Título de la prenda">
          <input
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Ej. Vestido Nixie"
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
        </Field>

        <Field label="Categoría">
          <select
            value={form.categoryId}
            onChange={(e) => set('categoryId', e.target.value)}
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none bg-white"
            style={{ borderColor: C.fog }}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Descripción" className="mt-5">
        <textarea
          value={form.description}
          onChange={(e) => set('description', e.target.value)}
          rows={3}
          placeholder="Tela, calce, detalles de la prenda..."
          className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none resize-none"
          style={{ borderColor: C.fog }}
        />
      </Field>

      <div className="grid sm:grid-cols-2 gap-5 mt-5">
        <Field label="Precio (S/)">
          <input
            type="number"
            step="0.10"
            min="0"
            value={form.price}
            onChange={(e) => set('price', e.target.value)}
            placeholder="0.00"
            className="w-full rounded-xl px-3 py-2.5 text-sm border outline-none"
            style={{ borderColor: C.fog }}
          />
        </Field>

        <Field label="Descuento">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.hasDiscount}
                onChange={(e) => set('hasDiscount', e.target.checked)}
                className="w-4 h-4"
              />
              Tiene descuento
            </label>
            {form.hasDiscount && (
              <input
                type="number"
                min="1"
                max="90"
                value={form.discountPercent}
                onChange={(e) => set('discountPercent', e.target.value)}
                placeholder="%"
                className="w-20 rounded-xl px-3 py-2 text-sm border outline-none"
                style={{ borderColor: C.fog }}
              />
            )}
          </div>
        </Field>

        <Field label="Disponibilidad">
          <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.isSoldOut}
              onChange={(e) => set('isSoldOut', e.target.checked)}
              className="w-4 h-4"
            />
            Marcar como agotado
          </label>
          <p className="text-[11px] mt-1 opacity-60">
            Se mostrará en la tienda con una etiqueta de "Agotado", sin quitarla del catálogo.
          </p>
        </Field>
      </div>

      <Field label="Fotos de la prenda" className="mt-5">
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {images.map((slot) => (
            <div key={slot.key} className="relative aspect-[3/4] rounded-xl overflow-hidden border" style={{ borderColor: C.fog }}>
              {slot.url ? (
                <>
                  <img src={slot.url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImageSlot(slot.key)}
                    className="absolute top-1 right-1 bg-white/90 rounded-full p-1"
                  >
                    <Trash2 size={13} color="#B23A3A" />
                  </button>
                </>
              ) : slot.uploading ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1" style={{ backgroundColor: C.fog }}>
                  <Loader2 size={18} className="animate-spin" color={C.green} />
                  <span className="text-[10px]" style={{ color: C.green }}>Subiendo...</span>
                </div>
              ) : (
                <label
                  className="w-full h-full flex flex-col items-center justify-center gap-1 cursor-pointer text-center px-1"
                  style={{ backgroundColor: C.fog }}
                >
                  <Upload size={16} color={C.green} />
                  <span className="text-[10px]" style={{ color: C.green }}>Subir foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => uploadFile(slot.key, e.target.files?.[0])}
                  />
                </label>
              )}
              {slot.error && (
                <p className="absolute bottom-0 left-0 right-0 text-[9px] text-center px-1 py-0.5" style={{ backgroundColor: '#F3D9D8', color: '#7A2E2E' }}>
                  {slot.error}
                </p>
              )}
              {images.length > 1 && !slot.uploading && !slot.url && (
                <button
                  type="button"
                  onClick={() => removeImageSlot(slot.key)}
                  className="absolute top-1 right-1 bg-white/90 rounded-full p-1"
                >
                  <Trash2 size={13} color="#B23A3A" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button type="button" onClick={addImageSlot} className="flex items-center gap-1 text-xs font-medium mt-3" style={{ color: C.mauve }}>
          <Plus size={14} /> Agregar otra foto
        </button>
        <p className="text-[11px] mt-1 opacity-60">
          Toca "Subir foto" para elegirla desde tu galería, tu cámara o tus archivos. Máximo {MAX_FILE_MB} MB por foto.
        </p>
      </Field>

      <Field label="Color de la prenda (elige uno o varios)" className="mt-5">
        <div className="flex gap-2 flex-wrap">
          {colorOptions.map((c) => {
            const active = form.colorIds.includes(c.id);
            return (
              <button
                type="button"
                key={c.id}
                onClick={() => toggleColor(c.id)}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border"
                style={{ borderColor: active ? C.blossom : C.fog, backgroundColor: active ? '#fff' : 'transparent' }}
              >
                <span className="w-3 h-3 rounded-full border" style={{ backgroundColor: c.hex_code, borderColor: C.fog }} />
                {c.name}
                {active && <Check size={12} color={C.blossom} />}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="Talla de la prenda (elige una o varias)" className="mt-5">
        <div className="flex gap-2 flex-wrap">
          {sizeOptions.map((s) => {
            const active = form.sizeIds.includes(s.id);
            return (
              <button
                type="button"
                key={s.id}
                onClick={() => toggleSize(s.id)}
                className="text-xs px-3 py-1.5 rounded-full border"
                style={{
                  borderColor: active ? C.blossom : C.fog,
                  backgroundColor: active ? C.blossom : 'transparent',
                  color: active ? '#fff' : C.ink,
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </Field>

      <div className="flex items-center gap-3 mt-8">
        <button
          type="submit"
          disabled={saving || images.some((s) => s.uploading)}
          className="rounded-full px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          style={{ backgroundColor: C.blossom }}
        >
          {saving ? 'Guardando...' : 'Guardar producto'}
        </button>
        <a href="/admin/productos" className="rounded-full px-6 py-2.5 text-sm" style={{ backgroundColor: C.fog }}>
          Cancelar
        </a>
      </div>
    </form>
  );
}