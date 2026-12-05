// Pure helpers for the page editor: paths into the content object, deep
// equality, blank values for new list items, and link/URL checks.

export const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

export function deepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") {
    // Treat "" / undefined / null as the same empty value.
    return isEmpty(a) && isEmpty(b);
  }
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    return a.every((item, i) => deepEqual(item, b[i]));
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const key of keys) if (!deepEqual(a[key], b[key])) return false;
  return true;
}

const isEmpty = (v) => v === undefined || v === null || v === "";

export const pathKey = (path) => path.join("\u0000");

export function getAt(root, path) {
  let node = root;
  for (const key of path) {
    if (node === null || node === undefined) return undefined;
    node = node[key];
  }
  return node;
}

// Returns a copy of `root` with `value` at `path`; untouched branches are shared.
export function setAt(root, path, value) {
  if (path.length === 0) return value;
  const [key, ...rest] = path;
  const base = root ?? (typeof key === "number" ? [] : {});
  const next = Array.isArray(base) ? [...base] : { ...base };
  next[key] = setAt(base[key], rest, value);
  return next;
}

export const clone = (value) => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));

// A blank value for a field, used when the admin adds a list item.
export function emptyValue(field) {
  switch (field.type) {
    case "list":
      return [];
    case "group":
      return emptyItem(field.fields);
    case "link":
      return field.linkOnly ? "" : { label: "", href: "" };
    case "boolean":
      return false;
    case "number":
      return field.min ?? 0;
    case "icon":
    case "select":
      return field.options?.[0]?.value ?? "";
    default:
      return "";
  }
}

export const emptyItem = (fields) => Object.fromEntries(fields.map((f) => [f.key, emptyValue(f)]));

export function move(array, from, to) {
  const next = [...array];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function itemTitle(field, item, index) {
  const fallback = `${field.itemLabel ?? "Item"} ${index + 1}`;
  if (field.of === "text") return typeof item === "string" && item.trim() ? item : fallback;
  const raw = field.titleKey ? item?.[field.titleKey] : undefined;
  const title = typeof raw === "object" && raw !== null ? raw.label : raw;
  return typeof title === "string" && title.trim() ? title : typeof title === "number" ? String(title) : fallback;
}

export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/* ───────── links and URLs ───────── */

export const HREF_PATTERN = /^(\/(?!\/)|#|tel:|mailto:|https?:\/\/)/i;

export function hrefWarning(href) {
  const value = String(href ?? "").trim();
  if (!value || HREF_PATTERN.test(value)) return null;
  if (/^www\./i.test(value) || /^[a-z0-9-]+\.[a-z]{2,}(\/|$)/i.test(value)) return "Web addresses need to start with https://";
  if (/^\+?\d[\d\s-]{6,}$/.test(value)) return "Phone numbers need to start with tel: (for example tel:+917986584344)";
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Email addresses need to start with mailto:";
  return "Use a page (/contact), a section (#equipment), tel:, mailto: or a full https:// address.";
}

export function imageUrlWarning(url) {
  const value = String(url ?? "").trim();
  if (!value) return null;
  if (/^(https?:\/\/|\/(?!\/)|data:image\/)/i.test(value)) return null;
  return "Image addresses usually start with https://";
}

export const DEFAULT_TEL = "tel:+917986584344";

export const LINK_KIND_SECTION = "#equipment";

export function linkKind(href, pageOptions) {
  const value = String(href ?? "").trim();
  if (!value) return "";
  if (pageOptions.some((o) => o.value === value)) return value;
  if (value === LINK_KIND_SECTION) return LINK_KIND_SECTION;
  if (/^tel:/i.test(value)) return "tel";
  if (/^mailto:/i.test(value)) return "mailto";
  return "custom";
}

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export const formatTime = (iso) => new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
