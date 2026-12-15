// Content of the "site" page: the original text (defaults) and the fields
// the admin editor shows for it (schema). See src/content/helpers.js.

import { button, boolean, text, textarea, image, link, list, textList, LINES_HELP } from "../helpers";

export const defaults = {
  businessName: "Bhardwaj Electricals",
  logo: "/rental_logo.png",
  logoAlt: "Rental Zone logo",
  nav: [
    button("Home", "/"),
    button("Projector on rent", "/services/projector-on-rent"),
    button("Products", "/products"),
    button("Services", "/services"),
    button("Gallery", "/gallery"),
    button("About", "/about"),
    button("Contact", "/contact"),
  ],
  header: {
    cta: button("Get a quote", "/contact"),
    showPhone: true,
    loginLabel: "Login",
  },
  contact: {
    addressLines: "Shop No. 3, Jarnail Enclave\nBhabat Road, Zirakpur\nPunjab - 140603",
    phones: [{ number: "+91 78889 15584" }, { number: "+91 79865 84344" }],
    primaryPhone: "+91 79865 84344",
    whatsapp: "917986584344",
    email: "bhardwajelectrical2023@gmail.com",
    hours: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: By appointment only",
  },
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "",
    linkedin: "",
    messenger: "https://m.me/yourpagename",
  },
  footer: {
    title: "BHARDWAJ ELECTRICALS",
    about:
      "Projector and screen on rent across Chandigarh, Mohali, Zirakpur, Panchkula, Kharar and Dera Bassi since 2008, plus sound, DJ, LED walls, LED TVs, lights, photography, drone shoots and flower decoration for meetings, weddings and events.",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      button("Home", "/"),
      button("Equipment & prices", "/products"),
      button("Services", "/services"),
      button("Gallery", "/gallery"),
      button("About us", "/about"),
      button("Contact", "/contact"),
    ],
    contactTitle: "Contact Us",
    hoursTitle: "Opening hours",
    categoriesTitle: "Our Equipment Categories",
    categories: [
      "Projectors",
      "Screens",
      "LED TVs",
      "Sound Systems",
      "Microphones",
      "Lighting",
      "Laptops",
      "Stage Equipment",
      "Mixers",
      "DJ Equipment",
      "Video Cameras",
      "Generators",
    ],
    copyright: "Bhardwaj Electricals. All rights reserved.",
    bottomLinks: [button("Terms & rental agreement", "/terms")],
  },
  search: {
    googleVerification: "",
  },
  // The Google Business Profile: its rating shows in the top bar, and its link
  // tells Google the profile and this website are the same business.
  google: {
    rating: "4.9",
    reviewCount: "18",
    label: "on Google",
    profileUrl: "",
    reviewUrl: "",
  },
  topBar: {
    show: true,
    text: "Projector & screen on rent in Chandigarh, Mohali, Zirakpur & Panchkula · Sound · LED wall · DJ",
  },
  stickyContact: {
    callLabel: "Call now",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email us",
    quoteLabel: "Get a quote",
  },
};

export const schema = {
  label: "Site settings",
  description: "Logo, menu, contact details, social links and footer, shown on every page.",
  path: "/",
  sections: [
    {
      title: "Business and logo",
      fields: [
        text("businessName", "Business name", {
          help: "Added to every browser tab title and the footer copyright line.",
        }),
        image("logo", "Logo", { help: "Shown at the top left of every page." }),
        text("logoAlt", "Logo description", { help: "Read out by screen readers." }),
      ],
    },
    {
      title: "Menu",
      fields: [
        list("nav", "Menu links", [text("label", "Text"), link("href", "Goes to", { linkOnly: true })], {
          itemLabel: "Menu link",
          titleKey: "label",
        }),
      ],
    },
    {
      title: "Header buttons",
      key: "header",
      fields: [
        link("cta", "Main button", { help: "Shown at the top right of every page and in the mobile bar." }),
        boolean("showPhone", "Show the main phone number in the header on large screens"),
        text("loginLabel", "Admin login link text", {
          help: "A small link to the admin login at the right of the header and in the phone menu. Leave empty to hide it.",
        }),
      ],
    },
    {
      title: "Contact details",
      key: "contact",
      description: "Used in the footer, the Contact page and the floating contact button.",
      fields: [
        textarea("addressLines", "Address", { help: LINES_HELP }),
        list("phones", "Phone numbers", [text("number", "Phone number")], {
          itemLabel: "Phone number",
          titleKey: "number",
        }),
        text("primaryPhone", "Main phone number", {
          help: "Shown in the floating contact button.",
        }),
        text("whatsapp", "WhatsApp number", {
          help: "Country code and number, digits only, e.g. 917986584344.",
        }),
        text("email", "Email address"),
        textarea("hours", "Business hours", { help: LINES_HELP }),
      ],
    },
    {
      title: "Social media",
      key: "social",
      description: "Full web addresses. Leave a field empty if you don't use that network.",
      fields: [
        text("facebook", "Facebook page"),
        text("instagram", "Instagram profile"),
        text("twitter", "X / Twitter profile"),
        text("linkedin", "LinkedIn page"),
        text("messenger", "Messenger link", { help: "For example https://m.me/yourpagename" }),
      ],
    },
    {
      title: "Footer",
      key: "footer",
      fields: [
        text("title", "Heading"),
        textarea("about", "About text"),
        text("quickLinksTitle", "Quick links heading"),
        list("quickLinks", "Quick links", [text("label", "Text"), link("href", "Goes to", { linkOnly: true })], {
          itemLabel: "Link",
          titleKey: "label",
        }),
        text("contactTitle", "Contact heading"),
        text("hoursTitle", "Opening hours heading"),
        text("categoriesTitle", "Equipment categories heading"),
        textList("categories", "Equipment categories", { itemLabel: "Category" }),
        text("copyright", "Copyright text", { help: "The © sign and the current year are added before it." }),
        list("bottomLinks", "Bottom links", [text("label", "Text"), link("href", "Goes to", { linkOnly: true })], {
          itemLabel: "Link",
          titleKey: "label",
        }),
      ],
    },
    {
      title: "Top bar",
      key: "topBar",
      description: "The thin bar above the header on every page, with the phone numbers (from Contact details) and the Google rating.",
      fields: [boolean("show", "Show the top bar"), text("text", "Text (large screens)")],
    },
    {
      title: "Google Business Profile",
      key: "google",
      description: "Your listing on Google Maps. Keep the rating and review count in step with Google; the links connect your profile and this website.",
      fields: [
        text("rating", "Rating", { help: "For example 4.9. Leave empty to hide the rating." }),
        text("reviewCount", "Number of reviews", { help: "For example 18." }),
        text("label", "Text after the rating"),
        text("profileUrl", "Profile link", {
          help: "In Google Maps open your business → Share → Copy link, and paste it here.",
        }),
        text("reviewUrl", "“Write a review” link", {
          help: "In your Business Profile choose “Ask for reviews” and paste the link. Shown as a “Review us” link in the top bar; also handy to send to customers.",
        }),
      ],
    },
    {
      title: "Google Search Console",
      key: "search",
      collapsed: true,
      fields: [
        textarea("googleVerification", "Verification code (HTML tag method)", {
          help: "Only needed for the “HTML tag” method in Search Console: paste the code, or the whole <meta …> line. One per line. The site is already verified with the HTML file method.",
        }),
      ],
    },
    {
      title: "Floating contact buttons",
      key: "stickyContact",
      description: "The quick-contact buttons at the bottom of every page (a bar on phones, a round button on desktop).",
      collapsed: true,
      fields: [
        text("callLabel", "Call button text"),
        text("whatsappLabel", "WhatsApp button text"),
        text("emailLabel", "Email button text"),
        text("quoteLabel", "Quote button text", { help: "Opens the main header button's page." }),
      ],
    },
  ],
};
