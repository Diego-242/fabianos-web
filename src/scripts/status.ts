// Estado "abierto / cerrado" según la hora de Cuenca.
import { HOURS, SITE } from '../data/site';

const toMin = (t: string): number => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

function nowInCuenca(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SITE.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
}

export interface OpenState {
  open: boolean;
  text: string;
  today: number;
}

export function openState(): OpenState {
  const { day, minutes } = nowInCuenca();
  const h = HOURS[day];
  const o = toMin(h.open);
  const c = toMin(h.close);
  if (minutes >= o && minutes < c) {
    const left = c - minutes;
    return {
      open: true,
      today: day,
      text: left <= 60 ? `Abierto · cierra en ${left} min` : `Abierto ahora · hasta las ${h.close}`,
    };
  }
  if (minutes < o) return { open: false, today: day, text: `Cerrado · hoy abrimos a las ${h.open}` };
  const next = (day + 1) % 7;
  return {
    open: false,
    today: day,
    text: `Cerrado · abrimos mañana a las ${HOURS[next].open}`,
  };
}

export function renderStatus(): void {
  const s = openState();
  document.querySelectorAll<HTMLElement>('[data-status]').forEach((el) => {
    el.classList.toggle('is-open', s.open);
    el.classList.toggle('is-closed', !s.open);
    const t = el.querySelector('[data-status-text]');
    if (t) t.textContent = s.text;
  });
  document.querySelectorAll<HTMLElement>('[data-day]').forEach((el) => {
    el.classList.toggle('today', Number(el.dataset.day) === s.today);
  });
}
