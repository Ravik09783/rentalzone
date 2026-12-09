// Content of the "gallery" page: the default text (defaults) and the fields
// the admin editor shows for it (schema). See src/content/helpers.js.
//
// Photos are grouped by `category`; the filter chips are built from the
// distinct category values, so the admin can add or rename categories simply
// by typing them on the photos.

import { button, text, textarea, image, link, list, seoSection, BOLD_HELP } from "../helpers";

const photo = (id, category, caption, size = "1200/800") => ({
  image: `https://picsum.photos/id/${id}/${size}`,
  thumbnail: "",
  alt: "",
  caption,
  category,
});

export const defaults = {
  seo: {
    title: "Gallery: Weddings & Event Setups Across the Tricity",
    description:
      "Photos of Rental Zone DJ, sound, LED wall, projector and lighting setups at weddings, corporate events, concerts and exhibitions in Zirakpur, Mohali, Chandigarh and Panchkula.",
    keywords: ["LED wall setup photos","wedding stage lighting","DJ setup wedding","event setup Zirakpur"],
  },
  eyebrow: "Gallery",
  title: "Setups we have **delivered**",
  subtitle:
    "Sound, projection, LED walls and lighting as they looked on the day. Browse by event type and tap any photo to see it full size.",
  primaryButton: button("Get a quote", "/contact"),
  secondaryButton: button("Equipment & prices", "/products"),
  allLabel: "All",
  emptyText: "Photos are on their way. Call us for examples of recent setups.",
  images: [
    photo(1018, "Weddings", "Line-array sound and warm uplighting for a 600-guest wedding reception"),
    photo(1024, "Corporate", "Twin-projector conference setup with wireless lapel microphones", "1200/900"),
    photo(1036, "Concerts & DJ", "DJ console, moving heads and a 4-metre LED wall for a college night", "1200/1500"),
    photo(1052, "Exhibitions", "55-inch LED TVs on floor stands across an exhibition hall"),
    photo(1040, "Weddings", "Stage wash lighting and projector screens at a sangeet", "1200/1500"),
    photo(1047, "Corporate", "Town-hall meeting: 150-inch screen, podium mic and recording camera"),
    photo(1069, "Concerts & DJ", "Open-air concert rig with sub-bass stacks and truss lighting", "1200/900"),
    photo(1062, "Exhibitions", "Laptop and display counters for a trade-show stall"),
    photo(1084, "Weddings", "Mehndi-day setup with a compact PA and fairy-light wash"),
  ],
  cta: {
    title: "Want this setup at **your event**?",
    text: "Tell us the date, the venue and the crowd size. We will suggest the right gear and send a clear quote the same day.",
    button: button("Get a quote", "/contact"),
    whatsappLabel: "WhatsApp us",
  },
};

export const schema = {
  label: "Gallery",
  description: "Photos of past setups, grouped by event type, with a full-screen viewer.",
  path: "/gallery",
  sections: [
    seoSection,
    {
      title: "Heading",
      description: "The dark band at the top of the page.",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP + " Bold words show in red." }),
        textarea("subtitle", "Subheading"),
        link("primaryButton", "Main button"),
        link("secondaryButton", "Second button"),
      ],
    },
    {
      title: "Photos",
      description:
        "Replace these placeholder pictures with your own photos of real setups: upload them with the Photo field (landscape, at least 1200px wide looks best). Photos with the same Category are shown together when a visitor taps that filter.",
      fields: [
        text("allLabel", "\"All\" filter text", { help: "The first filter chip, which shows every photo." }),
        list(
          "images",
          "Photos",
          [
            image("image", "Photo"),
            text("category", "Category", {
              help: "For example Weddings, Corporate, Concerts & DJ or Exhibitions. Photos with the same category are grouped under one filter.",
            }),
            text("caption", "Caption", { help: "Shown on hover and in the full-screen viewer. Say what the setup was." }),
            text("alt", "Description for screen readers", { help: "Optional. The caption is used if empty." }),
            image("thumbnail", "Thumbnail", { help: "Optional smaller version shown in the grid. The photo is used if empty." }),
          ],
          { itemLabel: "Photo", titleKey: "caption" }
        ),
        text("emptyText", "Text when there are no photos", { help: "Only shown if the list above is empty." }),
      ],
    },
    {
      title: "Call to action",
      key: "cta",
      description: "The red band at the bottom of the page. The WhatsApp button uses the number from Site settings.",
      fields: [
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("text", "Text"),
        link("button", "Main button"),
        text("whatsappLabel", "WhatsApp button text", { help: "Leave empty to hide the WhatsApp button." }),
      ],
    },
  ],
};
