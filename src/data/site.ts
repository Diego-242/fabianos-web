// Datos del negocio. Edita aquí el WhatsApp, los horarios y los locales.

export const SITE = {
  name: "Fabiano's",
  city: 'Cuenca',
  tagline: 'La mejor pizza de Cuenca',
  /** Número de WhatsApp en formato internacional, sin "+". PENDIENTE: reemplazar por el real. */
  whatsapp: '593000000000',
  timeZone: 'America/Guayaquil',
  englishSite: 'https://fabianosecuador.com/',
} as const;

/** Horario por día (0 = domingo). Tomado del sitio actual. */
export const HOURS: Record<number, { open: string; close: string }> = {
  0: { open: '12:30', close: '21:30' },
  1: { open: '12:30', close: '21:30' },
  2: { open: '12:30', close: '21:30' },
  3: { open: '12:30', close: '21:30' },
  4: { open: '15:00', close: '21:30' },
  5: { open: '12:30', close: '21:30' },
  6: { open: '12:30', close: '21:30' },
};

export const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export interface Local {
  id: string;
  name: string;
  zone: string;
  address: string;
  mapQuery: string;
}

export const LOCALES: Local[] = [
  {
    id: 'centro',
    name: "Fabiano's Centro",
    zone: 'Centro histórico',
    address: 'Presidente Córdova y Mariano Cueva',
    mapQuery: 'Presidente Córdova y Mariano Cueva, Cuenca, Ecuador',
  },
  {
    id: 'casa',
    name: 'Casa de Fabiano',
    zone: 'Parque Calderón',
    address: 'Calle Santa Ana, junto al Parque Calderón',
    mapQuery: 'Calle Santa Ana, Parque Calderón, Cuenca, Ecuador',
  },
  {
    id: 'zona-rosa',
    name: "Fabiano's Zona Rosa",
    zone: 'Zona Rosa',
    address: 'Eduardo Crespo Malo y Gran Colombia',
    mapQuery: 'Eduardo Crespo Malo y Gran Colombia, Cuenca, Ecuador',
  },
  {
    id: 'misicata',
    name: "Fabiano's Misicata",
    zone: 'Misicata',
    address: 'Primero de Mayo y Calle Avellaneda',
    mapQuery: 'Primero de Mayo y Avellaneda, Cuenca, Ecuador',
  },
  {
    id: 'challuabamba',
    name: "Fabiano's Challuabamba",
    zone: 'Challuabamba',
    address: 'Cultura Cosanga y Challuabamba',
    mapQuery: 'Challuabamba, Cuenca, Ecuador',
  },
];

/** Convierte una ruta interna en una URL que respeta el `base` de Astro (GitHub Pages). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export const money = (n: number): string => `$${n.toFixed(2)}`;
