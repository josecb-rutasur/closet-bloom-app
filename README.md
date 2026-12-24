# Closet Bloom

Tienda de catálogo (sin carrito ni pasarela de pagos) construida con **Next.js + Supabase**.
Los clientes ven el catálogo y consultan tallas/disponibilidad por **WhatsApp**. El administrador
gestiona todo desde un panel protegido en `/admin`.

## 1. Requisitos previos

Ya deberías tener hecho (según lo que configuramos juntos):

- Un proyecto de Supabase creado.
- `closet-bloom-database.sql` ejecutado en el SQL Editor (crea las tablas).
- `closet-bloom-supabase-setup.sql` ejecutado (activa RLS, políticas y el bucket `product-images`).
- Un usuario admin creado en **Authentication → Users** (con email + contraseña).

## 2. Instalar y configurar el proyecto

```bash
npm install
cp .env.local.example .env.local
```

Abre `.env.local` y completa con los datos de tu proyecto
(Supabase Dashboard → **Project Settings → API**):

```
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-o-publishable-key
```

> Según cuándo creaste el proyecto, esa clave puede aparecer como **"anon public"** o
> **"publishable"** en el dashboard — usa la que veas ahí, ambas funcionan igual para este archivo.

## 3. Correr en local

```bash
npm run dev
```

Abre `http://localhost:3000` — ahí está la tienda pública.
Entra a `http://localhost:3000/admin/login` con el email y contraseña del usuario admin que creaste
en Supabase Authentication.

## 4. Cómo se organiza

```
app/
  page.js                     -> tienda pública (home)
  producto/[id]/page.js       -> ficha de un producto
  admin/login/page.js         -> login del panel (Supabase Auth)
  admin/productos/page.js     -> listado + eliminar
  admin/productos/nuevo/      -> crear producto
  admin/productos/[id]/editar -> editar producto
  admin/configuracion/page.js -> nombre de tienda + número de WhatsApp
components/                   -> piezas de UI reutilizables
lib/palette.js                -> paleta de colores, categorías, tallas y helpers
lib/supabase/                 -> clientes de Supabase (browser y server)
middleware.js                 -> protege /admin y refresca la sesión
```

## 5. Subir fotos reales (en vez de pegar URLs)

Por ahora, el formulario de producto pide la URL de cada imagen. Para subir el archivo directo desde
tu computadora, la función que necesitas agregar en el formulario es:

```js
const path = `${crypto.randomUUID()}-${file.name}`;
const { error } = await supabase.storage.from('product-images').upload(path, file);
const { data } = supabase.storage.from('product-images').getPublicUrl(path);
// data.publicUrl es la URL que se guarda en product_images.image_url
```

Si quieres, en otro mensaje te agrego el `<input type="file">` y la lógica de subida directamente
en `components/ProductForm.js`.

## 6. Desplegar a producción (Vercel)

1. Sube este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), importa el repositorio.
3. Agrega las mismas variables de entorno (`NEXT_PUBLIC_SUPABASE_URL`,
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`) en **Project Settings → Environment Variables**.
4. Deploy. Cada vez que subas cambios al repositorio, Vercel vuelve a desplegar automáticamente.

## 7. Notas de seguridad

- Nunca copies la **service_role key** de Supabase a este proyecto ni al frontend — solo se usa la
  **anon/publishable key**, que es segura para exponer en el navegador porque todo el acceso está
  controlado por las políticas RLS del archivo `closet-bloom-supabase-setup.sql`.
- El guardado de un producto (imágenes, colores, tallas) se hace en varios pasos, no en una sola
  transacción. Para un catálogo de este tamaño es suficiente, pero si más adelante quieres que sea
  100% atómico, se puede mover esa lógica a una función de Postgres (`RPC`) — avísame si lo quieres.

## 8. Funciones disponibles

- Buscar prendas sin importar tildes ni mayúsculas.
- Ver en la ficha cuánto se ahorra en una prenda con descuento.
- Ordenar el catálogo por precio, considerando el descuento.

## 9. Tests y convenciones

- Correr los tests en local: `npm test` (Node 22.7 o superior).
- Tests: se ejecutan en cada PR con GitHub Actions (workflow CI, job `tests`).
- Rama: `CB-<n>-<descripcion-corta>` · Commit: `CB-<n> <Verbo> <qué cambia>` · PR: `CB-<n> <título en Jira>`.
- Acuerdos completos: [docs/acuerdos-de-trabajo.md](docs/acuerdos-de-trabajo.md).
