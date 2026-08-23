/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Permite mostrar imágenes servidas desde tu bucket de Supabase Storage.
      // Reemplaza "TU-PROYECTO" por el ID real de tu proyecto de Supabase
      // (lo ves en la URL del dashboard: https://TU-PROYECTO.supabase.co)
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

module.exports = nextConfig;
