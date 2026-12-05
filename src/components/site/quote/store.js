// The quote list lives in localStorage so it survives navigation and reloads.
// It is exposed as an external store for useSyncExternalStore: the server (and
// the first client render) see an empty list, then the stored one takes over
// without any setState-in-effect.

const KEY = "rz-quote-v1";
const EMPTY = [];

let items = null; // null = not read from storage yet
const listeners = new Set();

const clean = (list) =>
  Array.isArray(list)
    ? list
        .filter((it) => it && typeof it === "object" && typeof it.id === "string" && it.name)
        .map((it) => ({
          id: it.id,
          name: String(it.name),
          category: String(it.category ?? ""),
          price: String(it.price ?? ""),
          image: String(it.image ?? ""),
          icon: String(it.icon ?? ""),
          gradient: String(it.gradient ?? ""),
          qty: clampInt(it.qty, 1, 999, 1),
          days: clampInt(it.days, 1, 365, 1),
        }))
        .slice(0, 50)
    : EMPTY;

export function clampInt(value, min, max, fallback) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function read() {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? clean(JSON.parse(raw)) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function write(next) {
  items = next;
  try {
    if (next.length) window.localStorage.setItem(KEY, JSON.stringify(next));
    else window.localStorage.removeItem(KEY);
  } catch {
    // Private mode or full storage: the list still works for this page view.
  }
  listeners.forEach((fn) => fn());
}

function onStorage(e) {
  if (e.key === KEY || e.key === null) {
    items = read();
    listeners.forEach((fn) => fn());
  }
}

export function subscribe(listener) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function getSnapshot() {
  if (items === null) items = read();
  return items;
}

export const getServerSnapshot = () => EMPTY;

export function addItem(item) {
  const current = getSnapshot();
  const existing = current.find((it) => it.id === item.id);
  if (existing) {
    write(current.map((it) => (it.id === item.id ? { ...it, qty: clampInt(it.qty + (item.qty ?? 1), 1, 999, 1) } : it)));
    return;
  }
  write(clean([...current, { qty: 1, days: 1, ...item }]));
}

export function removeItem(id) {
  write(getSnapshot().filter((it) => it.id !== id));
}

export function updateItem(id, patch) {
  write(clean(getSnapshot().map((it) => (it.id === id ? { ...it, ...patch } : it))));
}

export function clearItems() {
  write(EMPTY);
}
