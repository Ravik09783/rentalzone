// Shared helpers for the per-page content modules in ./pages.
//
// Defaults side: small constructors for common shapes.
// Schema side: field constructors that the admin editor understands
// (see src/components/admin/fields.js for how each type is rendered).

import { ICON_OPTIONS } from "./icon-options";
import { GRADIENT_OPTIONS, TEXT_COLOR_OPTIONS } from "./styles";

/* ───────── defaults ───────── */

export const button = (label, href = "") => ({ label, href });
export const PRIMARY_TEL = "tel:+917986584344";

/* ───────── schema fields ───────── */

export const text = (key, label, extra = {}) => ({ key, label, type: "text", ...extra });
export const textarea = (key, label, extra = {}) => ({ key, label, type: "textarea", ...extra });
export const image = (key, label, extra = {}) => ({ key, label, type: "image", ...extra });
export const link = (key, label, extra = {}) => ({ key, label, type: "link", ...extra });
export const icon = (key = "icon", label = "Icon") => ({ key, label, type: "icon", options: ICON_OPTIONS });
export const select = (key, label, options, extra = {}) => ({ key, label, type: "select", options, ...extra });
export const boolean = (key, label, extra = {}) => ({ key, label, type: "boolean", ...extra });
export const number = (key, label, extra = {}) => ({ key, label, type: "number", ...extra });
export const group = (key, label, fields, extra = {}) => ({ key, label, type: "group", fields, ...extra });
export const list = (key, label, fields, extra = {}) => ({ key, label, type: "list", fields, ...extra });
export const textList = (key, label, extra = {}) => ({ key, label, type: "list", of: "text", ...extra });
export const color = (key = "color", label = "Colour") => select(key, label, TEXT_COLOR_OPTIONS);
export const gradient = (key = "gradient", label = "Colour") => select(key, label, GRADIENT_OPTIONS);

export const BOLD_HELP = "Wrap words in **double asterisks** to make them bold.";
export const LINES_HELP = "Each line shows on its own line.";

export const seoSection = {
  title: "Search engines (SEO)",
  key: "seo",
  collapsed: true,
  fields: [
    text("title", "Browser tab title", {
      help: "Shown in the browser tab and in Google results. The business name is added after it.",
    }),
    textarea("description", "Description", {
      help: "One or two sentences that Google may show under the title.",
    }),
    textList("keywords", "Search keywords", {
      itemLabel: "Keyword",
      help: "What people type in Google, in English, Hinglish or Hindi. Google mostly ranks on the text on the page, so also use these words in the headings and text.",
    }),
  ],
};
