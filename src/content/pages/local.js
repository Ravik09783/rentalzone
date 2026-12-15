// Content of the "local" pages: one landing page per service
// (/services/<slug>) and per area served (/areas/<slug>), plus the /areas
// hub that links them all. These pages exist so Google can match searches
// such as "LED wall on rent in Mohali" or "sound system on rent Zirakpur" to
// a page that answers exactly that. Each page's text is its own (no copy-paste
// between cities), which is what keeps them useful rather than doorway pages.
//
// In labels, {area} is replaced by an area's name and {name} by the page's name.

import { button, text, textarea, link, list, textList, seoSection, BOLD_HELP, LINES_HELP } from "../helpers";

const faq = (question, answer) => ({ question, answer });
const section = (heading, body) => ({ heading, body });

/* ───────── service pages: /services/<slug> ───────── */

const SERVICES = [
  {
    slug: "led-wall-on-rent",
    name: "LED wall",
    seoTitle: "LED Wall on Rent in Chandigarh, Mohali, Zirakpur & Panchkula",
    seoDescription:
      "LED video wall on rent for weddings, stage shows and corporate events in Chandigarh, Mohali, Zirakpur & Panchkula. Any size, with setup. Call {phone}.",
    eyebrow: "LED wall on rent",
    title: "LED wall on rent in **Chandigarh, Mohali & Zirakpur**",
    intro:
      "A bright LED video wall turns any stage into the centre of attention. We build it to the size your stage needs, connect your videos, slides or a live camera, and keep an operator on it till the event ends.",
    priceNote: "Priced by size (square feet) and number of days. Send us the stage size and date for a same-day quote.",
    highlights: [
      "Wall size built to your stage",
      "Videos, slides, logos and live camera feed",
      "Laptop or media player and operator on request",
      "Delivery, assembly and testing included",
      "Indoor halls, lawns and exhibition stalls",
    ],
    sections: [
      section(
        "Where an LED wall works best",
        "**Weddings and receptions:** a backdrop behind the stage for the couple's photos, pre-wedding films and the live feed from the photographer, so guests at the back see everything.\n**Corporate events and product launches:** your logo, presentation and videos on a screen that stays sharp even with the hall lights on.\n**Stage shows, college fests and DJ nights:** visuals that move with the music, sponsor logos and the live performance on screen.\n**Exhibitions and showrooms:** a wall that pulls visitors to your stall from across the hall."
      ),
      section(
        "How booking an LED wall works",
        "Tell us the venue, the event date and the stage size, or simply the number of guests. We suggest a wall size, send a clear quote and fix the date once the advance is in.\nOn the day our team reaches the venue early, assembles the panels on a stable structure, connects power and the video source, and tests everything with your content before guests arrive. After the event we dismantle and collect it."
      ),
      section(
        "Choosing the right size",
        "As a rough guide, a wall around 10 × 6 ft suits a banquet hall stage, while lawns and large halls usually need 16 × 9 ft or more so the people at the back can read the screen. If the wall will be outdoors or in daylight, tell us when booking so we plan brightness, structure and power. We are happy to visit or look at photos of the venue before suggesting a size."
      ),
    ],
    faqs: [
      faq(
        "What is the price of an LED wall on rent?",
        "LED walls are priced by size in square feet and by the number of days, plus the operator if you need one. Send us your stage size, venue and date on WhatsApp or call, and we will send an exact quote the same day."
      ),
      faq(
        "Which areas do you deliver LED walls to?",
        "Chandigarh, Mohali, Panchkula and Zirakpur, plus Kharar, Dera Bassi and nearby towns. Our shop is in Zirakpur, so most of the Tricity is a short drive away."
      ),
      faq(
        "How early do you set up the LED wall?",
        "We usually reach a few hours before the event so the wall is assembled and tested with your content before guests arrive. For morning events we can set up the evening before if the venue allows."
      ),
      faq(
        "Can you show a live camera feed on the LED wall?",
        "Yes. We can connect your photographer's or videographer's camera so the stage is shown live, and switch between the live feed, videos and slides during the event."
      ),
    ],
  },
  {
    slug: "sound-system-on-rent",
    name: "Sound system & DJ",
    seoTitle: "Sound System on Rent in Zirakpur, Mohali & Chandigarh",
    seoDescription:
      "PA sound system, speakers and wireless mics on rent in Zirakpur, Mohali, Chandigarh & Panchkula. PA from ₹4,500/day, mics ₹800/day. Call {phone}.",
    eyebrow: "Sound system on rent",
    title: "Sound system & DJ setup on rent in the **Chandigarh Tricity**",
    intro:
      "Clear sound for a 50-seat seminar or a 1,000-guest wedding. We bring speakers, mixer, wireless mics and every cable, set them up for your venue and test them before your guests arrive.",
    priceNote: "PA systems from ₹4,500/day · DJ packages from ₹3,000/day · wireless mic sets from ₹800/day. See Equipment & prices for the full list.",
    highlights: [
      "PA systems from 500 W to 2000 W",
      "Wireless handheld and collar (lapel) mics",
      "DJ console, mixer and party lights packages",
      "Tuned on site by our technician",
      "Backup units kept ready",
    ],
    sections: [
      section(
        "Sound for every kind of function",
        "**Weddings, sangeet and receptions:** dance-floor sound with deep bass, plus mics for speeches and the anchor.\n**Jagrans, kirtans and satsangs:** clean, reliable sound that carries to the last row, including early-morning and late-night setups.\n**Seminars, conferences and school functions:** podium and collar mics with clear speech for the whole hall.\n**Birthday parties, farewells and DJ nights:** a complete DJ setup with speakers, subwoofers, console and lights."
      ),
      section(
        "What comes with the rental",
        "Every sound booking includes speakers on stands, a mixer, all cables and connectors, delivery, setup and pickup. Wireless mics come with fresh batteries and are cleaned before every event. For bigger events a technician can stay at the venue to handle volume, mics and music changes."
      ),
      section(
        "Picking the right size",
        "A 500–1000 W system is enough for most indoor functions up to about 150 guests. Banquet halls, lawns and DJ nights usually need 2000 W or more with subwoofers. Tell us the venue and guest count and we will suggest the setup, so you do not pay for more than you need."
      ),
    ],
    faqs: [
      faq(
        "How much does a sound system on rent cost?",
        "Our 1000 W PA system is ₹4,500 per day, a DJ package starts at ₹3,000 per day and a wireless mic set is ₹800 per day. Prices for larger setups depend on the venue size and the number of days; call or WhatsApp for a quote."
      ),
      faq(
        "Do you provide a DJ along with the sound system?",
        "Yes. Book the sound system on its own, or book our DJ service: the full DJ setup with console, speakers, subwoofers and lights, and a DJ who plays your music."
      ),
      faq(
        "Can I rent just a mic and speaker for a small function?",
        "Yes. Small setups with one or two speakers and a couple of wireless mics are common for kirtans, birthday parties and office events. We deliver and set them up too."
      ),
    ],
  },
  {
    slug: "projector-on-rent",
    name: "Projector & screen",
    seoTitle: "Projector on Rent in Chandigarh, Mohali & Zirakpur (With Screen)",
    seoDescription:
      "Projector on rent in Chandigarh, Mohali, Zirakpur & Panchkula: HD 5000-lumen projector ₹2,000/day, 200-inch screen ₹1,200/day. Call {phone}.",
    eyebrow: "Projector on rent",
    title: "Projector and screen on rent in **Chandigarh, Mohali & Zirakpur**",
    intro:
      "Bright projectors that stay readable even with the lights on, and big screens up to 200 inches. Delivered, set up, connected to your laptop and tested before your meeting or event starts.",
    priceNote: "HD projector (5000 lumens) ₹2,000/day · 200-inch screen ₹1,200/day. See Equipment & prices for the full list.",
    highlights: [
      "HD projectors up to 5000 lumens",
      "Screens from 100 to 200 inches and above",
      "HDMI cables and laptop connection sorted",
      "Setup and testing before you start",
      "Single-day, weekly and monthly rentals",
    ],
    sections: [
      section(
        "When to rent a projector",
        "**Seminars, trainings and AGMs:** slides that everyone in the hall can read.\n**Schools, colleges and coaching events:** presentations, prize distributions and film screenings.\n**Weddings and family functions:** photo slideshows and pre-wedding films on a big screen.\n**Movie nights and match screenings:** a cinema-size picture for a lawn or a society hall."
      ),
      section(
        "Projector or LED wall?",
        "A projector and screen is the most economical way to get a big picture indoors, in a hall where the lights can be dimmed. For bright halls, daylight or outdoor stages an LED wall is the better choice. Not sure which you need? Tell us about the venue and we will suggest the right one."
      ),
    ],
    faqs: [
      faq(
        "What is the rent of a projector per day?",
        "Our HD projector with 5000 lumens is ₹2,000 per day and a 200-inch projection screen is ₹1,200 per day. Delivery and setup across the Tricity are included in most bookings; your quote says exactly what is included."
      ),
      faq(
        "Will the projector work with my laptop?",
        "Yes. We bring HDMI cables and adapters for most laptops and test the connection with you before the event. We can also rent you a laptop if needed."
      ),
      faq(
        "Can I rent a projector for a week or a month?",
        "Yes. Weekly and monthly rentals are available for offices, trainings and exhibitions, at a better rate than daily rentals."
      ),
    ],
  },
  {
    slug: "led-tv-on-rent",
    name: "LED TV",
    seoTitle: "LED TV on Rent in Chandigarh, Mohali & Zirakpur (43–75 inch)",
    seoDescription:
      "Smart LED TV on rent in Chandigarh, Mohali, Zirakpur & Panchkula: 43 inch ₹1,500, 55 inch ₹2,500, 75 inch ₹5,000 a day, with stand. Call {phone}.",
    eyebrow: "LED TV on rent",
    title: "LED TV on rent in **Chandigarh, Mohali & Zirakpur**",
    intro:
      "Smart TVs from 43 to 75 inches, delivered with stands and cables and set up at your venue. Ideal when a projector is too much and a laptop screen is too small.",
    priceNote: "43-inch ₹1,500/day · 55-inch 4K ₹2,500/day · 75-inch 4K ₹5,000/day. See Equipment & prices for the full list.",
    highlights: [
      "43, 55 and 75-inch smart TVs",
      "Floor stands or wall mounting",
      "Play from USB, laptop or phone",
      "Delivery and setup included",
      "Daily, weekly and monthly rentals",
    ],
    sections: [
      section(
        "Popular uses",
        "**Exhibitions and expos:** product videos and digital signage at your stall.\n**Offices and conference rooms:** presentations and video calls for a meeting or a training week.\n**Weddings and functions:** photo slideshows at the entrance or near the stage.\n**Match screenings and parties:** a big screen for cricket matches and gatherings at home or in a society hall."
      ),
      section(
        "What you get",
        "Each TV comes on a floor stand with HDMI and power cables, and our team sets it up where you want it. Tell us what you will play (USB, laptop, phone or a live feed) and we will make sure it works before you start."
      ),
    ],
    faqs: [
      faq(
        "How much does it cost to rent an LED TV?",
        "A 43-inch smart TV is ₹1,500 per day, a 55-inch 4K TV ₹2,500 per day and a 75-inch 4K QLED ₹5,000 per day. Longer rentals are cheaper per day; ask for a quote."
      ),
      faq(
        "Do the TVs come with a stand?",
        "Yes, every TV comes with a floor stand. Wall mounting is possible where the venue allows it."
      ),
      faq(
        "Is a security deposit needed for a TV?",
        "A refundable security deposit may apply to large TVs such as the 75-inch model. The amount is written in your quote and returned after the TV is collected and checked."
      ),
    ],
  },
  {
    slug: "stage-lighting-on-rent",
    name: "Stage & DJ lighting",
    seoTitle: "Stage & DJ Lights on Rent in Chandigarh, Mohali, Zirakpur",
    seoDescription:
      "Moving heads, par lights, fog machines and truss on rent for weddings, sangeet and DJ nights in Chandigarh, Mohali, Zirakpur & Panchkula. Call {phone}.",
    eyebrow: "Stage lighting on rent",
    title: "Stage and DJ lights on rent in the **Chandigarh Tricity**",
    intro:
      "Warm washes for a sangeet, sharp beams for a DJ night and clean light on the stage for speeches and photos. We plan the look, rig it safely and stay on call during the event.",
    priceNote: "Priced by the lighting setup and number of days. Share the venue and stage size for a quote.",
    highlights: [
      "Moving heads and LED par lights",
      "Fog and haze machines",
      "Truss and rigging for stages",
      "Lighting planned around your stage",
      "Technician on request",
    ],
    sections: [
      section(
        "Lighting for every event",
        "**Sangeet and wedding stages:** soft colours on the stage and dance floor that look great in photos.\n**DJ nights and parties:** moving heads, beams and fog that move with the music.\n**Stage shows and college fests:** front light for performers and effects for the big moments.\n**Corporate events:** clean, even light on the stage and podium, in your brand colours if you like."
      ),
      section(
        "Lighting with sound and LED wall",
        "Lights look best when they are planned together with the sound and the LED wall. Book them together and one team handles the whole stage, from the truss to the last cable."
      ),
    ],
    faqs: [
      faq(
        "What does a DJ lighting setup include?",
        "A typical setup has moving heads, LED par lights and a fog machine on stands or truss. We suggest the exact setup based on the size of the venue and the dance floor."
      ),
      faq(
        "Can you set up truss for the stage?",
        "Yes. We set up truss and rigging for stages and lighting, and our team checks that everything is safe and secure before the event."
      ),
    ],
  },
  {
    slug: "event-setup",
    name: "Complete event setup",
    seoTitle: "Event Organiser in Zirakpur, Mohali & Chandigarh: DJ, LED Wall, Decor",
    seoDescription:
      "One team for DJ, sound, LED wall, lights, flower decoration, photography and drone shoot at your event in Zirakpur, Mohali & Chandigarh. Call {phone}.",
    eyebrow: "Complete event setup",
    title: "Organising an event? We set up **everything on the stage**",
    intro:
      "DJ and sound, LED wall, lights, flower decoration, photography, video and drone shoot planned together, so you deal with one team and one bill. We work alongside your caterer or event planner and make sure everything is ready before the guests arrive.",
    priceNote: "Packages are built around your event and budget. Tell us the date, venue and guest count for a quote.",
    highlights: [
      "DJ, sound, LED wall and lights together",
      "Flower decoration for the stage and entrance",
      "Photography, video and drone shoot",
      "One point of contact and crew on site",
      "Serving the Tricity since 2008",
    ],
    sections: [
      section(
        "Events we set up",
        "**Weddings:** sangeet, mehendi, wedding and reception, with a technician who stays till the last dance.\n**Corporate events:** conferences, product launches, AGMs, dealer meets and award nights.\n**Colleges and schools:** annual functions, fests and convocations.\n**Religious and social functions:** jagrans, kirtans, satsangs and community events."
      ),
      section(
        "How it works",
        "1. Share the date, venue, guest count and what you have in mind.\n2. We suggest a setup and send a clear quote, usually the same day.\n3. On the day we arrive early, set up, test everything and stay on call or on site.\n4. After the event we pack up and collect everything."
      ),
    ],
    faqs: [
      faq(
        "Do you organise the whole event, including decoration and catering?",
        "We handle the DJ and sound, LED wall, lights, flower decoration, photography, video and drone shoot, with the crew to run them. For catering we happily work with your planner or caterer."
      ),
      faq(
        "How far in advance should I book?",
        "For weddings and weekend events, one to two weeks ahead is best, and earlier in the wedding season. Smaller setups can often be arranged in a day or two."
      ),
    ],
  },
  {
    slug: "dj-service",
    name: "DJ",
    seoTitle: "DJ in Zirakpur, Mohali & Chandigarh for Weddings & Parties",
    seoDescription:
      "Book a DJ with sound, bass, lights and fog for weddings, sangeet and parties in Zirakpur, Mohali, Chandigarh & Panchkula. From ₹3,000/day. Call {phone}.",
    eyebrow: "DJ for weddings and parties",
    title: "DJ for weddings and parties in the **Chandigarh Tricity**",
    intro:
      "A packed dance floor needs three things: a DJ who reads the crowd, sound with real bass, and lights that move with the music. We bring all three, set up before the guests arrive and play till the last song.",
    priceNote: "DJ setup packages from ₹3,000/day. The price with a DJ depends on the hours, the venue size and the lights; ask for a quote.",
    highlights: [
      "DJ with complete setup",
      "Speakers, subwoofers and DJ console",
      "Moving heads, par lights and fog",
      "Bollywood, Punjabi and party music, or your playlist",
      "Wireless mic for announcements",
    ],
    sections: [
      section(
        "DJ for every celebration",
        "**Weddings and sangeet:** the baraat, the couple's entry, the family performances and the dance floor till late.\n**Birthday and anniversary parties:** at home, on a terrace or in a banquet hall.\n**College farewells, freshers' and DJ nights:** big sound, lights and a DJ who keeps the energy up.\n**Corporate parties and New Year nights:** music for dinner, then a full dance floor."
      ),
      section(
        "Your music, your way",
        "Share your favourite songs and the ones to avoid, and the moments that need a special track, like the bride's entry or the first dance. Our DJ plans the music around your function and takes requests from the dance floor."
      ),
    ],
    faqs: [
      faq(
        "How much does a DJ cost for a wedding or party?",
        "Our DJ setup packages start at ₹3,000 per day. The total with a DJ depends on the number of hours, the size of the venue and the lights you want. Call or WhatsApp us with the date and venue for an exact quote."
      ),
      faq(
        "Can you add an LED wall or flower decoration with the DJ?",
        "Yes. Many customers book the DJ together with an LED wall, stage lights and flower decoration, so one team handles the whole stage."
      ),
      faq(
        "Till what time can the DJ play?",
        "As long as the venue and local rules allow. Tell us the timings when booking, and check the venue's own sound and timing rules."
      ),
    ],
  },
  {
    slug: "photography-videography",
    name: "Photography & videography",
    seoTitle: "Photographer & Videographer in Zirakpur, Mohali, Chandigarh",
    seoDescription:
      "Wedding and event photography, videos, highlight films and drone shots in Zirakpur, Mohali, Chandigarh & Panchkula. Call {phone} for a quote.",
    eyebrow: "Photography and videography",
    title: "Photographer and videographer for **weddings and events**",
    intro:
      "Your function happens once; the photos and videos stay for a lifetime. We cover weddings, parties and corporate events with candid and traditional photography, full videos and short highlight films.",
    priceNote: "Priced by the event, the hours and what you want delivered. Share the date and venue for a quote.",
    highlights: [
      "Candid and traditional photography",
      "Full event video and highlight films",
      "Drone shots on request",
      "Live feed to the LED wall",
      "Weddings, parties and corporate events",
    ],
    sections: [
      section(
        "What we cover",
        "**Weddings:** roka, haldi, mehendi, sangeet, the wedding and the reception.\n**Birthdays and family functions:** candid moments and family portraits.\n**Corporate events:** conferences, launches, award nights and team events, with quick photo delivery for your social media.\n**College and school events:** annual functions, fests and convocations."
      ),
      section(
        "Photography together with the stage setup",
        "Because we also set up the sound, lights and LED wall, our photographer and video team plan together with the stage crew: the lighting suits the camera, and the live video can go straight to the LED wall so every guest sees the stage."
      ),
    ],
    faqs: [
      faq(
        "How much does a photographer cost for a wedding or event?",
        "It depends on the number of functions, the hours and what you want delivered: edited photos, a full video, a highlight film or drone shots. Tell us the dates and venue and we will send a clear quote."
      ),
      faq(
        "When will we get the photos and videos?",
        "A first set of photos can usually be shared soon after the event; the full edited photos and videos take longer. The delivery time is written in your quote."
      ),
    ],
  },
  {
    slug: "drone-shoot",
    name: "Drone shoot",
    seoTitle: "Drone Shoot in Mohali, Zirakpur & Chandigarh for Weddings",
    seoDescription:
      "Drone photography and video for weddings, events and properties in Mohali, Zirakpur, Chandigarh & Panchkula. Airspace checked first. Call {phone}.",
    eyebrow: "Drone shoot",
    title: "Drone shoot for **weddings and events**",
    intro:
      "Aerial shots of the venue, the baraat, the crowd and the decoration make any wedding or event video look grand. Our operator plans the shots with your photographer and flies only where it is allowed.",
    priceNote: "Priced by the event and the hours of flying. Share the date and venue for a quote.",
    highlights: [
      "Aerial photos and video",
      "Weddings, baraat and outdoor functions",
      "Property, farmhouse and site shoots",
      "Planned with your photo and video team",
      "Airspace checked before we confirm",
    ],
    sections: [
      section(
        "Where a drone adds the most",
        "**Weddings:** the venue from above, the baraat arriving and the full decoration.\n**Outdoor events and fests:** the size of the crowd and the stage in one shot.\n**Properties, farmhouses and projects:** aerial photos and videos for sale listings and progress updates.\n**Corporate events and launches:** opening shots for your event film."
      ),
      section(
        "Flying safely and legally",
        "Parts of the Tricity, especially around the airport in Mohali and Zirakpur, are restricted for drones. Before we confirm a booking we check your venue on the government's airspace map and tell you what is possible. Indoor halls and crowded spaces may also limit where the drone can fly."
      ),
    ],
    faqs: [
      faq(
        "Can a drone be flown anywhere in Mohali or Zirakpur?",
        "No. Areas close to the airport are restricted for drones. Share your venue address and we will check it before confirming, so there are no surprises on the day."
      ),
      faq(
        "Can I book only the drone shoot with my own photographer?",
        "Yes. Our drone operator can work with your photographer and share the footage with them for the final video."
      ),
    ],
  },
  {
    slug: "camera-on-rent",
    name: "Camera",
    seoTitle: "Camera on Rent in Chandigarh, Mohali & Zirakpur",
    seoDescription:
      "Video and DSLR cameras on rent, with or without a cameraman, plus live feed and live streaming in Chandigarh, Mohali & Zirakpur. Call {phone}.",
    eyebrow: "Camera on rent",
    title: "Camera on rent in **Chandigarh, Mohali & Zirakpur**",
    intro:
      "Video and DSLR cameras for recording your event, showing the stage live on an LED wall or TV, or streaming it online. Rent the camera on its own or with a cameraman who runs it for you.",
    priceNote: "Priced by the camera and number of days, with or without a cameraman. Ask for a quote.",
    highlights: [
      "Video and DSLR cameras",
      "With or without a cameraman",
      "Live feed to an LED wall or TV",
      "Live streaming for online guests",
      "Tripods, batteries and cards included",
    ],
    sections: [
      section(
        "What people rent cameras for",
        "**Weddings and functions:** recording the ceremony and showing it live on an LED wall for guests at the back.\n**Seminars and conferences:** recording talks and streaming them for people who could not attend.\n**Religious events:** live streaming a kirtan, path or satsang for family abroad.\n**Shoots and projects:** a camera for a short film, a college project or a product shoot."
      ),
      section(
        "Live on the big screen",
        "Combine a camera with our LED wall or TVs and everything on stage is shown live, so every guest sees the vows, the speeches and the performances. Our technician connects the camera to the screen and switches between the live feed and your videos."
      ),
    ],
    faqs: [
      faq(
        "Can I rent a camera without a cameraman?",
        "Yes, the camera can be rented on its own for experienced users. For events, most people book a cameraman along with it so they can enjoy the function."
      ),
      faq(
        "Can you stream my event live online?",
        "Yes. We can set up cameras and stream the event on YouTube or Facebook so relatives and colleagues can watch from anywhere. A stable internet connection at the venue is needed."
      ),
    ],
  },
  {
    slug: "flower-decoration",
    name: "Flower decoration",
    seoTitle: "Flower Decoration in Zirakpur, Mohali & Chandigarh",
    seoDescription:
      "Fresh and artificial flower decoration for wedding stages, mandaps, entrances, cars and homes in Zirakpur, Mohali & Chandigarh. Call {phone}.",
    eyebrow: "Flower decoration",
    title: "Flower decoration for **weddings and functions**",
    intro:
      "Fresh flowers turn a hall into a celebration. We decorate stages, mandaps, entrances, cars and homes with fresh or artificial flowers, in the colours and style you choose.",
    priceNote: "Priced by the design, the flowers and the area to decorate. Send us photos you like for a quote.",
    highlights: [
      "Stage and mandap decoration",
      "Entrance gates and walkways",
      "Wedding car decoration",
      "Home decoration for functions",
      "Fresh or artificial flowers",
    ],
    sections: [
      section(
        "What we decorate",
        "**Wedding stages and mandaps:** floral backdrops, garlands and arches.\n**Entrances and walkways:** flower gates and welcome boards.\n**Wedding cars:** fresh flower designs for the doli car.\n**Homes and functions:** haldi, mehendi, path, griha pravesh, birthdays and anniversaries."
      ),
      section(
        "Decoration with lights and sound",
        "Flowers look their best with the right light. Book the decoration together with our stage lights, sound and LED wall, and one team plans the whole look of your stage."
      ),
    ],
    faqs: [
      faq(
        "How much does flower decoration cost?",
        "It depends on the design, the type of flowers (fresh or artificial) and the size of the area. Send us photos of designs you like and the venue, and we will send a quote."
      ),
      faq(
        "Do you decorate cars for weddings?",
        "Yes, we decorate the wedding car with fresh flowers in the design and colours you choose. Book a few days ahead in the wedding season."
      ),
    ],
  },
];

/* ───────── area pages: /areas/<slug> ───────── */

const AREAS = [
  {
    slug: "zirakpur",
    name: "Zirakpur",
    seoTitle: "DJ, LED Wall, Sound & Projector on Rent in Zirakpur",
    seoDescription:
      "DJ, sound system, LED wall, projector and LED TV on rent in Zirakpur from our Bhabat Road shop. Quick delivery and setup. Call {phone}.",
    eyebrow: "Rentals in Zirakpur",
    title: "Event equipment on rent in **Zirakpur**",
    intro:
      "Our shop is on Bhabat Road in Zirakpur, so Zirakpur is home ground for us. LED walls, sound and DJ setups, projectors, TVs and lights reach your venue quickly, and you can visit the shop to see the equipment first.",
    localities: [
      "VIP Road",
      "Patiala Road",
      "Airport Road (PR-7)",
      "Dhakoli",
      "Baltana",
      "Lohgarh",
      "Peer Muchalla",
      "Bhabat",
      "Gazipur",
      "Singhpura",
      "Nagla",
    ],
    deliveryNote: "Delivery and setup are included for Zirakpur venues, and same-day bookings are often possible.",
    sections: [
      section(
        "Why book locally",
        "Being in Zirakpur means short travel to banquet halls on VIP Road and the Patiala Road and Airport Road stretches, quicker setups, and a backup unit that is never far away if something needs replacing. If you are planning a function at home or in your society, you can drop by the shop, see the speakers or TVs and take a quote on the spot."
      ),
      section(
        "Events we set up in Zirakpur",
        "Weddings and receptions in the banquet halls and resorts along the highway, birthday parties and kitty parties in societies, jagrans and kirtans, office events, and shop openings. Tell us the venue and we will suggest the right setup."
      ),
    ],
    faqs: [
      faq(
        "Where is your shop in Zirakpur?",
        "Shop No. 3, Jarnail Enclave, Bhabat Road, Zirakpur. You are welcome to visit during opening hours to see the equipment. Call ahead if you want a demo of something specific."
      ),
      faq(
        "Can I get an LED wall or sound system in Zirakpur on the same day?",
        "Often, yes, depending on what is free that day. Call or WhatsApp us as early as you can and we will confirm availability right away."
      ),
    ],
  },
  {
    slug: "mohali",
    name: "Mohali",
    seoTitle: "DJ, LED Wall, Sound & Projector on Rent in Mohali",
    seoDescription:
      "DJ, sound system, LED wall, projector and LED TV on rent in Mohali: all phases and sectors, Aerocity and IT City. Delivery and setup. Call {phone}.",
    eyebrow: "Rentals in Mohali",
    title: "LED wall, sound and projector on rent in **Mohali**",
    intro:
      "From corporate events in IT City to weddings in the banquet halls along Airport Road, we deliver and set up event equipment all over Mohali. Our Zirakpur shop is a short drive away on the Airport Road.",
    localities: [
      "Phases 1 to 11",
      "Sectors 66 to 82",
      "Aerocity",
      "IT City",
      "Airport Road",
      "Sohana",
      "Landran",
      "Industrial Area",
      "New Chandigarh (Mullanpur)",
    ],
    deliveryNote: "Delivery and setup are included for venues in Mohali.",
    sections: [
      section(
        "Corporate events and seminars",
        "Mohali's IT companies, hospitals, colleges and institutes keep us busy with conferences, trainings and town halls. We bring projectors or LED walls, podium and collar mics, laptops and a technician who stays through the session if you need one."
      ),
      section(
        "Weddings and parties",
        "For weddings, sangeets and receptions in Mohali's banquet halls, hotels and farmhouses we set up the dance-floor sound, stage lights and an LED wall for the stage backdrop and live feed."
      ),
    ],
    faqs: [
      faq(
        "Do you deliver to all sectors of Mohali?",
        "Yes, all phases and sectors of Mohali, Aerocity, IT City and nearby areas such as Sohana, Landran and New Chandigarh."
      ),
      faq(
        "Can I rent a projector in Mohali for an office presentation?",
        "Yes. We deliver the projector and screen (or a large TV), connect it to your laptop and test it before your meeting. Weekly rentals are available for trainings."
      ),
    ],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    seoTitle: "DJ, LED Wall, Sound & Projector on Rent in Chandigarh",
    seoDescription:
      "DJ, sound system, LED wall, projector, LED TV and lights on rent in every sector of Chandigarh, with delivery and setup. Call {phone}.",
    eyebrow: "Rentals in Chandigarh",
    title: "Event equipment on rent in **Chandigarh**",
    intro:
      "Conferences in Sector 17 and the Industrial Area, college functions, weddings in hotels and community centres, and parties at home: we deliver, set up and run the equipment in every sector of Chandigarh.",
    localities: [
      "All sectors",
      "Sector 17 and Sector 35",
      "Industrial Area Phase 1 and 2",
      "IT Park and Kishangarh",
      "Manimajra",
      "Dhanas and Sarangpur",
      "Mauli Jagran",
    ],
    deliveryNote: "Delivery and setup are included for venues in Chandigarh.",
    sections: [
      section(
        "Conferences, colleges and offices",
        "Chandigarh's offices, colleges, hospitals and government institutions hold seminars, trainings and annual functions all year. We bring the projector or LED wall, conference mics and speakers, and a technician to run them, so your event starts on time."
      ),
      section(
        "Weddings, parties and community events",
        "For weddings in hotels and banquet halls, functions in community centres and parties at home, we set up sound, lighting and screens to suit the venue and the guest count."
      ),
    ],
    faqs: [
      faq(
        "Do you deliver equipment in Chandigarh?",
        "Yes, to every sector of Chandigarh, plus Manimajra, IT Park and the Industrial Area. Delivery and setup are included."
      ),
      faq(
        "Can you set up equipment at a government or college venue?",
        "Yes. We regularly set up at college auditoriums, halls and institutional venues. Share any venue rules (entry passes, setup timings) and we will plan around them."
      ),
    ],
  },
  {
    slug: "panchkula",
    name: "Panchkula",
    seoTitle: "DJ, LED Wall, Sound & Projector on Rent in Panchkula",
    seoDescription:
      "DJ, sound for jagrans, LED wall, projector and LED TV on rent across Panchkula and MDC, with delivery and setup. Call {phone}.",
    eyebrow: "Rentals in Panchkula",
    title: "LED wall, sound and projector on rent in **Panchkula**",
    intro:
      "Weddings, jagrans, school functions and corporate events across Panchkula's sectors and the Mansa Devi area. We bring the equipment, set it up and test it before your guests arrive.",
    localities: [
      "All sectors",
      "Mansa Devi Complex (MDC)",
      "Industrial Area Phase 1 and 2",
      "Pinjore (on request)",
      "Kalka (on request)",
    ],
    deliveryNote: "Delivery and setup are included for Panchkula; Pinjore and Kalka are quoted separately.",
    sections: [
      section(
        "Religious and community functions",
        "Jagrans, kirtans and satsangs need sound that carries clearly to the last row and runs through the night. We set up the speakers, mixer and mics, and a technician can stay until the end."
      ),
      section(
        "Weddings, schools and offices",
        "For weddings and receptions we set up sound, lights and an LED wall for the stage. For school functions and office events we bring projectors, TVs and conference mics."
      ),
    ],
    faqs: [
      faq(
        "Do you deliver to Panchkula?",
        "Yes, to all sectors of Panchkula, the Mansa Devi Complex and the Industrial Area. Pinjore and Kalka are possible with a delivery charge mentioned in your quote."
      ),
      faq(
        "Can you provide sound for an all-night jagran?",
        "Yes. We set up the full sound system with mics for the singers and keep a technician available through the night on request."
      ),
    ],
  },
  {
    slug: "dera-bassi",
    name: "Dera Bassi",
    seoTitle: "DJ, LED Wall & Sound System on Rent in Dera Bassi",
    seoDescription:
      "DJ, sound system, LED wall, projector and LED TV on rent in Dera Bassi and Lalru, delivered from our Zirakpur shop. Call {phone}.",
    eyebrow: "Rentals in Dera Bassi",
    title: "Event equipment on rent in **Dera Bassi**",
    intro:
      "Dera Bassi is just down the highway from our Zirakpur shop. We deliver sound and DJ setups, LED walls, projectors, TVs and lights for weddings, functions and company events in Dera Bassi, Lalru and nearby villages.",
    localities: [
      "Dera Bassi town",
      "Industrial Area",
      "Lalru",
      "Mubarakpur",
      "Bhankharpur",
      "Banquet halls on the Ambala highway",
    ],
    deliveryNote: "Delivery and setup in Dera Bassi are available; any delivery charge is written in your quote.",
    sections: [
      section(
        "Weddings and family functions",
        "For weddings, receptions and family functions in the palaces and banquet halls around Dera Bassi, we set up dance-floor sound, DJ lights and an LED wall for the stage."
      ),
      section(
        "Company events in the industrial area",
        "Factories and companies in the Dera Bassi industrial belt book us for annual days, safety trainings, dealer meets and Diwali functions: projectors or LED walls, mics, speakers and a technician."
      ),
    ],
    faqs: [
      faq(
        "Do you deliver to Dera Bassi and Lalru?",
        "Yes. Dera Bassi is close to our Zirakpur shop, and we also deliver to Lalru and nearby villages. Any delivery charge is mentioned in your quote."
      ),
      faq(
        "Can you set up for a function at a farmhouse or village venue?",
        "Yes. Tell us about the power supply at the venue; for open grounds we can suggest a generator along with the sound or LED wall."
      ),
    ],
  },
  {
    slug: "kharar",
    name: "Kharar",
    seoTitle: "DJ, LED Wall, Sound & Projector on Rent in Kharar",
    seoDescription:
      "DJ, sound system, LED wall, projector and LED TV on rent in Kharar, Sunny Enclave and Landran Road, with delivery and setup. Call {phone}.",
    eyebrow: "Rentals in Kharar",
    title: "Event equipment on rent in **Kharar**",
    intro:
      "Kharar's new sectors, colleges and banquet halls host weddings, college fests and functions all year. We deliver and set up LED walls, sound and DJ systems, projectors and TVs across Kharar and the Landran Road belt.",
    localities: [
      "Kharar town",
      "Sunny Enclave",
      "Landran Road",
      "Kharar–Kurali Road",
      "Gharuan and Chandigarh University area",
      "Desu Majra",
      "Santemajra",
    ],
    deliveryNote: "Delivery and setup in Kharar are available; any delivery charge is written in your quote.",
    sections: [
      section(
        "College fests and student events",
        "The colleges and universities around Kharar and Gharuan run fests, freshers' and farewell parties every season. We set up big PA systems, DJ consoles, stage lights and LED walls that hold up through long, loud days."
      ),
      section(
        "Weddings and society functions",
        "For weddings in the banquet halls on the Kharar–Landran and Kurali roads, and for functions in the new societies, we bring the sound, lights and screens and set them up before the guests arrive."
      ),
    ],
    faqs: [
      faq(
        "Do you deliver to Kharar and Sunny Enclave?",
        "Yes, to Kharar town, Sunny Enclave, Landran Road, the Kurali road and the Gharuan area. Any delivery charge is mentioned in your quote."
      ),
      faq(
        "Can you handle sound and lights for a college fest?",
        "Yes. Tell us the stage size, the crowd and the schedule, and we will suggest a setup with a crew that stays through the event."
      ),
    ],
  },
];

/* ───────── how people search: keywords + a Hinglish question per page ───────── */
// Many customers type in Hinglish ("DJ kitne ka hai") or Hindi. Google ranks on
// the visible text, so each page answers one such question on the page itself;
// the keywords only fill the page's keywords meta tag.

const SEARCH_TERMS = {
  "led-wall-on-rent": {
    keywords: ["LED wall on rent", "LED wall on rent in Chandigarh", "LED wall on rent in Mohali", "LED wall on rent Zirakpur", "LED screen on rent", "LED video wall rental", "LED wall for wedding", "LED wall kiraye par", "LED screen kiraye pe", "एलईडी वॉल किराये पर"],
    faq: faq(
      "LED wall kiraye par kitne ka milta hai?",
      "LED wall ka rate uske size (square feet) aur kitne din chahiye, us hisaab se lagta hai. Stage ka size, venue aur date call ya WhatsApp par bhejiye, hum usi din exact rate bata denge. Delivery, fitting aur testing hamari team karti hai."
    ),
  },
  "sound-system-on-rent": {
    keywords: ["sound system on rent", "sound system on rent in Zirakpur", "sound system on rent Mohali", "PA system rental Chandigarh", "speaker on rent", "mic on rent", "sound system kiraye par", "speaker kiraye pe", "साउंड सिस्टम किराये पर", "जागरण के लिए साउंड"],
    faq: faq(
      "Sound system kiraye par kitne ka milega?",
      "1000 W PA system ₹4,500 per day, DJ package ₹3,000 per day se aur wireless mic set ₹800 per day. Bade function ke liye venue aur guests ki ginti batayiye, hum sahi setup aur rate bata denge."
    ),
  },
  "projector-on-rent": {
    keywords: ["projector on rent", "projector on rent in Chandigarh", "projector on rent Mohali", "projector and screen rental", "projector rent per day", "projector kiraye par", "प्रोजेक्टर किराये पर"],
    faq: faq(
      "Projector kiraye par kitne ka milta hai?",
      "HD projector (5000 lumens) ₹2,000 per day aur 200-inch screen ₹1,200 per day. Tricity mein zyada-tar bookings mein delivery aur setup shamil hai; quote mein sab likha hota hai."
    ),
  },
  "led-tv-on-rent": {
    keywords: ["LED TV on rent", "TV on rent in Chandigarh", "TV on rent Mohali", "smart TV rental", "55 inch TV on rent", "TV kiraye par", "टीवी किराये पर"],
    faq: faq(
      "LED TV kiraye par milta hai kya?",
      "Haan. 43 inch ₹1,500, 55 inch ₹2,500 aur 75 inch ₹5,000 per day, stand aur cables ke saath. Hafte ya mahine ke liye lene par per day rate aur kam padta hai."
    ),
  },
  "stage-lighting-on-rent": {
    keywords: ["stage lighting on rent", "DJ lights on rent", "moving head lights rental", "truss on rent", "wedding lighting Zirakpur", "DJ lights kiraye par", "शादी की लाइटिंग"],
    faq: faq(
      "Shaadi ke liye DJ lights aur truss kiraye par milte hain?",
      "Haan. Moving heads, par lights, fog machine aur truss, sab milta hai. Stage aur dance floor ka size batayiye, hum us hisaab se setup bata denge."
    ),
  },
  "event-setup": {
    keywords: ["event organiser Zirakpur", "event management Mohali", "event planner Chandigarh", "wedding planner Zirakpur", "birthday party organiser", "event organise karna", "shaadi ka intezaam", "इवेंट मैनेजमेंट"],
    faq: faq(
      "Poora event organise karwana ho to kya karein?",
      "Bas date, venue aur guests ki ginti batayiye. DJ, sound, LED wall, lights, phoolon ki sajavat, photography aur drone, sab ek hi team se aur ek hi bill mein. Catering ke liye hum aapke caterer ke saath milkar kaam karte hain."
    ),
  },
  "dj-service": {
    keywords: ["DJ in Zirakpur", "DJ in Mohali", "DJ in Chandigarh", "DJ for wedding", "DJ for birthday party", "DJ on rent", "DJ booking", "DJ wala", "shaadi ke liye DJ", "डीजे बुकिंग", "शादी के लिए डीजे"],
    faq: faq(
      "Shaadi ke liye DJ kitne ka padta hai?",
      "DJ setup ₹3,000 per day se shuru hota hai. DJ ke saath poora rate ghante, venue ke size aur lights par depend karta hai. Date aur venue batayiye, hum exact rate bata denge."
    ),
  },
  "photography-videography": {
    keywords: ["photographer in Zirakpur", "photographer in Mohali", "wedding photographer Chandigarh", "videographer Zirakpur", "candid photography", "event photographer", "shaadi ka photographer", "फोटोग्राफर"],
    faq: faq(
      "Shaadi ke liye photographer kitne ka milega?",
      "Yeh functions ki ginti, ghante aur aapko kya chahiye (photos, video, highlight film, drone) us par depend karta hai. Date aur venue batayiye, hum clear quote bhej denge."
    ),
  },
  "drone-shoot": {
    keywords: ["drone shoot Mohali", "drone shoot Zirakpur", "drone photography Chandigarh", "drone for wedding", "drone videography", "shaadi mein drone", "ड्रोन शूट"],
    faq: faq(
      "Drone udane ki permission kaise milti hai?",
      "Venue ka address bhejiye. Hum pehle sarkari airspace map par check karte hain ki wahan drone uda sakte hain ya nahi. Airport ke paas ke area mein drone udana mana hai, isliye booking se pehle hi bata dete hain."
    ),
  },
  "camera-on-rent": {
    keywords: ["camera on rent", "camera on rent Chandigarh", "video camera rental Mohali", "DSLR on rent", "live streaming services", "camera kiraye par", "कैमरा किराये पर"],
    faq: faq(
      "Camera kiraye par cameraman ke saath milega?",
      "Haan, camera akela bhi milta hai aur cameraman ke saath bhi. Shaadi ya event ko LED wall ya TV par live bhi dikha sakte hain, aur YouTube/Facebook par live stream bhi kar sakte hain."
    ),
  },
  "flower-decoration": {
    keywords: ["flower decoration Zirakpur", "flower decoration Mohali", "wedding car decoration", "stage decoration", "mandap decoration", "phoolon ki sajavat", "gaadi ki sajavat", "फूलों की सजावट"],
    faq: faq(
      "Phoolon ki sajavat kitne ki padti hai?",
      "Design, phool (asli ya artificial) aur kitna area sajana hai, us hisaab se rate lagta hai. Jo design pasand ho uski photo aur venue bhejiye, hum rate bata denge."
    ),
  },
  zirakpur: {
    keywords: ["event rental Zirakpur", "DJ in Zirakpur", "LED wall on rent Zirakpur", "sound system on rent Zirakpur", "flower decoration Zirakpur","Zirakpur mein DJ", "जीरकपुर डीजे"],
    faq: faq(
      "Zirakpur mein LED wall ya DJ usi din mil sakta hai?",
      "Aksar haan, us din kya free hai us par depend karta hai. Hamari shop Bhabat Road, Zirakpur mein hai, isliye jitna jaldi ho call ya WhatsApp kariye."
    ),
  },
  mohali: {
    keywords: ["event rental Mohali", "DJ in Mohali", "LED wall on rent Mohali", "sound system on rent Mohali", "projector on rent Mohali", "Mohali mein DJ", "मोहाली डीजे"],
    faq: faq(
      "Mohali mein sound system aur LED wall kiraye par milega?",
      "Haan. Mohali ke sabhi phases aur sectors, Aerocity aur IT City mein delivery aur setup karte hain."
    ),
  },
  chandigarh: {
    keywords: ["event rental Chandigarh", "DJ in Chandigarh", "LED wall on rent Chandigarh", "sound system on rent Chandigarh", "projector on rent Chandigarh", "Chandigarh mein DJ", "चंडीगढ़ डीजे"],
    faq: faq(
      "Chandigarh mein event ke liye saman kiraye par kaise milega?",
      "Call ya WhatsApp par date, venue aur kya chahiye batayiye. Quote usi din milta hai, aur delivery, setup aur pickup hamari team karti hai."
    ),
  },
  panchkula: {
    keywords: ["event rental Panchkula", "DJ in Panchkula", "LED wall on rent Panchkula", "sound for jagran Panchkula", "Panchkula mein DJ", "पंचकूला डीजे"],
    faq: faq(
      "Panchkula mein jagran ke liye sound kiraye par milega?",
      "Haan. Poori raat ke jagran ke liye sound system, mics aur zaroorat ho to technician bhi saath rehta hai."
    ),
  },
  "dera-bassi": {
    keywords: ["event rental Dera Bassi", "DJ in Dera Bassi", "LED wall on rent Dera Bassi", "sound system Lalru", "Dera Bassi mein DJ", "डेराबस्सी डीजे"],
    faq: faq(
      "Dera Bassi mein DJ aur LED wall milta hai?",
      "Haan, Dera Bassi, Lalru aur aas-paas ke gaon mein. Agar koi delivery charge ho to woh quote mein pehle se likha hota hai."
    ),
  },
  kharar: {
    keywords: ["event rental Kharar", "DJ in Kharar", "LED wall on rent Kharar", "sound system Sunny Enclave", "college fest sound Kharar", "Kharar mein DJ", "खरड़ डीजे"],
    faq: faq(
      "Kharar mein college fest ke liye DJ aur sound milega?",
      "Haan, Kharar, Sunny Enclave, Landran Road aur Gharuan tak. Bada PA system, DJ, lights aur LED wall, crew ke saath."
    ),
  },
};

// Questions Google shows under "People also ask" for these searches, answered
// on the page itself.
const PEOPLE_ALSO_ASK = {
  "projector-on-rent": [
    faq(
      "Is it cheaper to rent or buy a projector?",
      "For a few events a year renting is far cheaper: you get a bright, serviced projector, screen, cables and setup for a day's rent, instead of buying a 5000-lumen projector that costs many times more and then needs maintenance."
    ),
    faq(
      "Which projector is best for a hall with the lights on?",
      "Brightness matters most. In a hall with the lights on use 5000 lumens or more; for daylight or open lawns an LED wall works better. Tell us the venue and we will suggest the right one. Call {phone}."
    ),
    faq(
      "Do you rent projectors for a birthday party or movie night at home?",
      "Yes. A projector with a screen and speakers makes a great movie or match night at home or on a terrace. We deliver, set it up and collect it the next day."
    ),
  ],
  "led-wall-on-rent": [
    faq(
      "What do P3, P4 and P5 mean for an LED wall?",
      "The number is the pixel pitch: the gap between the LEDs in millimetres. A smaller pitch looks sharper up close and suits indoor stages; a larger pitch suits big stages watched from further away. We suggest the right one for your venue."
    ),
    faq(
      "LED wall or projector: which is better for a wedding?",
      "An LED wall stays bright and sharp even with stage lights and in daylight, so it suits wedding stages and lawns. A projector costs less and works well indoors when the lights can be dimmed."
    ),
  ],
  "sound-system-on-rent": [
    faq(
      "How much sound do I need for 100, 300 or 500 guests?",
      "Roughly: a 500–1000 W system for up to about 150 guests indoors, around 2000 W with a subwoofer for 300 guests, and a bigger line-up for 500 or more or for open lawns. Tell us the venue and we will size it."
    ),
    faq(
      "Do you give sound system on rent for jagran and kirtan?",
      "Yes. Clear sound for jagrans, kirtans, satsangs and paths, with mics for the singers and a technician through the night if needed. Call {phone}."
    ),
  ],
  "dj-service": [
    faq(
      "Do you bring a DJ for a birthday party at home?",
      "Yes. For home and terrace parties we bring a compact DJ setup with speakers and lights that fits the space, and a DJ who plays your music."
    ),
    faq(
      "Can I book a DJ in Zirakpur or Mohali at short notice?",
      "Often, yes, depending on the date. Call or WhatsApp {phone} as early as you can and we will confirm right away."
    ),
  ],
  "led-tv-on-rent": [
    faq(
      "Can I rent a big TV for a cricket match screening?",
      "Yes. A 55 or 75-inch TV on a stand is popular for match screenings at home, in offices and in society halls. Add speakers for stadium-like sound."
    ),
  ],
};

const withSearchTerms = (page) => {
  const extra = SEARCH_TERMS[page.slug];
  const asked = PEOPLE_ALSO_ASK[page.slug] ?? [];
  return {
    ...page,
    keywords: extra?.keywords ?? page.keywords,
    faqs: [extra?.faq, ...page.faqs, ...asked].filter(Boolean),
  };
};

export const defaults = {
  seo: {
    title: "Areas We Serve: Event Equipment on Rent Across the Tricity",
    description:
      "DJ, sound, LED wall, projector, LED TV, lights, photography and decoration in Chandigarh, Mohali, Panchkula, Zirakpur, Kharar & Dera Bassi. Call {phone}.",
    keywords: ["event rental Chandigarh","event rental Mohali","event rental Panchkula","event rental Zirakpur","event rental Kharar","event rental Dera Bassi","Tricity event equipment"],
  },
  hub: {
    eyebrow: "Across the Tricity",
    title: "Event equipment on rent in **every corner of the Tricity**",
    intro:
      "LED walls, sound systems, projectors, TVs and lights, delivered and set up from our shop in Zirakpur to venues in Chandigarh, Mohali, Panchkula, Kharar and Dera Bassi.",
    servicesTitle: "What you can rent",
    servicesSubtitle: "Pick a service for details, prices and answers to common questions.",
    areasTitle: "Areas we serve",
    areasSubtitle: "Delivery, setup and pickup at your venue.",
  },
  labels: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    breadcrumbAreas: "Areas",
    callLabel: "Call now",
    whatsappLabel: "WhatsApp us",
    whatsappMessage: "Hi, I'd like a quote for {name}. Event date: , venue: ",
    quoteButton: button("Get a quote", "/contact"),
    highlightsTitle: "At a glance",
    priceTitle: "Price",
    localitiesTitle: "Where we deliver in {area}",
    areaServicesTitle: "What you can rent in {area}",
    serviceAreasTitle: "Areas we deliver to",
    relatedTitle: "Often booked together",
    otherAreasTitle: "We also serve",
    faqTitle: "Questions people ask",
    viewLabel: "View details",
    pricesLink: button("See equipment and prices", "/products"),
    ctaTitle: "Tell us about your event",
    ctaText: "Share the date, venue and guest count. We will suggest the right setup and send a clear quote the same day.",
    footerServicesTitle: "Popular rentals",
    footerAreasTitle: "Areas we serve",
  },
  services: SERVICES.map(withSearchTerms),
  areas: AREAS.map(withSearchTerms),
};

const pageFields = [
  text("seoTitle", "Google title", {
    help: "Shown as the blue link in Google results (about 60 characters). The business name is added after it.",
  }),
  textarea("seoDescription", "Google description", { help: "One or two sentences Google may show under the title." }),
  textList("keywords", "Search keywords", {
    itemLabel: "Keyword",
    help: "What people type in Google, in English, Hinglish or Hindi. Google mostly ranks on the text on the page, so also use these words in the heading, text and questions.",
  }),
  text("eyebrow", "Small label above the heading"),
  text("title", "Heading", { help: BOLD_HELP }),
  textarea("intro", "Introduction"),
];

const sectionsField = list("sections", "Text sections", [text("heading", "Heading"), textarea("body", "Text", { help: `${LINES_HELP} ${BOLD_HELP}`, rows: 6 })], {
  itemLabel: "Section",
  titleKey: "heading",
});
const faqsField = list("faqs", "Questions and answers", [text("question", "Question"), textarea("answer", "Answer")], {
  itemLabel: "Question",
  titleKey: "question",
});
const slugField = (base) =>
  text("slug", "Web address", {
    help: `Lowercase words joined by dashes. The page lives at ${base}/<this>. Changing it changes the link Google knows, so set it once.`,
  });

export const schema = {
  label: "Service & area pages",
  description:
    "Landing pages that help you show up on Google for searches like “LED wall on rent in Mohali”: one page per service (/services/…) and per area (/areas/…), plus the /areas page that lists them. Give every page its own text; copying the same text between cities hurts on Google.",
  path: "/areas",
  sections: [
    seoSection,
    {
      title: "Areas page (/areas)",
      key: "hub",
      fields: [
        text("eyebrow", "Small label above the heading"),
        text("title", "Heading", { help: BOLD_HELP }),
        textarea("intro", "Introduction"),
        text("servicesTitle", "Services heading"),
        text("servicesSubtitle", "Services subheading"),
        text("areasTitle", "Areas heading"),
        text("areasSubtitle", "Areas subheading"),
      ],
    },
    {
      title: "Service pages",
      description: "Each one is a page at /services/<web address>, also listed in the footer.",
      fields: [
        list(
          "services",
          "Service pages",
          [
            slugField("/services"),
            text("name", "Short name", { help: "Used in links and the footer, e.g. LED wall." }),
            ...pageFields,
            text("priceNote", "Price line"),
            textList("highlights", "Key points"),
            sectionsField,
            faqsField,
          ],
          { itemLabel: "Service page", titleKey: "name" }
        ),
      ],
    },
    {
      title: "Area pages",
      description: "Each one is a page at /areas/<web address>, also listed in the footer.",
      fields: [
        list(
          "areas",
          "Area pages",
          [
            slugField("/areas"),
            text("name", "Area name", { help: "e.g. Mohali" }),
            ...pageFields,
            textList("localities", "Localities you deliver to"),
            text("deliveryNote", "Delivery line"),
            sectionsField,
            faqsField,
          ],
          { itemLabel: "Area page", titleKey: "name" }
        ),
      ],
    },
    {
      title: "Shared labels",
      key: "labels",
      description: "Text used on every service and area page. {area} becomes the area's name and {name} the page's name.",
      collapsed: true,
      fields: [
        text("breadcrumbHome", "Breadcrumb: home"),
        text("breadcrumbServices", "Breadcrumb: services"),
        text("breadcrumbAreas", "Breadcrumb: areas"),
        text("callLabel", "Call button"),
        text("whatsappLabel", "WhatsApp button"),
        textarea("whatsappMessage", "Pre-filled WhatsApp message"),
        link("quoteButton", "Quote button"),
        text("highlightsTitle", "Key points heading"),
        text("priceTitle", "Price heading"),
        text("localitiesTitle", "Localities heading (area pages)"),
        text("areaServicesTitle", "Services heading (area pages)"),
        text("serviceAreasTitle", "Areas heading (service pages)"),
        text("relatedTitle", "Other services heading (service pages)"),
        text("otherAreasTitle", "Other areas heading (area pages)"),
        text("faqTitle", "Questions heading"),
        text("viewLabel", "Card link text"),
        link("pricesLink", "Prices link"),
        text("ctaTitle", "Closing heading"),
        textarea("ctaText", "Closing text"),
        text("footerServicesTitle", "Footer: services heading"),
        text("footerAreasTitle", "Footer: areas heading"),
      ],
    },
  ],
};

