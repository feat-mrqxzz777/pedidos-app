import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export interface Bebida {
  id: number;
  nombre: string;
  categoria: string;
  tiempo: string;
  imagen: string;
  ingredientes: string;
  preparacion: string;
}

export const IMAGEN_DEFECTO =
  'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600';