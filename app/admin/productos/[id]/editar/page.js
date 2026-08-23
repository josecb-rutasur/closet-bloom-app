import AdminShell from '@/components/AdminShell';
import ProductForm from '@/components/ProductForm';

export default async function EditarProductoPage({ params }) {
  const { id } = await params;
  return (
    <AdminShell>
      <ProductForm productId={id} />
    </AdminShell>
  );
}
