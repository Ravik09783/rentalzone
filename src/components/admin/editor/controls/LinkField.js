"use client";

import { useId } from "react";
import { Input, Select } from "@/components/ui";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";
import { DEFAULT_TEL, LINK_KIND_SECTION, hrefWarning, linkKind } from "../utils";

const LINK_HELP =
  "A page, a section, a phone number (tel:…), an email (mailto:…) or a full web address. Leave empty for no link.";

// Where a link goes: a picker for the site's pages and common targets, with a
// free-text box for anything else.
export function HrefInput({ id, value, onChange, linkOptions, ariaLabel }) {
  const href = value ?? "";
  const kind = linkKind(href, linkOptions);

  const pick = (next) => {
    if (next === "custom") {
      if (!href || kind !== "custom") onChange("https://");
      return;
    }
    if (next === "tel") return onChange(/^tel:/i.test(href) ? href : DEFAULT_TEL);
    if (next === "mailto") return onChange(/^mailto:/i.test(href) ? href : "mailto:");
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <div className="sm:w-48 sm:shrink-0">
        <Select size="sm" value={kind} onChange={(e) => pick(e.target.value)} aria-label={`${ariaLabel ?? "Link"}: type`}>
          <option value="">No link</option>
          <optgroup label="Pages">
            {linkOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Other">
            <option value={LINK_KIND_SECTION}>Equipment list</option>
            <option value="tel">Phone call</option>
            <option value="mailto">Email</option>
            <option value="custom">Web address / other</option>
          </optgroup>
        </Select>
      </div>
      <Input
        id={id}
        size="sm"
        type="text"
        value={href}
        placeholder="/contact, #equipment, tel:+91…, https://…"
        aria-label={ariaLabel ?? "Link address"}
        spellCheck={false}
        onChange={(e) => onChange(e.target.value, { coalesce: true })}
        className="font-mono text-xs"
      />
    </div>
  );
}

export function LinkField({ field, path }) {
  const id = useId();
  const f = useField(path);

  if (field.linkOnly) {
    return (
      <FieldShell label={field.label} htmlFor={id} help={field.help ?? LINK_HELP} warning={hrefWarning(f.value)} field={f}>
        <HrefInput id={id} value={f.value} onChange={f.update} linkOptions={f.linkOptions} ariaLabel={field.label} />
      </FieldShell>
    );
  }

  const value = f.value ?? {};
  const set = (patch, options) => f.update({ ...value, ...patch }, options);

  return (
    <FieldShell label={field.label} help={field.help} warning={hrefWarning(value.href)} field={f} labelAs="span">
      <div className="grid gap-3 rounded-xl border border-ink-100 bg-ink-50/60 p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <label htmlFor={`${id}-label`} className="mb-1 block text-xs font-medium text-ink-600">
            Button text
          </label>
          <Input
            id={`${id}-label`}
            size="sm"
            type="text"
            value={value.label ?? ""}
            placeholder="Leave empty to hide"
            onChange={(e) => set({ label: e.target.value }, { coalesce: true })}
          />
        </div>
        <div>
          <label htmlFor={`${id}-href`} className="mb-1 block text-xs font-medium text-ink-600">
            Goes to
          </label>
          <HrefInput
            id={`${id}-href`}
            value={value.href}
            onChange={(href, options) => set({ href }, options)}
            linkOptions={f.linkOptions}
            ariaLabel={`${field.label}: goes to`}
          />
        </div>
      </div>
    </FieldShell>
  );
}
