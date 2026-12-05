"use client";

import { Fields } from "@/components/admin/fields";
import { useField } from "../EditorContext";
import FieldShell from "../FieldShell";

// A set of related fields shown as one bordered block.
export function GroupField({ field, path }) {
  const f = useField(path);
  return (
    <FieldShell label={field.label} help={field.help} field={f} labelAs="span">
      <fieldset className="rounded-xl border border-ink-100 bg-ink-50/60 p-4">
        <legend className="sr-only">{field.label}</legend>
        <div className="space-y-4">
          <Fields fields={field.fields} path={path} />
        </div>
      </fieldset>
    </FieldShell>
  );
}
