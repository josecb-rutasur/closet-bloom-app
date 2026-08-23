import { C } from '@/lib/palette';
import Sprig from './Sprig';

export default function Hero() {
  return (
    <section
      className="text-center px-6 pt-14 pb-10 sm:pt-20 sm:pb-14"
      style={{ backgroundColor: C.fog }}
    >
      <p className="uppercase text-xs tracking-[0.25em] mb-4" style={{ color: C.mauve }}>
        Nueva colección
      </p>
      <h1 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-2xl mx-auto" style={{ color: C.green }}>
        Prendas para florecer a tu manera
      </h1>
      <p className="mt-4 max-w-md mx-auto text-sm sm:text-base" style={{ color: C.ink, opacity: 0.8 }}>
        Piezas seleccionadas a mano, en colores tierra y siluetas cómodas. Consulta tallas y
        disponibilidad directo por WhatsApp.
      </p>
      <div className="flex justify-center mt-6">
        <Sprig color={C.blossom} />
      </div>
    </section>
  );
}
