"use client";

import { BooleanField, NumberField, SelectField, TextField, TextareaField } from "./editor/controls/inputs";
import { GroupField } from "./editor/controls/GroupField";
import { IconField } from "./editor/controls/IconField";
import { ImageField } from "./editor/controls/ImageField";
import { LinkField } from "./editor/controls/LinkField";
import { ListField } from "./editor/controls/ListField";

// Form controls generated from the page schemas (src/content/schemas.js).
// Every control takes the schema `field` and its `path` in the page content
// and reads/writes through the editor context (./editor/EditorContext.js).
//
// Field types and the `extra` options each one understands:
//   text      help, placeholder, maxLength
//   textarea  help, rows, placeholder — a bold (**…**) button appears when help mentions bold
//   number    help, min, max, step (values outside min/max are flagged)
//   boolean   help (rendered as a switch)
//   select    help, options [{value,label}] — colour/gradient keys from styles.js render as swatches
//   icon      options (set by the icon() helper) — visual picker with search
//   link      help, linkOnly (string href instead of {label, href}) — page picker + free text
//   image     help — upload (5 MB, bucket site-media), drag and drop, paste a URL
//   group     help, fields
//   list      help, fields, itemLabel, titleKey, of: "text" — cards with drag-to-reorder,
//             duplicate, delete, collapse/expand all
export const FIELD_TYPES = {
  text: TextField,
  textarea: TextareaField,
  number: NumberField,
  boolean: BooleanField,
  select: SelectField,
  icon: IconField,
  link: LinkField,
  image: ImageField,
  group: GroupField,
  list: ListField,
};

export function Field({ field, path }) {
  const Control = FIELD_TYPES[field.type];
  if (!Control) {
    return (
      <p className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
        “{field.label}” uses the unknown field type “{field.type}”.
      </p>
    );
  }
  return <Control field={field} path={path} />;
}

export function Fields({ fields, path = [] }) {
  return fields.map((field) => <Field key={field.key} field={field} path={[...path, field.key]} />);
}
