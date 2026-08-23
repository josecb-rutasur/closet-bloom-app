import './globals.css';

export const metadata = {
  title: 'Closet Bloom',
  description: 'Prendas para florecer a tu manera. Consulta por WhatsApp.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="font-sans">{children}</body>
    </html>
  );
}
