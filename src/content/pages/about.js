// Content of the "about" page: the text the site shows until the admin saves
// (defaults) and the fields the admin editor shows for it (schema).
// See src/content/helpers.js and docs/design.md §5.

import {
  button,
  PRIMARY_TEL,
  text,
  textarea,
  image,
  link,
  icon,
  group,
  list,
  textList,
  color,
  BOLD_HELP,
  seoSection,
} from "../helpers";

export const defaults = {
  seo: {
    title: "About Rental Zone: Event Rentals in Zirakpur Since 2008",
    description:
      "Rental Zone (Bhardwaj Electricals) has supplied DJ, sound, LED walls, projectors and event setups across Zirakpur, Mohali, Chandigarh and Panchkula since 2008. Meet the team.",
    keywords: ["Rental Zone","Bhardwaj Electricals","event rental company Zirakpur","Rohit Bhardwaj","event equipment Tricity"],
  },
  eyebrow: "About Rental Zone",
  image:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
  imageAlt: "Rohit Bhardwaj setting up event equipment",
  badge: "15+ years of events",
  stat: { value: "500+", label: "Events managed" },
  title: "Event equipment, **handled personally** since 2008",
  intro:
    "**Hello, I'm Rohit Bhardwaj**, founder of Rental Zone. I started renting sound and projectors to functions around Zirakpur in 2008. Today we supply and set up equipment for corporate clients, colleges, wedding planners and families across Chandigarh, Mohali and Panchkula, and I still oversee every job myself.",
  highlightsIntro: "Over **15+ years** we have had the privilege of supporting:",
  highlights: [
    "200+ corporate conferences and seminars",
    "150+ weddings and social gatherings",
    "100+ educational and institutional events",
    "50+ large-scale exhibitions and trade shows",
  ],
  heroButtons: {
    primary: button("Talk to Rohit", PRIMARY_TEL),
    secondary: button("See our services", "/services"),
  },
  milestones: {
    eyebrow: "Our journey",
    title: "Small shop, **long memory**",
    subtitle: "How a one-man rental counter in Zirakpur became the Tricity's go-to for event gear.",
    items: [
      {
        year: "2008",
        title: "Rental Zone opens in Zirakpur",
        text: "Rohit Bhardwaj starts renting speakers, mics and projectors to local functions from the Bhardwaj Electricals shop on Bhabat Road.",
      },
      {
        year: "2012",
        title: "Corporate work takes off",
        text: "Conference microphone systems and bright projectors are added as seminars, AGMs and training days become regular work.",
      },
      {
        year: "2016",
        title: "Lighting and stage join the inventory",
        text: "Moving heads, par cans, trussing and DJ booths let us handle sangeets, college fests and DJ nights end to end.",
      },
      {
        year: "2020",
        title: "Hybrid and virtual events",
        text: "Webcasting kits, laptops and streaming setups keep clients' meetings running when gatherings go online.",
      },
      {
        year: "Today",
        title: "500+ events and counting",
        text: "A full inventory, a trained crew and the same promise as day one: the gear arrives on time and works.",
      },
    ],
  },
  approachEyebrow: "How we work",
  approachTitle: "Our service approach",
  approachSubtitle: "Good events are planned, not improvised. These are the two things we never compromise on.",
  approachCards: [
    {
      icon: "outline-bolt",
      color: "red",
      title: "Equipment excellence",
      text: "Every unit is professionally maintained and upgraded regularly. From 10,000-lumen projectors to studio-grade microphones, we buy quality so your event never depends on luck.",
    },
    {
      icon: "outline-shield-check",
      color: "blue",
      title: "Technical support",
      text: "Every rental includes setup guidance. For bigger or more complex events, an on-site technician runs the equipment and handles anything that comes up.",
    },
  ],
  values: {
    eyebrow: "What we stand for",
    title: "Four things you can **hold us to**",
    subtitle: "They are simple, and they are the reason planners call us back year after year.",
    items: [
      {
        icon: "clock",
        title: "Punctual, always",
        text: "We arrive before you need us. Setup is finished and tested before your first guest walks in.",
      },
      {
        icon: "check-circle",
        title: "Honest pricing",
        text: "Clear quotes in rupees with no hidden charges. What we quote is what you pay.",
      },
      {
        icon: "tool",
        title: "Well-kept gear",
        text: "Cleaned, serviced and tested after every job. Backup units travel with us on important events.",
      },
      {
        icon: "phone",
        title: "One call away",
        text: "You talk to the people who actually bring the equipment, before, during and after the event.",
      },
    ],
  },
  philosophy: {
    label: "Our philosophy",
    quote:
      "In the events business, success lies in the details. That's why I personally oversee every rental, so the equipment performs flawlessly and your event looks exactly the way you imagined it.",
    author: "Rohit Bhardwaj, Founder",
  },
  stats: {
    items: [
      { value: "2008", label: "Serving the Tricity since" },
      { value: "500+", label: "Events managed" },
      { value: "200+", label: "Corporate conferences" },
      { value: "150+", label: "Weddings and gatherings" },
    ],
  },
  cta: {
    title: "Planning something? Let's talk.",
    subtitle: "Tell us the date, the venue and the crowd. We will suggest the right setup and send a clear quote.",
    button: button("Get a quote", "/contact"),
    secondaryButton: button("Browse equipment", "/products"),
  },
};

export const schema = {
  label: "About",
  description: "Photo and story, milestones, service approach, values, philosophy, numbers and the closing call to action.",
  path: "/about",
  sections: [
    seoSection,
    {
      title: "Photo",
      fields: [
        image("image", "Photo"),
        text("imageAlt", "Photo description", { help: "Read out by screen readers." }),
        text("badge", "Badge on the photo"),
        group("stat", "Stat card next to the photo", [text("value", "Number"), text("label", "Label")]),
      ],
    },
    {
      title: "Story",
      description: "The dark banner at the top of the page, next to the photo.",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("intro", "Introduction", { help: BOLD_HELP, rows: 6 }),
        textarea("highlightsIntro", "Line above the highlights", { help: BOLD_HELP }),
        textList("highlights", "Highlights", { itemLabel: "Highlight" }),
        group("heroButtons", "Buttons", [link("primary", "Main button"), link("secondary", "Second button")]),
      ],
    },
    {
      title: "Milestones",
      key: "milestones",
      description: "The timeline. The years after 2008 are generic placeholders: replace them with your own story.",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        list("items", "Milestones", [text("year", "Year"), text("title", "Title"), textarea("text", "Text")], {
          itemLabel: "Milestone",
          titleKey: "year",
        }),
      ],
    },
    {
      title: "Service approach",
      fields: [
        text("approachEyebrow", "Small label above the heading"),
        text("approachTitle", "Heading", { help: BOLD_HELP }),
        textarea("approachSubtitle", "Subheading"),
        list(
          "approachCards",
          "Cards",
          [icon(), color("color", "Icon colour"), text("title", "Title"), textarea("text", "Text")],
          { itemLabel: "Card", titleKey: "title" }
        ),
      ],
    },
    {
      title: "Values",
      key: "values",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        list("items", "Values", [icon(), text("title", "Title"), textarea("text", "Text")], {
          itemLabel: "Value",
          titleKey: "title",
        }),
      ],
    },
    {
      title: "Philosophy",
      key: "philosophy",
      description: "The quote in the dark band near the end of the page. Quotation marks are added automatically.",
      fields: [text("label", "Label"), textarea("quote", "Quote"), text("author", "Signed by")],
    },
    {
      title: "Numbers",
      key: "stats",
      description: "Shown under the philosophy quote. Keep them consistent with the highlights above.",
      fields: [
        list("items", "Numbers", [text("value", "Number"), text("label", "Label")], {
          itemLabel: "Number",
          titleKey: "label",
        }),
      ],
    },
    {
      title: "Call to action",
      key: "cta",
      fields: [
        text("title", "Heading"),
        textarea("subtitle", "Text"),
        link("button", "Main button"),
        link("secondaryButton", "Second button"),
      ],
    },
  ],
};
