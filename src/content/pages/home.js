// Content of the "home" page: what the site shows until the admin saves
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
  number,
  group,
  list,
  textList,
  seoSection,
  BOLD_HELP,
} from "../helpers";

export const defaults = {
  seo: {
    title: "DJ, LED Wall & Sound on Rent in Zirakpur, Mohali, Chandigarh",
    description:
      "DJ and sound systems, LED walls, projectors, LED TVs, lights, photography, drone shoots and flower decoration for weddings, parties and corporate events in Zirakpur, Mohali, Chandigarh, Panchkula, Kharar and Dera Bassi. Since 2008.",
    keywords: ["event equipment on rent","event rental Zirakpur","DJ on rent Zirakpur","LED wall on rent Chandigarh","sound system on rent Mohali","event organiser Zirakpur","wedding DJ Mohali","event ka saman kiraye par","shaadi ke liye DJ","LED wall kiraye par","किराये पर डीजे","एलईडी वॉल किराये पर","Rental Zone Zirakpur","Bhardwaj Electricals Zirakpur"],
  },

  hero: {
    eyebrow: "Event equipment rentals · Zirakpur & Chandigarh Tricity",
    title: "Pro sound, screens and lights, **delivered and set up.**",
    subtitle:
      "Rental Zone by Bhardwaj Electricals has equipped weddings, conferences and college fests across the Tricity since 2008. Tested gear, clear ₹ prices, and a technician you can actually call.",
    primaryButton: button("Get a free quote", "/contact"),
    secondaryButton: button("See equipment & prices", "/products"),
    trust: [
      { value: "Since 2008", label: "Serving the Tricity" },
      { value: "500+", label: "Events delivered" },
      { value: "4.8 / 5", label: "Average rating" },
      { value: "Same day", label: "Delivery in Tricity" },
    ],
    badges: [
      { icon: "check-circle", title: "Tested before dispatch", text: "Every item checked by a technician" },
      { icon: "truck", title: "Setup included", text: "We deliver, set up and pick up" },
    ],
  },

  benefits: [
    { icon: "check", title: "Tested, every time", description: "Each piece is checked and cleaned before it leaves our shop." },
    { icon: "clock", title: "By the day, week or month", description: "Pay for the time you need. Longer bookings cost less per day." },
    { icon: "dollar", title: "No hidden charges", description: "Clear ₹ prices up front. No surprises on the invoice." },
    { icon: "shield", title: "Damage cover available", description: "Optional protection, so a knocked-over speaker doesn't ruin your week." },
  ],

  categoriesSection: {
    eyebrow: "What we rent",
    title: "Gear for **every kind of event**",
    subtitle:
      "From a single mic for a birthday speech to full sound, projection and lighting for a 500-guest wedding. Prices are per day; longer bookings cost less.",
  },
  categories: [
    {
      name: "Audio Equipment",
      image:
        "https://i0.wp.com/viknick.com/wp-content/uploads/2024/09/Zoom-H2N-Recorder2.jpg?resize=457%2C457&ssl=1",
      icon: "headphones",
      badge: "Most booked",
      pricing: "From ₹800/day",
      highlights: [
        "PA systems from 500W to 2000W",
        "Wireless hand and lapel mics",
        "Mixers, amplifiers and Bluetooth playback",
        "Complete DJ packages with lighting",
      ],
    },
    {
      name: "Projectors & Displays",
      image:
        "https://i0.wp.com/viknick.com/wp-content/uploads/2018/09/Epson-Projector-1-900-x-900.jpg?resize=768%2C768&ssl=1",
      icon: "monitor",
      badge: "",
      pricing: "From ₹1,200/day",
      highlights: [
        "Full HD projectors up to 5000 lumens",
        "Motorised screens up to 200 inches",
        "Smart TVs in 43, 55 and 75 inch",
        "HDMI, laptop and media player hook-ups",
      ],
    },
    {
      name: "Microphones & Sound",
      image: "https://i0.wp.com/viknick.com/wp-content/uploads/2024/06/podcast-mic-1.jpg?fit=859%2C1000&ssl=1",
      icon: "mic",
      badge: "",
      pricing: "From ₹800/day",
      highlights: [
        "UHF wireless handheld mics",
        "Lapel and headset options",
        "100 m wireless range",
        "Podium and conference mic setups",
      ],
    },
    {
      name: "Laptops & Workstations",
      image:
        "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/latitude-notebooks/latitude-14-5450-laptop/mg/notebook-latitude-14-5450t-ir-gallery-12.psd?fmt=png-alpha&pscan=auto&scl=1&wid=4320&hei=2721&qlt=100,1&resMode=sharp2&size=4320,2721&chrss=full&imwidth=5000",
      icon: "hard-drive",
      badge: "",
      pricing: "Price on request",
      highlights: [
        "Business-class laptops",
        "Dual-monitor setups available",
        "Pre-loaded with Office",
        "Cleaned and reset between rentals",
      ],
    },
  ],
  categoryButtons: {
    primary: button("See prices", "/products"),
    secondary: button("Ask for a quote", "/contact"),
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "Booked in **four simple steps**",
    subtitle: "Most quotes go out the same day. Call, WhatsApp or send the form — whatever is easiest for you.",
    steps: [
      {
        icon: "phone",
        title: "Tell us about your event",
        text: "Date, venue, guest count and what you want to run. A rough idea is enough to start.",
      },
      {
        icon: "clock",
        title: "Get a quote in minutes",
        text: "We suggest the right kit for the room and send a clear ₹ price. No obligation.",
      },
      {
        icon: "truck",
        title: "We deliver and set up",
        text: "Our team arrives before your guests, sets everything up and tests it with you.",
      },
      {
        icon: "check-circle",
        title: "We pick up after",
        text: "When the event is over, we pack up and collect. You don't lift a thing.",
      },
    ],
    button: button("Start with a quote", "/contact"),
  },

  whyChooseUs: {
    eyebrow: "Why Rental Zone",
    titlePrefix: "Why event planners choose",
    titleHighlight: "Bhardwaj Electricals",
    subtitle:
      "Fifteen years of weddings, conferences and campus events across Chandigarh, Mohali and Panchkula — and the gear and habits that come with it.",
    features: [
      { icon: "headphones", title: "Premium equipment", description: "Well-maintained gear from trusted brands, tested before every dispatch." },
      { icon: "phone", title: "24/7 support", description: "A technician on the phone before, during and after your event." },
      { icon: "calendar", title: "Flexible rentals", description: "Daily, weekly and monthly terms. Longer bookings cost less per day." },
      { icon: "truck", title: "Quick delivery", description: "On-time delivery and pickup across the Tricity." },
      { icon: "users", title: "Expert guidance", description: "Tell us the venue and the crowd; we'll size the sound and screens for it." },
      { icon: "shield", title: "Hygiene & safety", description: "Every item is cleaned and sanitised before it leaves our shop." },
      { icon: "tool", title: "On-site setup", description: "Trained technicians install, test, and stay on if you need them." },
      { icon: "dollar", title: "Packages for your budget", description: "Bundle sound, screens and lights for a better price." },
    ],
    testimonialsTitle: "What our clients say",
    testimonialsSubtitle: "Real feedback from events across the Tricity",
    testimonials: [
      {
        name: "Rahul Sharma",
        location: "Mohali, Punjab",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 4.5,
        comment: "Excellent service! The projector and sound system worked perfectly for our corporate event.",
        itemsRented: ["Projector", "Speakers", "Mic"],
      },
      {
        name: "Priya Patel",
        location: "Chandigarh",
        avatar: "https://randomuser.me/api/portraits/women/44.jpg",
        rating: 5,
        comment: "Reliable equipment and on-time delivery. Will definitely rent again for our next conference.",
        itemsRented: ["Laptop", "Projector Screen", "TV"],
      },
      {
        name: "Amit Singh",
        location: "Panchkula",
        avatar: "https://randomuser.me/api/portraits/men/75.jpg",
        rating: 4,
        comment: "Good quality equipment at reasonable prices. Technical support was very helpful.",
        itemsRented: ["Speakers", "Mic", "Lighting"],
      },
    ],
    statsEyebrow: "By the numbers",
    statsTitle: "Trusted across the **Chandigarh Tricity**",
    stats: [
      { value: "100+", label: "Happy Clients" },
      { value: "500+", label: "Successful Events" },
      { value: "4.8", label: "Average Rating" },
      { value: "24/7", label: "Support Available" },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions we're **asked most**",
    subtitle: "Can't find yours? Call or WhatsApp — we answer quickly during business hours.",
    items: [
      {
        question: "Which areas do you deliver to?",
        answer:
          "We're based in Zirakpur and deliver across the Chandigarh Tricity — Chandigarh, Mohali, Panchkula and Zirakpur — plus nearby towns. For venues further out, ask us; we usually can, with a small travel charge.",
      },
      {
        question: "Do I need to pay a deposit?",
        answer:
          "For most bookings we take a small advance to hold the date and the equipment; the balance is due on delivery. A refundable security deposit may apply to high-value items such as laptops and 75-inch TVs. The exact amounts are written in your quote.",
      },
      {
        question: "Is setup included?",
        answer:
          "Yes. Our team delivers, sets up and tests everything before your event starts, then packs up and collects afterwards. For larger events a technician can stay on site — just ask when booking.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "For a few items, a day or two is usually fine. For weddings, conferences and weekend dates, book one to two weeks ahead — wedding season fills up fast.",
      },
      {
        question: "What if something gets damaged?",
        answer:
          "Normal wear is on us. Accidental damage or loss is charged at the repair or replacement cost, and optional damage cover is available if you'd like peace of mind. We check the equipment together at delivery so everyone starts on the same page.",
      },
      {
        question: "How can I pay?",
        answer: "Cash, UPI and bank transfer. Invoices with GST details are available for companies and institutions on request.",
      },
    ],
    contactTitle: "Still have a question?",
    contactText: "Talk to a person, not a bot. We pick up Monday to Saturday, 9 AM to 8 PM.",
    contactButton: button("Call 79865 84344", PRIMARY_TEL),
  },

  finalCta: {
    title: "Tell us the date. **We'll handle the gear.**",
    subtitle:
      "Send a quick enquiry or call — we'll suggest the right kit for your venue and send a clear ₹ quote, usually the same day.",
    primaryButton: button("Get a quote", "/contact"),
    secondaryButton: button("Call 79865 84344", PRIMARY_TEL),
    whatsappLabel: "WhatsApp us",
    whatsappMessage: "Hi Rental Zone, I'd like a quote for an event.",
    note: "Open Monday to Saturday, 9 AM – 8 PM · Sundays by appointment",
  },
};

const titleField = (key = "title", label = "Heading") => text(key, label, { help: BOLD_HELP + " Bold words show in the brand colour." });

export const schema = {
  label: "Home",
  description:
    "The front page: hero, benefits, equipment categories, how it works, why choose us, reviews, stats, FAQ and the closing call to action.",
  path: "/",
  sections: [
    seoSection,
    {
      title: "Hero",
      key: "hero",
      description: "The dark banner at the top. The photo collage uses the pictures of the equipment categories below.",
      fields: [
        text("eyebrow", "Small line above the heading"),
        titleField(),
        textarea("subtitle", "Subheading"),
        link("primaryButton", "Main button"),
        link("secondaryButton", "Second button"),
        list("trust", "Trust strip", [text("value", "Number or short fact"), text("label", "Label")], {
          itemLabel: "Fact",
          titleKey: "value",
          help: "Three or four short facts shown under the buttons, e.g. “500+ — Events delivered”.",
        }),
        list("badges", "Floating badges on the collage", [icon(), text("title", "Title"), text("text", "Small text")], {
          itemLabel: "Badge",
          titleKey: "title",
          help: "Up to two small cards laid over the photos. Leave the list empty to show none.",
        }),
      ],
    },
    {
      title: "Benefits strip",
      description: "The four cards that overlap the bottom of the hero.",
      fields: [
        list("benefits", "Benefits", [icon(), text("title", "Title"), textarea("description", "Description")], {
          itemLabel: "Benefit",
          titleKey: "title",
        }),
      ],
    },
    {
      title: "Equipment categories",
      description: "The “What we rent” grid. Every card links to the buttons below.",
      fields: [
        group("categoriesSection", "Heading", [
          text("eyebrow", "Small line above the heading"),
          titleField(),
          textarea("subtitle", "Subheading"),
        ]),
        list(
          "categories",
          "Categories",
          [
            text("name", "Name"),
            image("image", "Photo", { help: "Landscape works best (4:3). Also used in the hero collage." }),
            icon(),
            text("badge", "Badge", { help: "Short label on the photo, e.g. “Most booked”. Leave empty for none." }),
            text("pricing", "Price line", { help: "For example: From ₹800/day, or “Price on request”." }),
            textList("highlights", "Highlights", { itemLabel: "Highlight" }),
          ],
          { itemLabel: "Category", titleKey: "name" }
        ),
        group("categoryButtons", "Buttons on every category card", [
          link("primary", "First button", { help: "The photo and name also link here." }),
          link("secondary", "Second button"),
        ]),
      ],
    },
    {
      title: "How it works",
      key: "howItWorks",
      fields: [
        text("eyebrow", "Small line above the heading"),
        titleField(),
        textarea("subtitle", "Subheading"),
        list("steps", "Steps", [icon(), text("title", "Title"), textarea("text", "Text")], {
          itemLabel: "Step",
          titleKey: "title",
          help: "Shown in order with a step number. Three or four steps look best.",
        }),
        link("button", "Button under the steps"),
      ],
    },
    {
      title: "Why choose us",
      key: "whyChooseUs",
      fields: [
        text("eyebrow", "Small line above the heading"),
        text("titlePrefix", "Heading (first part)"),
        text("titleHighlight", "Heading (coloured part)"),
        textarea("subtitle", "Subheading"),
        list("features", "Reasons", [icon(), text("title", "Title"), textarea("description", "Description")], {
          itemLabel: "Reason",
          titleKey: "title",
        }),
      ],
    },
    {
      title: "Reviews",
      key: "whyChooseUs",
      fields: [
        text("testimonialsTitle", "Heading"),
        text("testimonialsSubtitle", "Subheading"),
        list(
          "testimonials",
          "Reviews",
          [
            text("name", "Name"),
            text("location", "Location"),
            image("avatar", "Photo", { help: "Optional. Initials are shown when empty." }),
            number("rating", "Stars (0 to 5)", { min: 0, max: 5, step: 0.5 }),
            textarea("comment", "Review"),
            textList("itemsRented", "Items rented", { itemLabel: "Item" }),
          ],
          { itemLabel: "Review", titleKey: "name" }
        ),
      ],
    },
    {
      title: "Stats band",
      key: "whyChooseUs",
      description: "The dark strip with the big numbers.",
      fields: [
        text("statsEyebrow", "Small line above the heading"),
        titleField("statsTitle"),
        list("stats", "Stats", [text("value", "Number"), text("label", "Label")], {
          itemLabel: "Stat",
          titleKey: "label",
        }),
      ],
    },
    {
      title: "Frequently asked questions",
      key: "faq",
      fields: [
        text("eyebrow", "Small line above the heading"),
        titleField(),
        textarea("subtitle", "Subheading"),
        list("items", "Questions", [text("question", "Question"), textarea("answer", "Answer", { rows: 4 })], {
          itemLabel: "Question",
          titleKey: "question",
        }),
        text("contactTitle", "Side card heading"),
        textarea("contactText", "Side card text"),
        link("contactButton", "Side card button"),
      ],
    },
    {
      title: "Call to action",
      key: "finalCta",
      description: "The closing band. The WhatsApp button uses the number from Site settings.",
      fields: [
        titleField(),
        textarea("subtitle", "Text"),
        link("primaryButton", "Main button"),
        link("secondaryButton", "Second button"),
        text("whatsappLabel", "WhatsApp button text", { help: "Leave empty to hide the WhatsApp button." }),
        text("whatsappMessage", "Pre-filled WhatsApp message"),
        text("note", "Small line under the buttons"),
      ],
    },
  ],
};
