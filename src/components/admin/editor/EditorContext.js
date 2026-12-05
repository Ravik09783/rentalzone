"use client";

import { createContext, useContext } from "react";
import { deepEqual, getAt } from "./utils";

// What every field needs: the content being edited, the saved copy and the
// defaults (for "modified" markers and resets), and a way to change a path.
//
//   const { value, update } = useField(path)
const EditorContext = createContext(null);

export const EditorProvider = EditorContext.Provider;

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error("useEditor must be used inside the page editor");
  return ctx;
}

export function useField(path) {
  const editor = useEditor();
  const value = getAt(editor.content, path);
  const savedValue = getAt(editor.saved, path);
  const defaultValue = getAt(editor.defaults, path);
  return {
    value,
    savedValue,
    defaultValue,
    modified: !deepEqual(value, savedValue),
    isDefault: deepEqual(value, defaultValue),
    hasDefault: defaultValue !== undefined,
    update: (next, options) => editor.update(path, next, options),
    revert: () => editor.update(path, savedValue),
    resetToDefault: () => editor.update(path, defaultValue),
    slug: editor.slug,
    linkOptions: editor.linkOptions,
  };
}
