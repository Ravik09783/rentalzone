// Unsaved changes are kept in localStorage per page so a closed tab or a
// crashed browser loses nothing. The editor offers to restore a draft that is
// newer than the saved copy.

const storageKey = (slug) => `rz-editor-draft:${slug}`;

export function readDraft(slug) {
  try {
    const raw = window.localStorage.getItem(storageKey(slug));
    if (!raw) return null;
    const draft = JSON.parse(raw);
    return draft && typeof draft === "object" && draft.content ? draft : null;
  } catch {
    return null;
  }
}

export function writeDraft(slug, content, savedAt) {
  try {
    window.localStorage.setItem(storageKey(slug), JSON.stringify({ content, at: new Date().toISOString(), savedAt }));
  } catch {
    // Storage full or blocked: drafts are a convenience, not a requirement.
  }
}

export function clearDraft(slug) {
  try {
    window.localStorage.removeItem(storageKey(slug));
  } catch {
    // ignore
  }
}

// The draft found when the editor opened, read once per page and kept stable
// so it can be used as a useSyncExternalStore snapshot. Autosaving later does
// not change it; the prompt only asks about what was there at the start.
const initialDrafts = new Map();

export function getInitialDraft(slug) {
  if (!initialDrafts.has(slug)) initialDrafts.set(slug, readDraft(slug));
  return initialDrafts.get(slug);
}

export function forgetInitialDraft(slug) {
  initialDrafts.delete(slug);
}

export const subscribeToNothing = () => () => {};
export const noDraft = () => null;
