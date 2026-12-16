// Dibuja una pizza en SVG con los ingredientes elegidos.
// Es una función pura: se usa en el servidor (HTML estático) y en el navegador.

type Draw = (x: string, y: string, r: number) => string;

export interface Topping {
  label: string;
  draw: Draw;
}

export const TOPPINGS: Record<string, Topping> = {
  pepperoni: {
    label: 'Pepperoni',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="12" fill="#a8281e"/><circle r="12" fill="none" stroke="#7d1b13" stroke-width="1.5"/><circle cx="-4" cy="-3" r="1.6" fill="#7d1b13"/><circle cx="4" cy="3" r="1.4" fill="#7d1b13"/><circle cx="3" cy="-5" r="1" fill="#7d1b13"/></g>`,
  },
  jamon: {
    label: 'Jamón',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-9" y="-7" width="18" height="14" rx="3" fill="#ec9e9e"/><rect x="-9" y="-7" width="18" height="4" rx="2" fill="#f6c3c3"/></g>`,
  },
  tocino: {
    label: 'Tocino',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-12 -3q4-4 8 0t8 0 8 0v6q-4-4-8 0t-8 0-8 0z" fill="#b5553c"/><path d="M-12 0q4-4 8 0t8 0 8 0" fill="none" stroke="#f0c0a8" stroke-width="1.2"/></g>`,
  },
  salchicha: {
    label: 'Salchicha italiana',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-8-5q6-5 12 0t4 9q-6 5-12 1t-4-10z" fill="#8c4a32"/><circle cx="-1" cy="0" r="1.3" fill="#c98a6a"/></g>`,
  },
  pollo: {
    label: 'Pollo',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9-4q3-6 10-4t8 6q0 7-8 7t-10-4z" fill="#e7c48d" stroke="#bb9358" stroke-width="1.2"/></g>`,
  },
  champinones: {
    label: 'Champiñones',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-10 0a10 9 0 0 1 20 0z" fill="#d9c5a6" stroke="#a88d68" stroke-width="1.2"/><rect x="-3.5" y="0" width="7" height="8" rx="2" fill="#efe2cc" stroke="#a88d68" stroke-width="1.2"/></g>`,
  },
  pimiento: {
    label: 'Pimiento',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-11 3q11-14 22 0" fill="none" stroke="#2f8a3a" stroke-width="4" stroke-linecap="round"/></g>`,
  },
  cebolla: {
    label: 'Cebolla',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="11" ry="8" fill="none" stroke="#e7cde9" stroke-width="2.6"/></g>`,
  },
  aceitunas: {
    label: 'Aceitunas',
    draw: (x, y) => `<g transform="translate(${x} ${y})"><circle r="6.5" fill="none" stroke="#231f1c" stroke-width="4"/></g>`,
  },
  pina: {
    label: 'Piña',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-9 -6h18l-4 13h-10z" fill="#f6d04d" stroke="#d9a821" stroke-width="1"/></g>`,
  },
  jalapeno: {
    label: 'Jalapeño',
    draw: (x, y) =>
      `<g transform="translate(${x} ${y})"><circle r="8" fill="#5fa043" stroke="#2f6b23" stroke-width="1.5"/><circle r="4" fill="#d9e6a8"/><circle cx="-1.5" cy="-1" r="1" fill="#f2f2d0"/><circle cx="1.6" cy="1.2" r="1" fill="#f2f2d0"/></g>`,
  },
  tomate: {
    label: 'Tomate cherry',
    draw: (x, y) =>
      `<g transform="translate(${x} ${y})"><circle r="11" fill="#e2412e"/><circle r="7.5" fill="#f2735f"/><circle cx="-2" cy="-1" r="1.2" fill="#ffe0a0"/><circle cx="2.5" cy="1.5" r="1.2" fill="#ffe0a0"/></g>`,
  },
  brocoli: {
    label: 'Brócoli',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-2" y="0" width="4" height="9" rx="2" fill="#8bb46a"/><circle cx="-5" cy="-2" r="5" fill="#3f7d2f"/><circle cx="4" cy="-3" r="5.5" fill="#3f7d2f"/><circle cx="0" cy="-7" r="5" fill="#4b8f38"/></g>`,
  },
  albahaca: {
    label: 'Albahaca',
    draw: (x, y, r) =>
      `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-12q11 9 0 24q-11-15 0-24z" fill="#3c8a3f"/><path d="M0-10v20" stroke="#2a5f2c" stroke-width="1"/></g>`,
  },
};

function base(): string {
  let s = `<circle cx="150" cy="150" r="142" fill="#d9944a"/><circle cx="150" cy="150" r="142" fill="none" stroke="#b9732f" stroke-width="3" stroke-dasharray="2 9"/><circle cx="150" cy="150" r="124" fill="#c63a24"/><path d="M150 34c40 2 70 18 92 46 18 26 26 52 20 86-6 30-22 54-50 72-30 18-62 26-96 16-32-10-58-30-72-62-12-28-14-58 0-88 14-30 40-56 70-66 12-3 24-4 36-4z" fill="#f4d27a"/>`;
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4;
    const rr = 20 + ((i * 37) % 90);
    s += `<circle cx="${(150 + Math.cos(a) * rr).toFixed(1)}" cy="${(150 + Math.sin(a) * rr).toFixed(1)}" r="${4 + (i % 4)}" fill="#f8e3a3" opacity=".8"/>`;
  }
  for (let i = 0; i < 10; i++) {
    const a = i * 1.7 + 0.5;
    const rr = 30 + ((i * 23) % 80);
    s += `<circle cx="${(150 + Math.cos(a) * rr).toFixed(1)}" cy="${(150 + Math.sin(a) * rr).toFixed(1)}" r="3" fill="#e2a84a" opacity=".6"/>`;
  }
  return s;
}

/** Devuelve el contenido interno de un <svg viewBox="0 0 300 300">. */
export function pizzaSVG(toppings: string[], animate = true): string {
  let s = base();
  toppings.forEach((key, k) => {
    const t = TOPPINGS[key];
    if (!t) return;
    const n = 9;
    for (let i = 0; i < n; i++) {
      const ang = i * 2.39996 + k * 0.9;
      const rad = 104 * Math.sqrt((i + 0.6) / n);
      const x = (150 + Math.cos(ang) * rad).toFixed(1);
      const y = (150 + Math.sin(ang) * rad).toFixed(1);
      const r = (i * 47 + k * 31) % 360;
      s += animate
        ? `<g class="topping" style="animation-delay:${i * 25}ms">${t.draw(x, y, r)}</g>`
        : t.draw(x, y, r);
    }
  });
  return s;
}
