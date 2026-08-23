import { C } from '@/lib/palette';
import Sprig from './Sprig';

export default function Footer({ storeName }) {
  return (
    <footer className="mt-6 pt-10 pb-8 px-6 text-center" style={{ backgroundColor: C.green, color: C.cream }}>
      <p className="font-display text-2xl">{storeName}</p>
      <p className="text-xs mt-2 opacity-80 max-w-sm mx-auto">
        Consultas de tallas, disponibilidad y envios, directo por WhatsApp. Sin carrito, sin
        vueltas, solo escribenos.
      </p>
      <div className="flex justify-center my-5">
        <Sprig color={C.berry} />
      </div>
    </footer>
  );
}