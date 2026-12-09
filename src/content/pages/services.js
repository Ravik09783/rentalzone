// Content of the "services" page: the text the site shows until the admin
// saves (defaults) and the fields the admin editor shows for it (schema).
// See src/content/helpers.js and docs/design.md §5.

import {
  button,
  PRIMARY_TEL,
  text,
  textarea,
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
    title: "Event Services on Rent: DJ, LED Wall, Sound, Decor & Photography",
    description:
      "DJ and sound systems, LED walls, projectors, stage lights, photography, drone shoots, flower decoration and event packages in Zirakpur, Mohali, Chandigarh, Panchkula, Kharar and Dera Bassi since 2008.",
    keywords: ["event services Zirakpur","event management Mohali","wedding DJ and decoration","photographer Zirakpur","drone shoot Mohali","flower decoration Zirakpur","stage lighting on rent","shaadi ka pura intezaam","phoolon ki sajavat","शादी के लिए डीजे"],
  },
  // `title` and `subtitle` are the hero heading and subheading (kept at the top
  // level so content saved by the older editor still applies).
  title: "Rental services for **every kind of event**",
  subtitle:
    "DJ and sound, LED walls, projection, lighting, photography, drone shoots and flower decoration, delivered and set up across the Chandigarh Tricity. One call, and your event is sorted.",
  hero: {
    eyebrow: "Our services",
    primaryButton: button("Get a quote", "/contact"),
    secondaryButton: button("Call 79865 84344", PRIMARY_TEL),
    trustLine: "Trusted by **500+ events** since 2008 · Same-day delivery in Tricity",
    jumpTitle: "Jump to a service",
  },
  items: [
    {
      icon: "speaker",
      color: "red",
      title: "Sound systems",
      description: "Clear, even sound for a 50-seat meeting or a 2,000-guest wedding. Tuned on site before your guests arrive.",
      features: [
        "PA systems from 500 W to 2000 W",
        "Wireless microphone sets",
        "Mixers and audio processors",
        "DJ equipment packages",
        "Conference sound systems",
      ],
      note: "Cables, stands and basic setup included",
      link: button("Sound system details & prices", "/services/sound-system-on-rent"),
    },
    {
      icon: "monitor",
      color: "blue",
      title: "Projectors and screens",
      description: "Bright, sharp visuals for presentations, live feeds and film screenings, indoors or under a tent.",
      features: [
        "HD and 4K projectors (3000–10000 lumens)",
        'Projection screens (100" to 300")',
        "LED video walls",
        "Media players and streaming devices",
        "Interactive flat panels",
      ],
      note: "Daily and weekly rates available",
      link: button("Projector details & prices", "/services/projector-on-rent"),
    },
    {
      icon: "sun",
      color: "yellow",
      title: "Lighting and stage",
      description: "Warm washes for a sangeet, sharp beams for a DJ night. We design the look and rig it safely.",
      features: [
        "LED par cans and moving heads",
        "Stage lighting kits",
        "Fog machines and effects",
        "Trussing and rigging",
        "DJ booth packages",
      ],
      note: "Custom lighting designs for special events",
      link: button("Stage lighting details", "/services/stage-lighting-on-rent"),
    },
    {
      icon: "mic",
      color: "green",
      title: "Conference tech",
      description: "Everything a seminar, AGM or training day needs to run on time, with an operator if you want one.",
      features: [
        "Conference microphone systems",
        "Simultaneous interpretation kits",
        "Webcasting equipment",
        "Voting systems",
        "Hybrid event solutions",
      ],
      note: "Technical operator available on request",
    },
    {
      icon: "hard-drive",
      color: "indigo",
      title: "Laptops and computers",
      description: "Business laptops, workstations and printers for registration desks, exhibitions and short projects.",
      features: [
        "Business laptops (i5 / i7)",
        "Workstation setups",
        "Printers and scanners",
        "Digital signage displays",
        "Tablet kits for exhibitions",
      ],
      note: "Pre-loaded with the software you need",
    },
    {
      icon: "package",
      color: "purple",
      title: "Complete event packages",
      description: "Sound, visuals, lighting and crew planned together, so you deal with one team and one bill.",
      features: [
        "Wedding AV packages",
        "Corporate conference kits",
        "Exhibition stand solutions",
        "Outdoor event systems",
        "Virtual event production",
      ],
      note: "Packages built around your event and budget",
      link: button("Complete event setup", "/services/event-setup"),
    },
    {
      icon: "layers",
      color: "pink",
      title: "LED walls",
      description: "A bright video wall behind the stage for weddings, launches and shows, built to the size your stage needs.",
      features: [
        "Wall size built to your stage",
        "Videos, slides and live camera feed",
        "Operator through the event",
        "Indoor halls and lawns",
      ],
      note: "Priced by size and number of days",
      link: button("LED wall details", "/services/led-wall-on-rent"),
    },
    {
      icon: "music",
      color: "purple",
      title: "DJ for weddings and parties",
      description: "A DJ who reads the crowd, sound with real bass and lights that move with the music.",
      features: [
        "DJ with complete setup",
        "Speakers, subwoofers and console",
        "Moving heads, par lights and fog",
        "Wireless mic for announcements",
      ],
      note: "DJ setup packages from ₹3,000/day",
      link: button("DJ details & prices", "/services/dj-service"),
    },
    {
      icon: "camera",
      color: "blue",
      title: "Photography, video and drones",
      description: "Candid and traditional photos, full videos, highlight films and drone shots for weddings and events.",
      features: [
        "Candid and traditional photography",
        "Event videos and highlight films",
        "Drone shoot (airspace checked first)",
        "Cameras on rent, with or without a cameraman",
      ],
      note: "Live feed to the LED wall on request",
      link: button("Photography details", "/services/photography-videography"),
    },
    {
      icon: "flower",
      color: "pink",
      title: "Flower decoration",
      description: "Fresh or artificial flowers for stages, mandaps, entrances, cars and homes, in the colours you choose.",
      features: [
        "Stage and mandap decoration",
        "Entrance gates and walkways",
        "Wedding car decoration",
        "Home decoration for functions",
      ],
      note: "Send us photos of designs you like",
      link: button("Flower decoration details", "/services/flower-decoration"),
    },
  ],
  enquireButton: button("Enquire about this", "/contact"),
  events: {
    eyebrow: "Events we serve",
    title: "From a boardroom to a **baraat**",
    subtitle: "Fifteen years in the Tricity means we have set up for almost every kind of function. Here are the ones we do most.",
    items: [
      {
        icon: "heart",
        title: "Weddings",
        text: "Sangeet, mehendi and reception sound, lighting and LED walls, with a technician who stays till the last dance.",
      },
      {
        icon: "users",
        title: "Corporate conferences",
        text: "Podium mics, projectors, laptops and hybrid streaming for seminars, AGMs, town halls and training days.",
      },
      {
        icon: "award",
        title: "College fests",
        text: "Big PA systems, stage lighting and DJ gear that survive three days of back-to-back performances.",
      },
      {
        icon: "layers",
        title: "Exhibitions",
        text: "TVs, digital signage, tablets and laptops for stalls, plus quick swaps if something needs changing.",
      },
      {
        icon: "music",
        title: "DJ nights and parties",
        text: "DJ consoles, subwoofers, moving heads and fog for birthdays, farewells and New Year nights.",
      },
      {
        icon: "sun",
        title: "Religious functions",
        text: "Clean, reliable sound for jagrans, kirtans, satsangs and poojas, including early-morning setups.",
      },
    ],
  },
  why: {
    eyebrow: "Why Rental Zone",
    title: "Gear that **shows up on time** and works",
    subtitle: "Fifteen years of events have taught us what goes wrong. We plan for it so you do not have to.",
    features: [
      {
        icon: "check-circle",
        title: "Professional-grade equipment",
        description: "Branded, regularly serviced gear. Every unit is tested before it leaves the shop.",
      },
      {
        icon: "outline-shield-check",
        title: "Support through the event",
        description: "On-call technical help and a quick replacement if anything misbehaves on the day.",
      },
      {
        icon: "outline-calendar",
        title: "Flexible rental terms",
        description: "Daily, weekly or monthly plans. The price we quote is the price you pay.",
      },
    ],
    button: button("See equipment and prices", "/products"),
  },
  included: {
    eyebrow: "In every rental",
    title: "What's included, **every time**",
    subtitle: "No surprises on the day. These come as standard with every booking, big or small.",
    items: [
      "Delivery and setup at your venue in the Tricity",
      "Trained technician on request",
      "Backup units kept ready for key equipment",
      "All cables, stands and connectors",
      "Hygiene checks on microphones and headsets",
      "Pickup after the event, at a time that suits you",
    ],
    footnote: "Delivery outside Zirakpur, Chandigarh, Mohali and Panchkula is quoted separately.",
  },
  cta: {
    title: "Tell us about your event",
    subtitle: "Share the date, venue and headcount. We will suggest the right setup and send a clear quote the same day.",
    button: button("Get a quote", "/contact"),
    whatsappLabel: "Chat on WhatsApp",
    whatsappMessage: "Hi, I'd like to know more about your rental services.",
    callLabel: "Call us",
  },
};

export const schema = {
  label: "Services",
  description: "Hero, service cards, events we serve, why us, what's included in every rental and the closing call to action.",
  path: "/services",
  sections: [
    seoSection,
    {
      title: "Hero",
      description: "The dark banner at the top of the page.",
      fields: [
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        group("hero", "Eyebrow, buttons and trust line", [
          text("eyebrow", "Small label above the heading"),
          link("primaryButton", "Main button"),
          link("secondaryButton", "Second button"),
          text("trustLine", "Trust line under the buttons", { help: BOLD_HELP }),
          text("jumpTitle", "Heading of the service list in the banner", {
            help: "The list itself comes from the service cards below.",
          }),
        ]),
      ],
    },
    {
      title: "Services",
      description: "One card per service. The first and fourth cards are shown wider on large screens.",
      fields: [
        list(
          "items",
          "Services",
          [
            icon(),
            color("color", "Icon colour"),
            text("title", "Title"),
            textarea("description", "Description"),
            textList("features", "What's included", { itemLabel: "Item" }),
            text("note", "Note at the bottom"),
            link("link", "Details page link", { help: "Optional. A button to the service's own page, e.g. /services/led-wall-on-rent." }),
          ],
          { itemLabel: "Service", titleKey: "title" }
        ),
        link("enquireButton", "Button on every service card"),
      ],
    },
    {
      title: "Events we serve",
      key: "events",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        list("items", "Event types", [icon(), text("title", "Title"), textarea("text", "Text")], {
          itemLabel: "Event type",
          titleKey: "title",
        }),
      ],
    },
    {
      title: "Why choose us",
      key: "why",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        list(
          "features",
          "Reasons",
          [icon(), text("title", "Title"), textarea("description", "Description")],
          { itemLabel: "Reason", titleKey: "title" }
        ),
        link("button", "Button"),
      ],
    },
    {
      title: "What's included in every rental",
      key: "included",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("subtitle", "Subheading"),
        textList("items", "Checklist", { itemLabel: "Item" }),
        text("footnote", "Small print under the list", { help: "Leave empty to hide." }),
      ],
    },
    {
      title: "Call to action",
      key: "cta",
      description: "The closing band. The WhatsApp and call buttons use the numbers from Site settings.",
      fields: [
        text("title", "Heading"),
        textarea("subtitle", "Text"),
        link("button", "Main button"),
        text("whatsappLabel", "WhatsApp button text", { help: "Leave empty to hide the WhatsApp button." }),
        text("whatsappMessage", "Pre-filled WhatsApp message"),
        text("callLabel", "Call button text", { help: "Leave empty to hide the call button." }),
      ],
    },
  ],
};
