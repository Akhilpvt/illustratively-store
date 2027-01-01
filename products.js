// ===== Illustratively shop settings =====
// Edit this file to change the WhatsApp number, prices or add new products.
// The rest of the site updates by itself.

window.SHOP = {
  whatsapp: "918125438307",          // country code + number, no + or spaces
  whatsappShown: "+91 81254 38307",
  instagram: "illustrative.ly"
};

// To add a product: copy one block { ... }, change the details, save.
// status: "live" (can be ordered) or "soon" (shows as coming soon)
window.PRODUCTS = [
  {
    id: "dil-pickle",
    name: "Dil Pickle",
    tag: "Affirmation jar",
    price: 549,
    status: "live",
    image: "label-front.webp",
    gallery: ["label-front.webp", "lid.webp", "chit-open.webp", "card.webp"],
    short: "A jar of 60 tiny feelings in 6 flavours. Pick your mood, grab a chit, read it, feel it.",
    details: [
      "60 fold-over affirmation chits",
      "6 flavours, one for every mood",
      "550 ml glass jar with lid",
      "Comes in a potli bag with a thank-you card"
    ]
  }
];

// The 6 flavours shown on the Dil Pickle section
window.FLAVOURS = [
  { name: "Meetha",     mood: "happy, loved, proud",       color: "#f0559b", img: "chit-0.webp" },
  { name: "Teekha",     mood: "angry, fed up",             color: "#e4201b", img: "chit-1.webp" },
  { name: "Khatta",     mood: "heartbroken, jealous",      color: "#6f2c91", img: "chit-2.webp" },
  { name: "Kadwa",      mood: "sad, tired, low",           color: "#0b7a4e", img: "chit-3.webp" },
  { name: "Namak",      mood: "scared, nervous",           color: "#1f4fd1", img: "chit-4.webp" },
  { name: "Kaccha Aam", mood: "bored or need a surprise",  color: "#a7c62b", img: "chit-5.webp" }
];
