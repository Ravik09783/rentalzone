// Content of the "terms" page (/terms): the rental agreement visitors read
// before booking. Defaults are generic rental terms for the admin to review;
// the schema is what the editor shows. See src/content/helpers.js.

import { button, PRIMARY_TEL, text, textarea, link, list, LINES_HELP, seoSection } from "../helpers";

export const defaults = {
  seo: {
    title: "Terms & Rental Agreement",
    description:
      "Booking, deposit, delivery, damage, cancellation and payment terms for renting event equipment from Rental Zone (Bhardwaj Electricals), Zirakpur.",
    keywords: [],
  },
  eyebrow: "The fine print",
  title: "Terms & rental agreement",
  intro:
    "Plain-language terms for renting equipment from Rental Zone (Bhardwaj Electricals). By confirming a booking you agree to them. If anything is unclear, call us before the event and we will sort it out.",
  lastUpdated: "Last updated: December 2025",
  navTitle: "On this page",
  sections: [
    {
      heading: "Booking and advance",
      body:
        "A booking is confirmed only after we receive the agreed advance, usually 30% of the quoted rental value, and send you a confirmation on WhatsApp or email.\nQuotes are valid for 7 days from the date they are sent. Prices may change after that, especially around peak wedding season.\nPlease share the event date, venue, start time and expected headcount at the time of booking so we can plan equipment, crew and travel time.",
    },
    {
      heading: "Security deposit",
      body:
        "A refundable security deposit may be required for high-value items such as projectors, LED walls, laptops and DJ equipment. The amount is mentioned in your quote.\nThe deposit is returned within 3 working days of the equipment being collected and checked, after deducting any charges for damage, loss or late return.",
    },
    {
      heading: "Delivery, setup and pickup",
      body:
        "Delivery and setup within Zirakpur, Chandigarh, Mohali and Panchkula are included unless your quote says otherwise. Other locations are quoted separately.\nWe arrive at the agreed time and need clear access to the venue, a safe place to set up and a working power supply suitable for the equipment.\nPickup happens at the agreed time after the event. Please make sure someone from your side is present to hand over the equipment.",
    },
    {
      heading: "Damage, loss and theft",
      body:
        "The equipment is your responsibility from the moment it is handed over until our team collects it.\nNormal wear and tear is on us. Damage caused by misuse, liquids, weather exposure, unauthorised operation or rough handling is charged at the repair cost, or the replacement cost if the item cannot be repaired.\nLost or stolen items are charged at current replacement value. Keep the equipment in a secure place when the event is not running.",
    },
    {
      heading: "Cancellation and rescheduling",
      body:
        "Cancellations made 7 or more days before the event receive a full refund of the advance, less any transaction charges.\nCancellations within 7 days of the event forfeit the advance, since the equipment and crew have been reserved for you.\nRescheduling to another available date is free when requested at least 72 hours in advance. Within 72 hours it is treated as a cancellation and a new booking.",
    },
    {
      heading: "Payment terms",
      body:
        "The balance is due on delivery, before the event begins, unless a different arrangement is agreed in writing.\nWe accept cash, UPI, bank transfer and major cards. A GST invoice is provided on request.\nRental time runs from delivery until pickup. Keeping the equipment beyond the agreed period is charged at the daily rate for each extra day or part of a day.",
    },
    {
      heading: "Usage and safety",
      body:
        "Equipment should be operated only by our technician or by someone we have briefed. Do not open, modify or attempt to repair any unit.\nOutdoor setups need cover from rain and direct sun, and a stable power supply. We may pause or stop the setup if conditions become unsafe for people or equipment.\nSound levels at the venue must follow local rules and timing restrictions. Any penalties for non-compliance are the client's responsibility.",
    },
    {
      heading: "Liability",
      body:
        "If a unit fails due to a fault on our side, we replace it from our backup stock as quickly as possible. If a replacement cannot be arranged, the rental charge for that item is refunded.\nOur liability is limited to the rental value of the affected equipment. We are not responsible for indirect losses, event disruptions caused by venue power or weather, or delays beyond our control.\nThese terms are governed by the laws of India, and any dispute falls under the jurisdiction of the courts at Zirakpur, Punjab.",
    },
  ],
  help: {
    title: "Questions about these terms?",
    text: "Call or message us before you book. We would rather explain everything up front than surprise you on the day.",
    button: button("Call 79865 84344", PRIMARY_TEL),
    whatsappLabel: "WhatsApp us",
    whatsappMessage: "Hi, I have a question about your rental terms.",
  },
};

export const schema = {
  label: "Terms",
  description:
    "The Terms & rental agreement page linked from the footer. The default sections are GENERIC rental terms written as a starting point: review every line and replace it with your own terms before publishing.",
  path: "/terms",
  sections: [
    seoSection,
    {
      title: "Heading",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading"),
        textarea("intro", "Introduction"),
        text("lastUpdated", "Last updated", { help: "Shown under the introduction, for example: Last updated: December 2025" }),
        text("navTitle", "Heading of the on-page section list", { help: "Shown next to the terms on large screens." }),
      ],
    },
    {
      title: "Terms",
      description:
        "One block per topic. These defaults are generic placeholders, not legal advice: check amounts, timings and policies against how you actually work.",
      fields: [
        list("sections", "Sections", [text("heading", "Heading"), textarea("body", "Text", { help: LINES_HELP, rows: 6 })], {
          itemLabel: "Section",
          titleKey: "heading",
        }),
      ],
    },
    {
      title: "Questions box",
      key: "help",
      description: "The small contact box at the end. The WhatsApp button uses the number from Site settings.",
      fields: [
        text("title", "Heading"),
        textarea("text", "Text"),
        link("button", "Main button"),
        text("whatsappLabel", "WhatsApp button text", { help: "Leave empty to hide the WhatsApp button." }),
        text("whatsappMessage", "Pre-filled WhatsApp message"),
      ],
    },
  ],
};
