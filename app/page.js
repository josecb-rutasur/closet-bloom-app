import { createClient } from '@/lib/supabase/server';
import StoreClient from '@/components/StoreClient';

export const revalidate = 0; // siempre datos frescos; ajustar si se quiere cache

export default async function HomePage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from('products')
    .select(
      `
      *,
      categories ( name ),
      product_images ( image_url, display_order, is_primary ),
      product_colors ( colors ( name, hex_code ) ),
      product_sizes ( sizes ( label, sort_order ) )
    `
    )
    .eq('is_active', true)
    .order('display_order', { foreignTable: 'product_images' })
    .order('created_at', { ascending: false });

  const { data: settings } = await supabase.from('site_settings').select('*').single();

  return (
    <StoreClient
      products={products || []}
      settings={settings || { store_name: 'Closet Bloom', whatsapp_number: '', whatsapp_default_message: '' }}
    />
  );
}