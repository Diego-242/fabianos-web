# Fabiano's Cuenca: propuesta de sitio web

Rediseño del sitio de Fabiano's (pizzería en Cuenca, Ecuador), hecho con [Astro](https://astro.build) y TypeScript.

## Páginas

| Ruta | Contenido |
| --- | --- |
| `/` | Portada: hero con fotos reales, categorías, favoritos, adelanto de "Arma tu pizza", locales y pasos para pedir |
| `/menu/` | Menú completo (77 platos) con buscador instantáneo |
| `/menu/<categoria>/` | Una página por categoría (pizzas, pastas, aperitivos, del horno, hamburguesas, sándwiches, parrilla, postres, bebidas) |
| `/arma-tu-pizza/` | Constructor interactivo: elige 3 ingredientes y se dibujan sobre la pizza |
| `/locales/` | 5 locales con mapa, "cómo llegar" y horario que resalta el día de hoy |
| `/pedido/` | Resumen, datos de entrega y envío del pedido por WhatsApp |

## Funciones

- Navegación entre páginas con transiciones (`ClientRouter`), sin recargar.
- Carrito guardado en `localStorage`, con cajón lateral y contador en el encabezado.
- Indicador "Abierto / Cerrado" en vivo según la hora de Cuenca.
- El pedido se envía como mensaje de WhatsApp ya armado, en lugar de la llamada de confirmación del sitio actual.
- Imágenes optimizadas a WebP por `astro:assets`.
- Diseño adaptable (móvil, tableta, escritorio) y respeto a `prefers-reduced-motion`.

## Antes de publicar

Edita `src/data/site.ts`:

- `whatsapp`: el número es un ejemplo (`593000000000`). Pon el número real.
- `HOURS` y `LOCALES`: los horarios y direcciones salen del sitio actual. Confírmalos con el negocio.

Las fotos de los platos están en `src/assets/menu/` y los datos del menú en `src/data/menu.json`.

## Comandos

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview
npx astro check  # revisión de tipos
```

## Publicar en GitHub Pages

El workflow `.github/workflows/deploy.yml` se ejecuta a mano: **Actions → Publicar en GitHub Pages → Run workflow**.
Antes de ejecutarlo, activa **Settings → Pages → Source: GitHub Actions**. GitHub Pages exige que el repositorio sea público, salvo en los planes de pago.
