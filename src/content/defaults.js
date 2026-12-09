// Default content for every editable page. The live site shows these values
// until the admin saves a page; after that the saved copy (table
// public.site_content) is merged over them, so fields added later still get
// a value.
//
// Each page lives in ./pages/<slug>.js next to its editor schema.

import * as site from "./pages/site";
import * as home from "./pages/home";
import * as about from "./pages/about";
import * as services from "./pages/services";
import * as products from "./pages/products";
import * as gallery from "./pages/gallery";
import * as contact from "./pages/contact";
import * as terms from "./pages/terms";
import * as local from "./pages/local";

export const DEFAULT_CONTENT = {
  site: site.defaults,
  home: home.defaults,
  about: about.defaults,
  services: services.defaults,
  products: products.defaults,
  gallery: gallery.defaults,
  contact: contact.defaults,
  terms: terms.defaults,
  local: local.defaults,
};

export const PAGE_SLUGS = Object.keys(DEFAULT_CONTENT);
