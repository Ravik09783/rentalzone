// Editor state: the content being edited, the last saved copy, and a bounded
// undo/redo history. Pure reducer so it stays predictable (and testable).

import { deepEqual, pathKey, setAt } from "./utils";

export const HISTORY_LIMIT = 100;
// Keystrokes on the same field within this window are one undo step.
const COALESCE_MS = 1000;

export function initialEditorState({ content, savedAt }) {
  return { content, saved: content, savedAt, past: [], future: [], lastEdit: null };
}

export function editorReducer(state, action) {
  switch (action.type) {
    case "set": {
      const next = setAt(state.content, action.path, action.value);
      if (deepEqual(next, state.content)) return state;
      const key = pathKey(action.path);
      const merge =
        action.coalesce && state.lastEdit && state.lastEdit.key === key && action.at - state.lastEdit.at < COALESCE_MS;
      return {
        ...state,
        content: next,
        past: merge ? state.past : [...state.past.slice(-(HISTORY_LIMIT - 1)), state.content],
        future: [],
        lastEdit: { key, at: action.at },
      };
    }
    case "replace": {
      if (deepEqual(action.content, state.content)) return state;
      return {
        ...state,
        content: action.content,
        past: [...state.past.slice(-(HISTORY_LIMIT - 1)), state.content],
        future: [],
        lastEdit: null,
      };
    }
    case "undo": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        content: previous,
        past: state.past.slice(0, -1),
        future: [state.content, ...state.future].slice(0, HISTORY_LIMIT),
        lastEdit: null,
      };
    }
    case "redo": {
      if (state.future.length === 0) return state;
      const [next, ...future] = state.future;
      return {
        ...state,
        content: next,
        past: [...state.past.slice(-(HISTORY_LIMIT - 1)), state.content],
        future,
        lastEdit: null,
      };
    }
    case "saved":
      return { ...state, saved: state.content, savedAt: action.savedAt, lastEdit: null };
    case "reset":
      return initialEditorState({ content: action.content, savedAt: null });
    default:
      return state;
  }
}
