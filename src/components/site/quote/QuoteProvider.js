"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { defaults as productDefaults } from "@/content/pages/products";
import { defaults as siteDefaults } from "@/content/pages/site";
import * as store from "./store";
import QuoteDrawer from "./QuoteDrawer";

// The quote list ("add equipment to your enquiry"), available on every page.
//
//   const { items, count, add, remove, update, clear, isOpen, open, close } = useQuote();
//
// Items are kept in localStorage (see store.js) and the drawer is mounted here
// so it opens from the header on any page. Labels come from the products page
// (`quote` group) and the WhatsApp number from the site settings: pass them as
// `labels` / `site` props from the layout; the products page also passes its
// own (possibly admin-edited) copy through `configure()` when it mounts.

const noop = () => {};
const FALLBACK = {
  items: [],
  count: 0,
  add: noop,
  remove: noop,
  update: noop,
  clear: noop,
  isOpen: false,
  open: noop,
  close: noop,
  toggle: noop,
  configure: noop,
  labels: productDefaults.quote,
};

const QuoteContext = createContext(FALLBACK);

export const useQuote = () => useContext(QuoteContext);

// Runtime configuration (site contact + labels) as a tiny external store, so a
// page can hand its content to the drawer without setState in an effect.
let config = { site: null, labels: null };
const configListeners = new Set();
const subscribeConfig = (fn) => {
  configListeners.add(fn);
  return () => configListeners.delete(fn);
};
const getConfig = () => config;
const setConfig = (next) => {
  if (next?.site === config.site && next?.labels === config.labels) return;
  config = { site: next?.site ?? config.site, labels: next?.labels ?? config.labels };
  configListeners.forEach((fn) => fn());
};

export default function QuoteProvider({ site, labels, children }) {
  const items = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);
  const configured = useSyncExternalStore(subscribeConfig, getConfig, getConfig);
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  const resolvedSite = configured.site ?? site ?? siteDefaults;
  const resolvedLabels = useMemo(
    () => ({ ...productDefaults.quote, ...(labels ?? {}), ...(configured.labels ?? {}) }),
    [labels, configured.labels]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      add: store.addItem,
      remove: store.removeItem,
      update: store.updateItem,
      clear: store.clearItems,
      isOpen,
      open,
      close,
      toggle,
      configure: setConfig,
      labels: resolvedLabels,
    }),
    [items, isOpen, open, close, toggle, resolvedLabels]
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDrawer site={resolvedSite} labels={resolvedLabels} />
    </QuoteContext.Provider>
  );
}
