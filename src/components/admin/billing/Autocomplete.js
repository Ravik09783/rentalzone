"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { controlClasses } from "@/components/ui";

// A text input with a suggestion list underneath. Typing is never blocked:
// suggestions are computed from a 120 ms-debounced copy of the value.
//
//   <Autocomplete value onChange(text) getSuggestions(query) → [{ key, … }]
//     renderSuggestion(item, { active }) onSelect(item) onKeyDown … />
//
// Keyboard: ↑ ↓ move, Enter picks the highlighted row (otherwise Enter falls
// through to onKeyDown so forms can use it), Esc closes, Tab closes.
export default function Autocomplete({
  value,
  onChange,
  getSuggestions,
  renderSuggestion,
  onSelect,
  onHide,
  hideLabel = "Don't suggest this again",
  onKeyDown,
  onBlur,
  onFocus,
  openOnFocus = true,
  limit = 8,
  hint = "↑ ↓ to move · Enter to pick · Esc to close",
  invalid,
  size = "md",
  className,
  listClassName,
  inputRef,
  id: idProp,
  ...inputProps
}) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [debounced, setDebounced] = useState(value ?? "");
  const rootRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value ?? ""), 120);
    return () => clearTimeout(t);
  }, [value]);

  const suggestions = useMemo(() => (open ? getSuggestions(debounced, limit) : []), [open, debounced, getSuggestions, limit]);
  const activeIndex = active < suggestions.length ? active : -1;

  // Keep the highlighted row visible.
  useEffect(() => {
    if (activeIndex < 0 || !listRef.current) return;
    listRef.current.children[activeIndex]?.scrollIntoView?.({ block: "nearest" });
  }, [activeIndex]);

  const pick = (item) => {
    onSelect?.(item);
    setOpen(false);
    setActive(-1);
  };

  const handleKeyDown = (e) => {
    if (open && suggestions.length) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (i + 1) % suggestions.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
        return;
      }
      if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        pick(suggestions[activeIndex]);
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        setActive(-1);
        return;
      }
      if (e.key === "Tab") setOpen(false);
    } else if (e.key === "ArrowDown" && !open) {
      e.preventDefault();
      setOpen(true);
      setActive(0);
      return;
    }
    onKeyDown?.(e);
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <input
        ref={inputRef}
        id={id}
        role="combobox"
        aria-expanded={open && suggestions.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        autoComplete="off"
        spellCheck={false}
        className={controlClasses(size === "sm" ? "h-9" : "h-11", { invalid })}
        aria-invalid={invalid || undefined}
        value={value ?? ""}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={(e) => {
          if (openOnFocus) setOpen(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          // A click inside the list refocuses nothing, so close unless the
          // pointer is on a suggestion (handled by onMouseDown preventDefault).
          if (!rootRef.current?.contains(e.relatedTarget)) setOpen(false);
          onBlur?.(e);
        }}
        onKeyDown={handleKeyDown}
        {...inputProps}
      />
      {open && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card-hover">
          <ul ref={listRef} id={listId} role="listbox" className={cn("max-h-72 overflow-y-auto py-1", listClassName)}>
            {suggestions.map((item, i) => (
              <li
                key={item.key ?? i}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === activeIndex}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(item)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm transition-colors",
                  i === activeIndex ? "bg-brand-50 text-ink-950" : "text-ink-800 hover:bg-ink-50"
                )}
              >
                <div className="min-w-0 flex-1">{renderSuggestion(item, { active: i === activeIndex })}</div>
                {onHide && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label={hideLabel}
                    title={hideLabel}
                    data-hide
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onHide(item);
                    }}
                    className="flex size-6 shrink-0 items-center justify-center rounded-md text-ink-400 hover:bg-ink-200 hover:text-ink-900"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
          {hint && (
            <div className="hidden border-t border-ink-100 bg-ink-50 px-3 py-1.5 text-[11px] text-ink-500 sm:block">
              {hint}
              {onHide && " · × hides a suggestion"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
