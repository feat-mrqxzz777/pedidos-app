'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, Bebida, IMAGEN_DEFECTO } from '../supabase';

export default function AdminPage() {
  const [bebidas, setBebidas] = useState<Bebida[]>([]);
  const [nombre, setNombre] = useState('');
  const [ingredientes, setIngredientes] = useState('');
  const [preparacion, setPreparacion] = useState('');
  const [imagen, setImagen] = useState('');

  const cargarBebidas = async () => {
    const { data } = await supabase
      .from('bebidas')
      .select('*')
      .order('id', { ascending: false });

    if (data) setBebidas(data);
  };

  useEffect(() => {
    cargarBebidas();
  }, []);

  const agregarBebida = async (e: React.FormEvent) => {
    e.preventDefault();

    await supabase.from('bebidas').insert([
      {
        nombre,
        ingredientes,
        preparacion,
        imagen: imagen.trim() || IMAGEN_DEFECTO,
      },
    ]);

    setNombre('');
    setIngredientes('');
    setPreparacion('');
    setImagen('');
    cargarBebidas();
  };

  const eliminarBebida = async (id: number) => {
    if (!confirm('¿Eliminar esta bebida?')) return;
    await supabase.from('bebidas').delete().eq('id', id);
    cargarBebidas();
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Nueva Bebida</h1>

        <form onSubmit={agregarBebida} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">
              Nombre de la Bebida
            </label>
            <input
              type="text"
              required
              placeholder="Ej. Frappé de Café Moka"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-900 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1.5">
              Ingredientes
            </label>
            <textarea
              rows={3}
              required
              placeholder="Ingredientes de la bebida..."
              value={ingredientes}
              onChange={(e) => setIngredientes(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-900 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1.5">
              Preparación
            </label>
            <textarea
              rows={3}
              required
              placeholder="Pasos de preparación..."
              value={preparacion}
              onChange={(e) => setPreparacion(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-900 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1.5">
              URL de la Imagen
            </label>
            <input
              type="url"
              placeholder="https://..."
              value={imagen}
              onChange={(e) => setImagen(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-900 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm transition"
            >
              Guardar Bebida
            </button>

            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 font-medium text-sm transition"
            >
              Cancelar
            </Link>
          </div>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white">Bebidas Guardadas</h2>

          {bebidas.map((b) => (
            <div
              key={b.id}
              className="bg-slate-900 px-4 py-3 rounded-xl flex justify-between items-center"
            >
              <span className="text-sm font-medium text-white">{b.nombre}</span>

              <div className="flex gap-2">
                <Link
                  href={`/admin/editar/${b.id}`}
                  className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-medium transition"
                >
                  Editar
                </Link>
                <button
                  onClick={() => eliminarBebida(b.id)}
                  className="px-3 py-1.5 rounded-full bg-red-950 hover:bg-red-900 text-red-300 text-xs font-medium transition"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}