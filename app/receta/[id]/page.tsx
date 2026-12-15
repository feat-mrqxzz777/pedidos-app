'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { supabase, Bebida, IMAGEN_DEFECTO } from '../../supabase';

function ContenidoReceta() {
  const params = useParams();
  const id = params?.id;
  const [bebida, setBebida] = useState<Bebida | null>(null);

  useEffect(() => {
    const obtenerReceta = async () => {
      const { data } = await supabase
        .from('bebidas')
        .select('*')
        .eq('id', id)
        .single();

      if (data) setBebida(data);
    };

    if (id) obtenerReceta();
  }, [id]);

  if (!bebida) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-300 p-6">
        <p>Cargando receta...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-2xl mx-auto space-y-4">
        <Link href="/" className="inline-block text-amber-400 text-sm hover:underline">
          ← Volver al catálogo
        </Link>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <img
            src={bebida.imagen || IMAGEN_DEFECTO}
            alt={bebida.nombre}
            className="w-full h-60 object-cover"
          />

          <div className="p-6 space-y-4">
            <h1 className="text-2xl font-bold text-white">{bebida.nombre}</h1>

            <div>
              <h2 className="text-sm font-bold text-amber-400 uppercase mb-1">Ingredientes:</h2>
              <p className="whitespace-pre-line bg-slate-800/70 p-3 rounded-xl text-sm text-slate-200">
                {bebida.ingredientes}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-bold text-amber-400 uppercase mb-1">Preparación:</h2>
              <p className="whitespace-pre-line bg-slate-800/70 p-3 rounded-xl text-sm text-slate-200">
                {bebida.preparacion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function VerReceta() {
  return (
    <Suspense fallback={<p className="min-h-screen bg-slate-950 text-slate-300 p-6">Cargando receta...</p>}>
      <ContenidoReceta />
    </Suspense>
  );
}