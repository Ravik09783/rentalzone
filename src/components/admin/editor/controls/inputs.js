"use client";

import { useId, useRef } from "react";
import { Bold } from "lucide-react";
import { Input, Select, Textarea } from "@/components/ui";
import { GRADIENTS, TEXT_COLORS } from "@/content/styles";
import { cn } from "@/lib/cn";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";

// Text, textarea, number, boolean and select controls. Each takes the schema
// field and its path in the content; the value comes from the editor context.

export function TextField({ field, path }) {
  const id = useId();
  const f = useField(path);
  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} field={f}>
      <Input
        id={id}
        size="sm"
        type="text"
        value={f.value ?? ""}
        placeholder={field.placeholder}
        maxLength={field.maxLength}
        onChange={(e) => f.update(e.target.value, { coalesce: true })}
      />
    </FieldShell>
  );
}

export function TextareaField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const ref = useRef(null);
  const supportsBold = /bold|\*\*/i.test(field.help ?? "");

  const wrapSelection = (marker) => {
    const el = ref.current;
    if (!el) return;
    const text = f.value ?? "";
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    const selected = text.slice(start, end);
    const wrapped = selected ? `${marker}${selected}${marker}` : `${marker}${marker}`;
    const next = text.slice(0, start) + wrapped + text.slice(end);
    f.update(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = selected ? start + wrapped.length : start + marker.length;
      el.setSelectionRange(selected ? start : cursor, cursor);
    });
  };

  return (
    <FieldShell
      label={field.label}
      htmlFor={id}
      help={field.help}
      field={f}
      actions={
        supportsBold && (
          <button
            type="button"
            onClick={() => wrapSelection("**")}
            title="Bold the selected words (**like this**)"
            aria-label="Make the selected words bold"
            className="inline-flex h-6 items-center gap-1 rounded-md border border-ink-200 bg-white px-1.5 text-xs font-semibold text-ink-700 hover:bg-ink-50"
          >
            <Bold className="size-3.5" />B
          </button>
        )
      }
    >
      <Textarea
        id={id}
        ref={ref}
        rows={field.rows ?? 3}
        value={f.value ?? ""}
        placeholder={field.placeholder}
        onChange={(e) => f.update(e.target.value, { coalesce: true })}
      />
    </FieldShell>
  );
}

export function NumberField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const value = f.value;
  let warning = null;
  if (typeof value === "number") {
    if (field.min !== undefined && value < field.min) warning = `Must be at least ${field.min}.`;
    else if (field.max !== undefined && value > field.max) warning = `Must be at most ${field.max}.`;
  }
  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} error={warning} field={f} className="max-w-xs">
      <Input
        id={id}
        size="sm"
        type="number"
        inputMode="decimal"
        min={field.min}
        max={field.max}
        step={field.step}
        invalid={Boolean(warning)}
        value={value ?? ""}
        onChange={(e) => f.update(e.target.value === "" ? "" : Number(e.target.value), { coalesce: true })}
      />
    </FieldShell>
  );
}

export function BooleanField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const on = Boolean(f.value);
  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} field={f} layout="inline">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => f.update(!on)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors",
          on ? "bg-brand-600" : "bg-ink-200"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block size-5 rounded-full bg-white shadow transition-transform",
            on ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
    </FieldShell>
  );
}

const allIn = (options, map) => options.length > 0 && options.every((o) => o.value in map);

export function SelectField({ field, path }) {
  const id = useId();
  const f = useField(path);
  const options = field.options ?? [];
  const value = f.value ?? "";

  if (allIn(options, TEXT_COLORS) || allIn(options, GRADIENTS)) {
    const isGradient = allIn(options, GRADIENTS);
    return (
      <FieldShell label={field.label} help={field.help} field={f} labelAs="span">
        <div role="radiogroup" aria-label={field.label} className="flex flex-wrap gap-2">
          {options.map((o) => {
            const selected = o.value === value;
            const classes = isGradient ? GRADIENTS[o.value][1] : TEXT_COLORS[o.value][1];
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={o.label}
                title={o.label}
                onClick={() => f.update(o.value)}
                className={cn(
                  "flex size-8 items-center justify-center rounded-full border-2 transition",
                  selected ? "border-ink-900 ring-2 ring-ink-900/15" : "border-transparent hover:scale-105"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("block size-6 rounded-full", isGradient ? "bg-gradient-to-br" : "bg-current", classes)}
                />
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-xs text-ink-500">{options.find((o) => o.value === value)?.label ?? "Nothing chosen"}</p>
      </FieldShell>
    );
  }

  return (
    <FieldShell label={field.label} htmlFor={id} help={field.help} field={f} className="max-w-sm">
      <Select id={id} size="sm" value={value} onChange={(e) => f.update(e.target.value)}>
        {!options.some((o) => o.value === value) && <option value={value}>Choose…</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </Select>
    </FieldShell>
  );
}
