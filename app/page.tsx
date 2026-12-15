'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, Bebida, IMAGEN_DEFECTO } from './supabase';

export default function Home() {
  const [bebidas, setBebidas] = useState<Bebida[]>([]);
  const [buscar, setBuscar] = useState('');

  useEffect(() => {
    const cargarBebidas = async () => {
      const { data } = await supabase
        .from('bebidas')
        .select('*')
        .order('id', { ascending: false });

      if (data) setBebidas(data);
    };

    cargarBebidas();
  }, []);

  const filtradas = bebidas.filter((b) =>
    b.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
          <h1 className="text-2xl font-bold text-amber-400">Recetario de Bebidas</h1>
          <Link
            href="/admin"
            className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-2 rounded-lg text-sm transition"
          >
            Administrar
          </Link>
        </div>

        <input
          type="text"
          placeholder="Buscar bebida..."
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
          className="w-full p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm outline-none focus:border-amber-400"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filtradas.map((b) => (
            <div
              key={b.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <img
                  src={b.imagen || IMAGEN_DEFECTO}
                  alt={b.nombre}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4">
                  <h2 className="font-bold text-lg text-white">{b.nombre}</h2>
                </div>
              </div>

              <div className="p-4 pt-0">
                <Link
                  href={`/receta/${b.id}`}
                  className="block text-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold py-2 rounded-lg text-sm transition"
                >
                  Ver Receta
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}