'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase, IMAGEN_DEFECTO } from '../../../supabase';

function FormularioEditar() {
  const params = useParams();
  const id = params?.id;
  const router = useRouter();

  const [nombre, setNombre] = useState('');
  const [ingredientes, setIngredientes] = useState('');
  const [preparacion, setPreparacion] = useState('');
  const [imagen, setImagen] = useState('');

  useEffect(() => {
    const cargarBebida = async () => {
      const { data } = await supabase
        .from('bebidas')
        .select('*')
        .eq('id', id)
        .single();

      if (data) {
        setNombre(data.nombre);
        setIngredientes(data.ingredientes);
        setPreparacion(data.preparacion);
        setImagen(data.imagen || '');
      }
    };

    if (id) cargarBebida();
  }, [id]);

  const actualizarBebida = async (e: React.FormEvent) => {
    e.preventDefault();

    await supabase
      .from('bebidas')
      .update({
        nombre,
        ingredientes,
        preparacion,
        imagen: imagen.trim() || IMAGEN_DEFECTO,
      })
      .eq('id', id);

    router.push('/admin');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Editar Bebida</h1>

        <form onSubmit={actualizarBebida} className="space-y-4">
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
              Guardar Cambios
            </button>

            <Link
              href="/admin"
              className="px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-400 font-medium text-sm transition"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

export default function EditarBebida() {
  return (
    <Suspense fallback={<p className="min-h-screen bg-slate-950 text-slate-300 p-6">Cargando formulario...</p>}>
      <FormularioEditar />
    </Suspense>
  );
}