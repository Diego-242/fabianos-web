// Carrito: estado en localStorage, cajón lateral, botones "+" y aviso (toast).

export interface CartLine {
  key: string;
  name: string;
  price: number;
  qty: number;
}

const KEY = 'fabianos-cart-v1';
const EVENT = 'cart:change';

export function getCart(): CartLine[] {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save(lines: CartLine[]): void {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function addLine(key: string, name: string, price: number): void {
  const lines = getCart();
  const found = lines.find((l) => l.key === key);
  if (found) found.qty++;
  else lines.push({ key, name, price, qty: 1 });
  save(lines);
  toast(`✓ ${name} agregado`);
  bump();
}

export function changeQty(key: string, delta: number): void {
  const lines = getCart()
    .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
    .filter((l) => l.qty > 0);
  save(lines);
}

export function clearCart(): void {
  save([]);
}

export const cartTotal = (lines = getCart()): number => lines.reduce((s, l) => s + l.price * l.qty, 0);
export const cartCount = (lines = getCart()): number => lines.reduce((s, l) => s + l.qty, 0);
export const money = (n: number): string => `$${n.toFixed(2)}`;

export function onCartChange(fn: () => void): void {
  window.addEventListener(EVENT, fn);
  window.addEventListener('storage', (e) => e.key === KEY && fn());
}

export const escapeHtml = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

let toastTimer: number | undefined;
export function toast(text: string): void {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('show'), 1900);
}

function bump(): void {
  const b = document.getElementById('cartBtn');
  if (!b) return;
  b.classList.remove('bump');
  void b.offsetWidth;
  b.classList.add('bump');
}

/* ---------- Cajón lateral ---------- */

function drawer() {
  return {
    el: document.getElementById('drawer'),
    scrim: document.getElementById('scrim'),
    body: document.getElementById('drawerBody'),
    foot: document.getElementById('drawerFoot'),
    total: document.getElementById('drawerTotal'),
  };
}

export function openDrawer(): void {
  const d = drawer();
  d.el?.classList.add('open');
  d.scrim?.classList.add('open');
  d.el?.setAttribute('aria-hidden', 'false');
  d.el?.removeAttribute('inert');
}

export function closeDrawer(): void {
  const d = drawer();
  d.el?.classList.remove('open');
  d.scrim?.classList.remove('open');
  d.el?.setAttribute('aria-hidden', 'true');
  d.el?.setAttribute('inert', '');
}

function renderDrawer(): void {
  const d = drawer();
  if (!d.body || !d.foot || !d.total) return;
  const lines = getCart();
  d.total.textContent = money(cartTotal(lines));
  d.foot.hidden = lines.length === 0;
  if (!lines.length) {
    d.body.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🍕</div><p>Tu pedido está vacío.<br/>¡Agrega algo delicioso!</p></div>`;
    return;
  }
  d.body.innerHTML = lines
    .map(
      (l) => `
    <div class="line">
      <div><b>${escapeHtml(l.name)}</b><small>${money(l.price)} c/u</small></div>
      <div class="line-right">
        <div class="qty"><button data-qty="${escapeHtml(l.key)}" data-delta="-1" aria-label="Quitar uno">−</button><span>${l.qty}</span><button data-qty="${escapeHtml(l.key)}" data-delta="1" aria-label="Agregar uno">+</button></div>
        <b class="line-total">${money(l.price * l.qty)}</b>
      </div>
    </div>`,
    )
    .join('');
}

/** Actualiza el contador y total del botón del encabezado (se re-renderiza en cada página). */
export function renderBadge(): void {
  const lines = getCart();
  const count = document.getElementById('cartCount');
  const total = document.getElementById('cartTotalNav');
  if (count) count.textContent = String(cartCount(lines));
  if (total) total.textContent = money(cartTotal(lines));
}

let initialized = false;
export function initCart(): void {
  if (initialized) return;
  initialized = true;

  onCartChange(() => {
    renderDrawer();
    renderBadge();
  });

  // Delegación global: el documento persiste entre páginas con el ClientRouter.
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    const add = target.closest<HTMLElement>('[data-add]');
    if (add) {
      e.preventDefault();
      addLine(add.dataset.add!, add.dataset.name!, Number(add.dataset.price));
      return;
    }
    const q = target.closest<HTMLElement>('[data-qty]');
    if (q) {
      changeQty(q.dataset.qty!, Number(q.dataset.delta));
      return;
    }
    if (target.closest('#cartBtn')) {
      openDrawer();
      return;
    }
    if (target.closest('#scrim, #closeDrawer, [data-close-drawer]')) {
      closeDrawer();
    }
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeDrawer());
  document.addEventListener('astro:after-swap', closeDrawer);

  renderDrawer();
}
