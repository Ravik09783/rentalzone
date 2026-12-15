// Projector and screen rental: the business's main service, so it gets the
// deepest pages: /services/projector-on-rent, /services/projector-screen-on-rent
// and one page per city (/services/projector-on-rent/<area>), each with its own
// text. Part of the "local" page content (see ./local.js).

const faq = (question, answer) => ({ question, answer });
const section = (heading, body) => ({ heading, body });

// One city page of the projector service. `area` is the slug of an area page.
const cityPage = (area, { seoTitle, seoDescription, keywords, title, intro, sections, faqs }) => ({
  area,
  seoTitle,
  seoDescription,
  keywords,
  title,
  intro,
  sections,
  faqs,
});

export const PROJECTOR_SERVICES = [
  {
    slug: "projector-on-rent",
    name: "Projector on rent",
    seoTitle: "Projector on Rent in Chandigarh, Mohali, Zirakpur & Panchkula",
    seoDescription:
      "Projector & screen on rent in Chandigarh, Mohali, Zirakpur & Panchkula from ₹2,000/day. HD & 4K projectors, 100–300 inch screens, setup included. Call {phone}.",
    eyebrow: "Projector on rent · since 2008",
    title: "Projector & screen on rent in **Chandigarh, Mohali, Zirakpur & Panchkula**",
    intro:
      "Projectors and screens are our main business. HD and 4K projectors from 3000 to 10000 lumens and screens from 100 to 300 inches, delivered, set up and connected to your laptop before your meeting, seminar or function starts.",
    priceNote: "HD projector (5000 lumens) ₹2,000/day · 200-inch screen ₹1,200/day · weekly and monthly rates on request.",
    highlights: [
      "HD and 4K projectors, 3000–10000 lumens",
      "Screens from 100 to 300 inches",
      "Projector + screen + cables + setup",
      "Speakers and mics for presentations",
      "Same-day delivery often possible",
      "Daily, weekly and monthly rentals",
    ],
    sections: [
      section(
        "Projector and screen packages",
        "**Meeting room:** a bright projector with a screen sized for the room, HDMI cable and setup.\n**Seminar or training hall:** a 5000-lumen projector with a 200-inch screen, plus a speaker and wireless mic so everyone hears the presenter.\n**Wedding or family function:** projector and big screen for photo slideshows, pre-wedding films and the live feed from your photographer.\n**Movie or match night:** projector, screen and speakers for a lawn, terrace or society hall."
      ),
      section(
        "Choosing the right projector",
        "Brightness is measured in lumens. For a meeting room with the lights on, 3000–4000 lumens is enough; seminar halls and auditoriums need 5000 lumens or more; for very big screens or daylight we bring our brightest projectors or suggest an LED wall.\nTell us the room size and how many people will attend, and we will pick the projector and screen for you."
      ),
      section(
        "Why rent your projector from us",
        "Projectors and screens have been our main business since 2008. Every projector is tested before it leaves our Zirakpur shop, a backup is kept ready for important bookings, and our team sets up and checks everything with your laptop before you start. The price we quote is the price you pay."
      ),
      section(
        "Projector on rent across the Tricity",
        "We deliver projectors and screens from our shop on Bhabat Road, Zirakpur to Chandigarh, Mohali, Panchkula, Zirakpur, Kharar and Dera Bassi. Pick your city below for local details."
      ),
    ],
    faqs: [
      faq(
        "What is the rent of a projector per day?",
        "Our HD projector with 5000 lumens is ₹2,000 per day and a 200-inch projection screen is ₹1,200 per day. Delivery and setup across the Tricity are included in most bookings; your quote says exactly what is included."
      ),
      faq(
        "What is included when I rent a projector?",
        "The projector, HDMI cable and power extension, delivery, setup and a test with your laptop, and pickup after the event. Screens, speakers, mics and laptops can be added."
      ),
      faq(
        "Will the projector work with my laptop?",
        "Yes. We bring HDMI cables and adapters for most laptops and test the connection with you before the event. We can also rent you a laptop if needed."
      ),
      faq(
        "Can I rent a projector for a week or a month?",
        "Yes. Weekly and monthly rentals are available for offices, trainings and exhibitions, at a better rate than daily rentals."
      ),
      faq(
        "How early should I book a projector?",
        "On weekdays a day or two ahead is usually fine, and same-day bookings are often possible. For weekends and the wedding season, book a week ahead. Call {phone}."
      ),
    ],
    areaPages: [
      cityPage("chandigarh", {
        seoTitle: "Projector on Rent in Chandigarh | Projector & Screen Hire",
        seoDescription:
          "Projector & screen on rent in Chandigarh: every sector, Industrial Area, IT Park and Manimajra. HD 5000-lumen projector ₹2,000/day, setup included. Call {phone}.",
        keywords: ["projector on rent in Chandigarh", "projector hire Chandigarh", "projector rent Chandigarh", "projector and screen on rent Chandigarh", "Chandigarh mein projector kiraye par"],
        title: "Projector on rent in **Chandigarh**",
        intro:
          "Offices in Sector 17 and the Industrial Area, colleges, coaching centres, hospitals and hotels across Chandigarh rent projectors from us for meetings, seminars, trainings and functions. We deliver to every sector, set up the projector and screen, and connect your laptop before you start.",
        sections: [
          section(
            "Projector for meetings, seminars and trainings",
            "For a boardroom we bring a bright projector with a screen sized to the room. For a seminar hall or auditorium, a 5000-lumen projector with a 200-inch screen, a speaker and a wireless mic. Weekly rentals work well for training programmes."
          ),
          section(
            "Delivery in Chandigarh",
            "We deliver from our Zirakpur shop to all sectors of Chandigarh, the Industrial Area, IT Park, Manimajra and Dhanas. Delivery and setup are included. For venues with entry passes or fixed setup times, tell us when booking and we plan around them."
          ),
        ],
        faqs: [
          faq(
            "Do you deliver projectors to all sectors of Chandigarh?",
            "Yes: every sector, plus Manimajra, IT Park, the Industrial Area and Dhanas. Delivery and setup are included."
          ),
          faq(
            "Chandigarh mein projector kiraye par kitne ka milega?",
            "HD projector (5000 lumens) ₹2,000 per day aur 200-inch screen ₹1,200 per day. Delivery aur setup shamil hai. Call ya WhatsApp karein: {phone}."
          ),
        ],
      }),
      cityPage("mohali", {
        seoTitle: "Projector on Rent in Mohali | Projector & Screen Hire",
        seoDescription:
          "Projector & screen on rent in Mohali: all phases and sectors, IT City, Aerocity and Airport Road. HD projector ₹2,000/day with setup. Call {phone}.",
        keywords: ["projector on rent in Mohali", "projector hire Mohali", "projector rent Mohali", "projector screen on rent Mohali", "Mohali mein projector kiraye par"],
        title: "Projector on rent in **Mohali**",
        intro:
          "IT companies in IT City, institutes, hospitals and the banquet halls along Airport Road keep our projectors busy in Mohali. We deliver to all phases and sectors, set up the projector and screen and test them with your laptop.",
        sections: [
          section(
            "Projector for corporate and IT events",
            "Town halls, client presentations, product demos, trainings and hackathons: bright projectors, large screens, conference mics and, if you want, a technician who stays through the session."
          ),
          section(
            "Delivery in Mohali",
            "Phases 1 to 11, Sectors 66 to 82, Aerocity, IT City, Sohana and Landran. Our Zirakpur shop is a short drive away via Airport Road, and delivery and setup are included."
          ),
        ],
        faqs: [
          faq(
            "Can I get a projector in Mohali on the same day?",
            "Often, yes, depending on what is free that day. Call or WhatsApp {phone} as early as you can and we will confirm right away."
          ),
          faq(
            "Mohali mein projector aur screen kiraye par kaise milega?",
            "Date, venue aur kitne log honge, yeh call ya WhatsApp par batayiye. Hum sahi projector aur screen bata kar usi din quote bhejte hain, aur delivery-setup hamari team karti hai."
          ),
        ],
      }),
      cityPage("zirakpur", {
        seoTitle: "Projector on Rent in Zirakpur | Shop on Bhabat Road",
        seoDescription:
          "Projector & screen on rent in Zirakpur from our shop on Bhabat Road. HD projector ₹2,000/day, 200-inch screen ₹1,200/day, quick delivery. Call {phone}.",
        keywords: ["projector on rent in Zirakpur", "projector hire Zirakpur", "projector rent Zirakpur", "projector screen Zirakpur", "Zirakpur mein projector"],
        title: "Projector on rent in **Zirakpur**",
        intro:
          "Our shop is on Bhabat Road in Zirakpur, so projectors for Zirakpur reach you fastest. You can also visit the shop to see the projector and screen before you book.",
        sections: [
          section(
            "Projector for functions and home events",
            "Birthday slideshows, wedding films in the banquet halls on VIP Road and Patiala Road, kitty parties and match nights in societies: a projector, screen and speakers make it feel like a cinema."
          ),
          section(
            "Delivery in Zirakpur",
            "We deliver and set up across Zirakpur: VIP Road, Patiala Road, Dhakoli, Baltana, Lohgarh, Peer Muchalla, Gazipur and Bhabat. Same-day bookings are often possible."
          ),
        ],
        faqs: [
          faq(
            "Where can I see the projector before renting in Zirakpur?",
            "At our shop: Shop No. 3, Jarnail Enclave, Bhabat Road, Zirakpur. Call {phone} before you come so the projector is ready for a demo."
          ),
          faq(
            "Zirakpur mein projector same day mil jayega?",
            "Aksar haan, us din kya free hai us par depend karta hai. Shop Zirakpur mein hi hai, isliye jaldi pahunch jata hai. Call ya WhatsApp karein: {phone}."
          ),
        ],
      }),
      cityPage("panchkula", {
        seoTitle: "Projector on Rent in Panchkula | Projector & Screen Hire",
        seoDescription:
          "Projector & screen on rent in Panchkula: all sectors, MDC and Industrial Area. For schools, offices, trainings and movie nights, with setup. Call {phone}.",
        keywords: ["projector on rent in Panchkula", "projector hire Panchkula", "projector rent Panchkula", "projector screen Panchkula", "Panchkula mein projector"],
        title: "Projector on rent in **Panchkula**",
        intro:
          "Schools, government offices, coaching institutes and families across Panchkula rent our projectors for presentations, annual functions, trainings and movie nights.",
        sections: [
          section(
            "Projector for schools and offices",
            "Annual functions, parent meetings, smart-class demos and office trainings: a bright projector with a large screen, a speaker and a mic, set up and tested before you start."
          ),
          section(
            "Delivery in Panchkula",
            "All sectors of Panchkula, the Mansa Devi Complex and the Industrial Area, with delivery and setup included. Pinjore and Kalka are possible with a delivery charge written in your quote."
          ),
        ],
        faqs: [
          faq(
            "Do you deliver projectors in Panchkula?",
            "Yes, to all sectors, the Mansa Devi Complex and the Industrial Area, with setup included. Pinjore and Kalka are quoted separately."
          ),
          faq(
            "Panchkula mein school function ke liye projector milega?",
            "Haan. Projector, bada screen, speaker aur mic, sab set up karke dete hain. Date aur venue batayiye: {phone}."
          ),
        ],
      }),
      cityPage("kharar", {
        seoTitle: "Projector on Rent in Kharar | For Colleges & Events",
        seoDescription:
          "Projector & screen on rent in Kharar, Sunny Enclave, Landran Road and Gharuan for seminars, college fests and movie nights, with setup. Call {phone}.",
        keywords: ["projector on rent in Kharar", "projector hire Kharar", "projector rent Kharar", "projector for college Kharar", "Kharar mein projector"],
        title: "Projector on rent in **Kharar**",
        intro:
          "Colleges and universities around Kharar and Gharuan, coaching centres and the new societies of Sunny Enclave rent our projectors for seminars, fests, presentations and movie nights.",
        sections: [
          section(
            "Projector for colleges and students",
            "Guest lectures, project presentations, placement talks, fests and farewell screenings: a bright projector with a big screen and sound, set up before the session and collected after."
          ),
          section(
            "Delivery in Kharar",
            "Kharar town, Sunny Enclave, Landran Road, the Kurali road and Gharuan. Any delivery charge is written in your quote before you book."
          ),
        ],
        faqs: [
          faq(
            "Do you deliver projectors to Kharar and Gharuan?",
            "Yes, to Kharar town, Sunny Enclave, Landran Road and the Gharuan area. Any delivery charge is mentioned in your quote."
          ),
          faq(
            "College event ke liye projector kiraye par milega?",
            "Haan. Projector, screen, speaker aur mic, sab set up karke dete hain. Date aur venue batayiye: {phone}."
          ),
        ],
      }),
      cityPage("dera-bassi", {
        seoTitle: "Projector on Rent in Dera Bassi | Trainings & Events",
        seoDescription:
          "Projector & screen on rent in Dera Bassi and Lalru for factory trainings, meetings, school functions and events, delivered from Zirakpur. Call {phone}.",
        keywords: ["projector on rent in Dera Bassi", "projector hire Dera Bassi", "projector rent Lalru", "projector for training Dera Bassi", "Dera Bassi mein projector"],
        title: "Projector on rent in **Dera Bassi**",
        intro:
          "Factories and companies in the Dera Bassi industrial area, schools and families in Dera Bassi and Lalru rent our projectors for trainings, safety sessions, dealer meets and functions.",
        sections: [
          section(
            "Projector for factory trainings and meetings",
            "Safety trainings, induction sessions, dealer meets and annual days: a bright projector that works in a lit hall, a screen sized for your group, plus a speaker and mic. Weekly rentals suit training programmes."
          ),
          section(
            "Delivery in Dera Bassi",
            "Dera Bassi is just down the highway from our Zirakpur shop. We deliver to Dera Bassi town, the industrial area, Lalru and nearby villages; any delivery charge is written in your quote."
          ),
        ],
        faqs: [
          faq(
            "Do you deliver projectors to Dera Bassi and Lalru?",
            "Yes. Dera Bassi is close to our Zirakpur shop, and we also deliver to Lalru and nearby villages. Any delivery charge is mentioned in your quote."
          ),
          faq(
            "Factory training ke liye projector hafte bhar ke liye milega?",
            "Haan, weekly aur monthly rent par bhi milta hai, aur per day rate kam padta hai. Call ya WhatsApp karein: {phone}."
          ),
        ],
      }),
    ],
  },
  {
    slug: "projector-screen-on-rent",
    name: "Projector screen",
    seoTitle: "Projector Screen on Rent in Chandigarh, Mohali, Zirakpur",
    seoDescription:
      "Projector screens on rent from 100 to 300 inches in Chandigarh, Mohali, Zirakpur & Panchkula. 200-inch screen ₹1,200/day, setup included. Call {phone}.",
    keywords: [
      "projector screen on rent",
      "projector screen on rent in Chandigarh",
      "projector screen on rent Mohali",
      "projector screen on rent Zirakpur",
      "projection screen rental",
      "200 inch screen on rent",
      "projector screen kiraye par",
      "प्रोजेक्टर स्क्रीन किराये पर",
    ],
    eyebrow: "Projector screen on rent",
    title: "Projector screen on rent in **Chandigarh, Mohali & Zirakpur**",
    intro:
      "Screens from 100 to 300 inches for meeting rooms, seminar halls, auditoriums, weddings and movie nights, delivered and set up with or without a projector.",
    priceNote: "200-inch screen ₹1,200/day · other sizes on request · HD projector ₹2,000/day.",
    highlights: [
      "Screens from 100 to 300 inches",
      "Rent the screen alone or with a projector",
      "Set up and levelled by our team",
      "Indoor halls and outdoor lawns",
      "Daily, weekly and monthly rentals",
    ],
    sections: [
      section(
        "Which screen size do you need?",
        "As a rough guide, a 100-inch screen suits rooms for up to about 50 people, a 150-inch screen around 100 to 150 people, and a 200-inch or larger screen halls with 200 people or more. Big lawns and auditoriums can go up to 300 inches.\nTell us the room size and the number of guests and we will suggest the size."
      ),
      section(
        "Screen alone or with a projector",
        "Already have a projector? Rent just the screen and we set it up at the right height. Need both? A projector and screen together is our most popular booking, and one team sets up both and makes sure the picture fills the screen."
      ),
      section(
        "Where our screens are used",
        "**Offices and seminar halls:** presentations everyone can read.\n**Schools and colleges:** annual functions, lectures and film screenings.\n**Weddings and functions:** slideshows, pre-wedding films and live feeds.\n**Movie and match nights:** a cinema-size picture on a lawn, terrace or society hall."
      ),
    ],
    faqs: [
      faq(
        "What is the rent of a projector screen?",
        "Our 200-inch screen is ₹1,200 per day; other sizes are priced on request. Call or WhatsApp {phone} with the room size for a quote."
      ),
      faq(
        "Projector screen kiraye par kitne ka milta hai?",
        "200-inch screen ₹1,200 per day. Baaki size ka rate room ke size ke hisaab se batate hain. Call ya WhatsApp karein: {phone}."
      ),
      faq(
        "Can I rent only the screen without a projector?",
        "Yes. Rent the screen on its own and we deliver and set it up at your venue. If your projector needs a cable or adapter, tell us and we bring it."
      ),
      faq(
        "Can the screen be used outdoors?",
        "Yes, on lawns and terraces in calm weather; we set it up securely. For shows in daylight an LED wall is brighter."
      ),
    ],
  },
];
