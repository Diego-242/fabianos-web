import type { ImageMetadata } from 'astro';
import raw from './menu.json';

export type CategoryId =
  | 'pizzas'
  | 'pastas'
  | 'aperitivos'
  | 'del-horno'
  | 'hamburguesas'
  | 'sandwiches'
  | 'parrilla'
  | 'postres'
  | 'bebidas';

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  blurb: string;
  color: string;
}

export interface Dish {
  id: string;
  cat: CategoryId;
  name: string;
  price: number;
  /** El precio varía según tamaño u opción ("desde"). */
  from: boolean;
  desc: string;
  image: string | null;
}

export const CATEGORIES: Category[] = [
  { id: 'pizzas', name: 'Pizzas', short: 'Pizzas', blurb: 'Masa hecha en casa, horneada al momento. 18 recetas y una que armas tú.', color: '#D7351F' },
  { id: 'pastas', name: 'Pastas', short: 'Pastas', blurb: 'Clásicos italoamericanos y frutos del mar sobre espagueti, linguini o penne.', color: '#2F6B3A' },
  { id: 'aperitivos', name: 'Aperitivos y ensaladas', short: 'Aperitivos', blurb: 'Para abrir la mesa o compartir: alitas, calamares, wraps y ensaladas frescas.', color: '#E6A24B' },
  { id: 'del-horno', name: 'Stromboli y calzone', short: 'Del horno', blurb: 'Masa rellena, dorada y crujiente por fuera.', color: '#B5553C' },
  { id: 'hamburguesas', name: 'Hamburguesas', short: 'Hamburguesas', blurb: 'Carne de 130 g, con papas fritas y 2 alitas incluidas.', color: '#8A4B00' },
  { id: 'sandwiches', name: 'Sándwiches', short: 'Sándwiches', blurb: 'Pollo, pesto, embutidos italianos y mucho queso.', color: '#6B5E50' },
  { id: 'parrilla', name: 'A la parrilla', short: 'Parrilla', blurb: 'Cortes a la brasa con ensalada mixta, maíz y guarnición de papas.', color: '#3B2A1E' },
  { id: 'postres', name: 'Postres', short: 'Postres', blurb: 'Tiramisú, cannoli, cheesecake y más para cerrar con dulce.', color: '#B0476F' },
  { id: 'bebidas', name: 'Bebidas', short: 'Bebidas', blurb: 'Colas, jugos naturales y cerveza bien fría.', color: '#2F6F95' },
];

export const MENU: Dish[] = raw as Dish[];

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/menu/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

export function dishImage(d: Pick<Dish, 'image'>): ImageMetadata | null {
  if (!d.image) return null;
  return images[`../assets/menu/${d.image}`]?.default ?? null;
}

export const getCategory = (id: CategoryId): Category => CATEGORIES.find((c) => c.id === id)!;
export const dishesIn = (id: CategoryId): Dish[] => MENU.filter((d) => d.cat === id);
export const dishById = (id: string): Dish | undefined => MENU.find((d) => d.id === id);

export const BADGES: Record<string, string> = {
  'especial-de-fabianos': 'De la casa',
  'pizza-amante-de-la-carne': 'Popular',
  'plato-de-fabianos': 'Para compartir',
  'hamburguesa-con-queso-fabianos': 'De la casa',
  'espagueti-con-albondigas': 'Clásico',
  'filete-mignon': 'Premium',
  'linguini-carbonara': 'Favorito',
};

export const FEATURED = [
  'plato-de-fabianos',
  'especial-de-fabianos',
  'linguini-carbonara',
  'hamburguesa-con-queso-fabianos',
  'camarones-fritos',
  'pizza-suprema',
  'alitas-de-pollo',
  'cheesecake-con-moras',
];
