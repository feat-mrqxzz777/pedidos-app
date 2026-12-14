'use client';

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

interface Pedido {
  id: number;
  cliente: string;
  detalle: string;
  total: number;
}

export default function Home() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [cliente, setCliente] = useState('');
  const [detalle, setDetalle] = useState('');
  const [total, setTotal] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const cargarPedidos = async () => {
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      setErrorMsg('Error al cargar: ' + error.message);
      return;
    }

    setErrorMsg('');
    if (data) setPedidos(data);
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  const agregarPedido = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.from('pedidos').insert([
      { cliente, detalle, total: Number(total) },
    ]);

    if (error) {
      setErrorMsg('Error al guardar: ' + error.message);
      return;
    }

    setErrorMsg('');
    setCliente('');
    setDetalle('');
    setTotal('');
    cargarPedidos();
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <div className="max-w-xl mx-auto space-y-7">
        <h1 className="text-3xl font-bold text-center text-emerald-500">
          Pedidos Express
        </h1>

        <form onSubmit={agregarPedido} className="bg-slate-800 p-6 rounded-xl space-y-4 shadow-lg">
          <h2 className="text-lg font-semibold">Registrar Nuevo Pedido</h2>
          <input
            type="text"
            placeholder="Nombre del cliente"
            required
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-slate-700 text-white outline-none"
          />

          <input
            type="number"
            placeholder="Total ($ MXN)"
            required
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-slate-700 text-white outline-none"
          />

          <input
            type="text"
            placeholder="Detalle (Ej. 3x Tacos + 1x Agua)"
            required
            value={detalle}
            onChange={(e) => setDetalle(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-slate-700 text-white outline-none"
          />

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 rounded-lg transition"
          >
            Agregar Pedido
          </button>
        </form>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Pedidos activos</h2>

          {errorMsg && (
            <p className="bg-red-950 border border-red-500 text-red-300 p-3 rounded-lg text-sm">
              {errorMsg}
            </p>
          )}

          {pedidos.map((p) => (
            <div
              key={p.id}
              className="bg-slate-800 p-4 rounded-xl flex justify-between items-center border border-slate-700"
            >
              <div>
                <p className="font-bold text-white">{p.cliente}</p>
                <p className="text-sm text-slate-300">{p.detalle}</p>
              </div>
              <span className="text-emerald-400 font-bold text-lg">
                ${p.total} MXN
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}