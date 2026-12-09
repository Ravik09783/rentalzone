// Content of the "contact" page: the default text (defaults) and the fields
// the admin editor shows for it (schema). See src/content/helpers.js.
//
// The facts (address, phones, WhatsApp, email, hours, social links) come
// from Site settings; this page only owns its own headings, labels and copy.

import { text, textarea, group, list, seoSection, BOLD_HELP } from "../helpers";

export const defaults = {
  seo: {
    title: "Contact Rental Zone, Zirakpur: Call or WhatsApp for a Quote",
    description:
      "Call or WhatsApp Rental Zone on Bhabat Road, Zirakpur for DJ, sound, LED wall, projector, lighting, photography and decoration on rent across the Chandigarh Tricity. Same-day quotes.",
    keywords: ["Rental Zone contact number","event rental near me","DJ near me Zirakpur","LED wall near me","Bhabat Road Zirakpur"],
  },
  eyebrow: "Contact",
  title: "Talk to a **real person** about your event",
  subtitle:
    "Call or WhatsApp for the fastest answer, or send the details below and we will reply with a clear quote, usually within a couple of hours during business hours.",
  whatsappLabel: "WhatsApp us",

  // Contact details column (labels only; values live in Site settings).
  detailsTitle: "Reach us directly",
  callLabel: "Call us",
  whatsappCardLabel: "WhatsApp",
  whatsappCardText: "Send photos of the venue or a list of what you need.",
  emailLabel: "Email us",
  locationLabel: "Visit the shop",
  directionsLabel: "Get directions",
  hoursLabel: "Opening hours",
  followLabel: "Follow us",

  // Map
  mapTitle: "Find us in Zirakpur",
  mapLoadLabel: "Load map",
  mapFallbackText: "Map coming soon. Use the Get directions link above.",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3483.528123542047!2d76.8145!3d30.6431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDM4JzM1LjIiTiA3NsKwNDknMDIuMCJF!5e0!3m2!1sen!2sin!4v1614954474575!5m2!1sen!2sin",

  // Message form
  formTitle: "Send us the details",
  submitLabel: "Send message",
  form: {
    intro: "Takes a minute. We only use these details to reply to you.",
    nameLabel: "Your name",
    namePlaceholder: "Full name",
    phoneLabel: "Phone",
    phonePlaceholder: "10-digit mobile number",
    phoneHelp: "We call or WhatsApp this number with your quote.",
    emailLabel: "Email",
    emailPlaceholder: "name@example.com",
    optionalLabel: "optional",
    eventTypeLabel: "Event type",
    eventTypePlaceholder: "Choose an event type",
    dateLabel: "Event date",
    venueLabel: "Venue",
    venuePlaceholder: "Hall, hotel or city",
    messageLabel: "What do you need?",
    messagePlaceholder: "For example: 2 projectors with screens, a PA for 200 guests and 4 wireless mics for a conference on 14 March.",
    privacyNote: "No spam, no sharing your number. One of us will reply, not a bot.",
    nameError: "Please enter your name.",
    phoneError: "Enter a valid 10-digit mobile number.",
    emailError: "That email address doesn't look right.",
    messageError: "Tell us briefly what you need.",
    successTitle: "Thanks, we have your message",
    successText: "We will call or WhatsApp you shortly with a quote. In a hurry? Use the call button and we will pick up.",
    sendAnotherLabel: "Send another message",
    errorTitle: "Your message did not go through",
    errorWhatsappLabel: "Send it on WhatsApp instead",
    retryLabel: "Try again",
  },

  // Questions
  faqTitle: "Before you ask",
  faqSubtitle: "Quick answers to what most people want to know before they call.",
  faq: [
    {
      question: "How quickly can you confirm a booking?",
      answer: "Call or WhatsApp with your date and we will confirm availability on the spot. Written quotes usually go out the same day.",
    },
    {
      question: "Do you deliver and set up?",
      answer: "Yes. Our team delivers, installs, tests and stays for the event when you need an operator, then collects everything afterwards.",
    },
    {
      question: "Which areas do you cover?",
      answer: "Zirakpur, Chandigarh, Mohali and Panchkula daily, and venues further out in Punjab, Haryana and Himachal on request.",
    },
    {
      question: "Can I see the equipment before I book?",
      answer: "Of course. Visit the shop during opening hours or ask us for photos and a short demo video on WhatsApp.",
    },
  ],
};

export const schema = {
  label: "Contact",
  description: "Headings, form labels, map and FAQ. Address, phones, WhatsApp, email, hours and social links are in Site settings.",
  path: "/contact",
  sections: [
    seoSection,
    {
      title: "Heading",
      description: "The dark band at the top of the page. The call and WhatsApp buttons use the numbers from Site settings.",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP + " Bold words show in red." }),
        textarea("subtitle", "Subheading"),
        text("whatsappLabel", "WhatsApp button text"),
      ],
    },
    {
      title: "Contact details",
      description: "Labels for the cards next to the form. The details themselves come from Site settings → Contact details.",
      fields: [
        text("detailsTitle", "Column heading"),
        text("callLabel", "Phone card label"),
        text("whatsappCardLabel", "WhatsApp card label"),
        text("whatsappCardText", "WhatsApp card text"),
        text("emailLabel", "Email card label"),
        text("locationLabel", "Address card label"),
        text("directionsLabel", "Directions link text", { help: "Opens the address in Google Maps." }),
        text("hoursLabel", "Hours card label"),
        text("followLabel", "Social media label"),
      ],
    },
    {
      title: "Map",
      fields: [
        text("mapTitle", "Map heading"),
        textarea("mapEmbedUrl", "Google Maps embed link", {
          help: "In Google Maps: Share → Embed a map → copy the address inside src=\"…\". Leave empty to hide the map.",
        }),
        text("mapLoadLabel", "Load map button text", { help: "The map loads only when a visitor asks for it, which keeps the page fast." }),
        text("mapFallbackText", "Text when there is no map link"),
      ],
    },
    {
      title: "Message form",
      fields: [
        text("formTitle", "Form heading"),
        text("submitLabel", "Send button text"),
        group("form", "Labels and messages", [
          text("intro", "Text under the heading"),
          text("nameLabel", "Name label"),
          text("namePlaceholder", "Name placeholder"),
          text("phoneLabel", "Phone label"),
          text("phonePlaceholder", "Phone placeholder"),
          text("phoneHelp", "Phone help text"),
          text("emailLabel", "Email label"),
          text("emailPlaceholder", "Email placeholder"),
          text("optionalLabel", "\"optional\" tag", { help: "Shown next to fields that are not required." }),
          text("eventTypeLabel", "Event type label"),
          text("eventTypePlaceholder", "Event type placeholder"),
          text("dateLabel", "Event date label"),
          text("venueLabel", "Venue label"),
          text("venuePlaceholder", "Venue placeholder"),
          text("messageLabel", "Message label"),
          textarea("messagePlaceholder", "Message placeholder"),
          text("privacyNote", "Note under the send button"),
          text("nameError", "Error: name missing"),
          text("phoneError", "Error: phone number invalid"),
          text("emailError", "Error: email invalid"),
          text("messageError", "Error: message missing"),
          text("successTitle", "Success heading"),
          textarea("successText", "Success text"),
          text("sendAnotherLabel", "\"Send another\" button text"),
          text("errorTitle", "Error heading", { help: "Shown when the message could not be saved; the WhatsApp button appears underneath." }),
          text("errorWhatsappLabel", "WhatsApp fallback button text"),
          text("retryLabel", "Retry button text"),
        ]),
      ],
    },
    {
      title: "Questions",
      description: "A short FAQ at the bottom of the page. Remove every question to hide the section.",
      collapsed: true,
      fields: [
        text("faqTitle", "Heading"),
        textarea("faqSubtitle", "Subheading"),
        list("faq", "Questions", [text("question", "Question"), textarea("answer", "Answer")], {
          itemLabel: "Question",
          titleKey: "question",
        }),
      ],
    },
  ],
};
