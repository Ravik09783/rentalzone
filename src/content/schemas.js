// The fields of each editable page. The admin editor builds its forms from
// these, so a new field only needs an entry in the page's module
// (./pages/<slug>.js: `schema` next to `defaults`) and a place in the page
// component.
//
// Field types: text, textarea, image, link ({label, href}), icon, select,
// boolean, number, group (nested fields), list (of objects, or of text when
// `of: "text"`). A section without `key` edits fields at the top of the page.

import * as site from "./pages/site";
import * as home from "./pages/home";
import * as about from "./pages/about";
import * as services from "./pages/services";
import * as products from "./pages/products";
import * as gallery from "./pages/gallery";
import * as contact from "./pages/contact";
import * as terms from "./pages/terms";
import * as local from "./pages/local";

export const PAGE_SCHEMAS = {
  site: site.schema,
  home: home.schema,
  about: about.schema,
  services: services.schema,
  products: products.schema,
  gallery: gallery.schema,
  contact: contact.schema,
  terms: terms.schema,
  local: local.schema,
};
