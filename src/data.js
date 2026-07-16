/* ============================================================
   zenX BlisS — SAARA CONTENT YAHAN HAI (THE ONLY FILE YOU EDIT)
   ------------------------------------------------------------
   Bina coding ke kuch bhi badalne ke liye sirf is file ko kholo.
   Number, naam, ke beech ka text (" ke andar) badlo. , (comma)
   aur { } { } ko mat hatao.

   • CONTACT / WHATSAPP / ADDRESS  -> niche CONTACT
   • PAYMENT (UPI ID / QR / link)  -> niche PAYMENT   <-- IMPORTANT
   • SERVICES / PRICES             -> niche SERVICES
   • MEMBERSHIP plans              -> niche MEMBERSHIPS
   • GIFT VOUCHERS                 -> niche VOUCHERS
   • PRODUCTS (buy)                -> niche PRODUCTS
   • PHOTOS                        -> niche GALLERY / HERO_IMAGES
   • FACEBOOK / INSTAGRAM links    -> niche SOCIAL
   ============================================================ */

/* ---------------- CONTACT ---------------- */
export const CONTACT = {
  name: "zenX BlisS Spa & Wellness Center",
  address:
    "3rd Floor, 152/1/2A C.J. Bhawan No. 399, Jakhan, Rajpur Road, Dehradun (UK) – 248001",
  phones: ["+91 74519-96360", "+91 63980-63600"],
  hours: "10:00 AM – 9:00 PM (Daily)",
  // WhatsApp number: country code + number, NO + and NO spaces.
  whatsapp: "917451996360",
  mapsQuery: "Rajpur Road Jakhan Dehradun",
};

/* ---------------- SOCIAL ----------------
   Apne Facebook & Instagram page ka pura link daalo. */
export const SOCIAL = {
  facebook: "https://www.google.com",
  instagram: "https://instagram.com/YOUR_PAGE",
};

/* ============================================================
   PAYMENT  — yahin se online payment chalega
   ------------------------------------------------------------
   3 tareeke hain. Aap koi bhi (ya saare) use kar sakte ho:

   1) UPI ID (sabse aasan, free): apni UPI ID niche "upiId" mein
      daalo (jaise "zenxbliss@okaxis"). Customer "Pay" dabayega to
      amount + aapka naam already bhara GPay/PhonePe khulega. Desktop
      pe QR khud ban jaayega. Koi account/KYC nahi chahiye.

   2) Apna QR photo: agar aapke paas PhonePe/Paytm ka QR image hai,
      use src/assets folder mein daal do (jaise myqr.png) aur niche
      qrImageName: "myqr.png" likh do. "Scan to Pay" pe wahi dikhega.

   3) Payment gateway link (Razorpay/Paytm/Instamojo): kisi bhi item
      mein neeche "payLink" daal do (poora https:// link). Tab us item
      ka button seedha us link pe le jaayega (auto receipt waala raasta).

   Agar teeno khaali hain to button WhatsApp enquiry khol dega.
   ============================================================ */
export const PAYMENT = {
  // ---- Tareeka 1: apni UPI ID yahan daalo (recommended) ----
  upiId: "zenxbliss@okaxis", // <-- ISKO APNI ASLI UPI ID SE BADLO
  payeeName: "zenX BlisS Spa",

  // ---- Tareeka 2: apna QR image (optional) ----
  // src/assets mein image daal ke yahan uska naam likho, jaise "myqr.png".
  // Khaali "" rehne do agar UPI ID use kar rahe ho.
  qrImageName: "",

  // Payment ke baad customer ko yeh message dikhega:
  afterPayNote:
    "Payment hone ke baad screenshot WhatsApp pe bhej dein — hum aapki booking confirm kar denge.",
};

/* ---------------- HERO (top banner) ----------------
   Hero photo time ke hisaab se khud badalti hai. Apni photo ke link daal sakte ho. */
export const HERO = {
  tagline: "Relax • Rejuvenate • Renew",
  lead: "A sanctuary of calm in Dehradun — premium massage, facial & wellness therapies crafted to restore body, mind and soul.",
  images: {
    morning:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=1600&q=80",
    afternoon:
      "https://images.unsplash.com/photo-1531112865936-9c80e16e2e98?w=1600&q=80",
    evening:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1600&q=80",
  },
};

/* ---------------- PROMISE / ABOUT ---------------- */
export const PROMISE = {
  subtitle:
    "At zenX BlisS, every therapy is thoughtfully designed to relax, heal and rejuvenate you from within — using time-honoured techniques and premium natural products.",
  cards: [
    {
      icon: "🧖",
      title: "Certified Therapists",
      text: "Trained, professional & caring hands.",
    },
    {
      icon: "🌿",
      title: "Premium Oils",
      text: "Only natural, high-quality products.",
    },
    {
      icon: "✨",
      title: "Hygienic Space",
      text: "Clean, peaceful & soothing environment.",
    },
    {
      icon: "💆",
      title: "Personalized Care",
      text: "Wellness tailored to your needs.",
    },
  ],
};

/* ============================================================
   SERVICES  — price badalne ke liye "price" ka number badlo.
   Naya service add karne ke liye ek { ... } block copy-paste karo.
   "price" sirf number rakho (jaise 2500) taaki Pay button kaam kare.
   ============================================================ */
export const SERVICE_TABS = [
  {
    id: "oil",
    label: "Oil Massage",
    items: [
      {
        name: "Body Massage",
        dur: "With Oil • 90 Minutes",
        price: 2500,
        desc: "Full body relaxation that eases muscle tension, reduces stress and improves circulation.",
        points: [
          "Aroma Massage — calming essential oils",
          "Deep Tissue — relieves chronic pain",
          "Balinese (Dry + Oil) — stretch & acupressure",
        ],
      },
      {
        name: "Body Massage",
        dur: "With Oil • 60 Minutes",
        price: 2000,
        desc: "Refreshes the senses and improves blood flow.",
        points: [
          "Aroma Massage — relaxes the body",
          "Deep Tissue — releases muscle knots",
        ],
      },
      {
        name: "Back Massage",
        dur: "With Oil • 45 Minutes",
        price: 1500,
        desc: "Relieves tightness in back, neck & shoulders. Improves posture and reduces fatigue.",
      },
    ],
  },
  {
    id: "dry",
    label: "Dry Massage",
    items: [
      {
        name: "Dry Massage",
        dur: "Without Oil • 90 Minutes",
        price: 2500,
        desc: "Intense full-body therapy using strong pressure techniques to relieve deep muscle tension and energize the body.",
      },
      {
        name: "Dry Massage",
        dur: "Without Oil • 60 Minutes",
        price: 2000,
        desc: "Focused full-body dry massage to reduce stress, improve circulation and restore energy levels.",
      },
      {
        name: "Dry Massage — Back",
        dur: "Without Oil • 45 Minutes",
        price: 1500,
        desc: "Targets back, neck and shoulders to relieve tightness, stiffness and fatigue.",
      },
    ],
  },
  {
    id: "head",
    label: "Head & Foot",
    items: [
      {
        name: "Head, Neck & Shoulder",
        dur: "Dry • 30 Minutes",
        price: 1000,
        desc: "Relieves stress, tension and stiffness. Improves posture and promotes deep relaxation.",
      },
      {
        name: "Head Oil Massage",
        dur: "30 Minutes",
        price: 1000,
        desc: "Nourishing oil massage for scalp, head & neck — improves hair health and induces deep relaxation.",
      },
      {
        name: "Foot Massage with Oil",
        dur: "60 Minutes",
        price: 1300,
        desc: "Deep-relaxing foot & lower-leg massage to relieve fatigue, improve sleep and restore energy.",
      },
      {
        name: "Foot Massage with Oil",
        dur: "30 Minutes",
        price: 1000,
        desc: "Soothing foot massage to ease tension and refresh tired feet.",
      },
      {
        name: "Foot Massage — Dry",
        dur: "30 Minutes",
        price: 1000,
        desc: "Reflexology-based dry massage that stimulates pressure points for overall well-being.",
      },
    ],
  },
  {
    id: "scrub",
    label: "Scrub & Mask",
    items: [
      {
        name: "Body Scrub — Dry Skin",
        dur: "40 Minutes",
        price: 1000,
        desc: "Deeply exfoliates and hydrates dry, rough skin. Leaves skin soft and supple.",
      },
      {
        name: "Body Scrub — Oily Skin",
        dur: "40 Minutes",
        price: 1000,
        desc: "Purifies pores, controls excess oil and refreshes the skin. Clean, balanced and revitalized.",
      },
      {
        name: "Body Scrub — All Skin Types",
        dur: "40 Minutes",
        price: 1000,
        desc: "Gentle yet effective scrub that improves texture and promotes a natural glow.",
      },
      {
        name: "All Skin Types Mask",
        dur: "30 Minutes",
        price: 1000,
        desc: "Nourishing mask that hydrates, detoxifies and rejuvenates — leaving skin fresh and glowing.",
      },
    ],
  },
  {
    id: "facial",
    label: "Facials",
    items: [
      {
        name: "Basic Facial",
        dur: "60 Minutes",
        price: 1200,
        desc: "Deep cleansing, exfoliation, massage and mask to refresh tired skin and restore natural glow.",
      },
      {
        name: "De-Tan Facial",
        dur: "60 Minutes",
        price: 1500,
        desc: "Removes tan, brightens skin tone and revives dull skin caused by sun exposure.",
      },
      {
        name: "Gold Facial",
        dur: "60 Minutes",
        price: 2500,
        desc: "Luxurious treatment for a deeply nourished, radiant glow. Perfect for special occasions.",
      },
    ],
  },
  {
    id: "addon",
    label: "Add-Ons & Package",
    items: [
      {
        name: "Steam",
        dur: "15 Minutes",
        price: 500,
        desc: "Opens pores, detoxifies the body, improves circulation and relieves stress.",
      },
      {
        name: "Sauna",
        dur: "15 Minutes",
        price: 500,
        desc: "Deep heat therapy that relaxes muscles, relieves pain and improves flexibility.",
      },
      {
        name: "Combination Package",
        dur: "Body Massage + Scrub + Mask • 150 Minutes",
        price: 3500,
        featured: true,
        desc: "The Ultimate Indulgence. Our most-loved full experience for total relaxation, glowing skin and deep renewal.",
      },
    ],
  },
];

export const SERVICES_NOTE =
  "Add Steam or Sauna (₹500 each, 15 min) to any therapy.";

/* ============================================================
   MEMBERSHIPS
   ============================================================ */
export const MEMBERSHIPS = [
  {
    name: "Bliss Silver",
    price: 10000,
    validity: "Valid 3 Months",
    save: "Wallet value ₹15,000 · Save 50%",
    perks: [
      "₹15,000 spa wallet (use on any service)",
      "1 complimentary Steam session",
      "Birthday month special offer",
    ],
  },
  {
    name: "Bliss Gold",
    price: 20000,
    validity: "Valid 6 Months",
    save: "Wallet value ₹32,000 · Save 60%",
    featured: true,
    tag: "Most Popular",
    perks: [
      "₹32,000 spa wallet (use on any service)",
      "Free Steam every visit",
      "1 free Basic Facial",
      "Priority weekend booking",
    ],
  },
  {
    name: "Bliss Platinum",
    price: 30000,
    validity: "Valid 12 Months",
    save: "Wallet value ₹48,000 · Save 60%",
    perks: [
      "₹48,000 spa wallet (use on any service)",
      "Free Steam & Sauna every visit",
      "1 free Combination Package",
      "Priority booking + dedicated therapist",
    ],
  },
];

/* ============================================================
   GIFT VOUCHERS  (amount: 0 = customer apni marzi ka amount)
   ============================================================ */
export const VOUCHERS = [
  {
    amount: 1500,
    bonus: "Perfect for a single therapy",
    validity: "Valid 6 Months",
  },
  { amount: 2500, bonus: "+ ₹250 bonus value", validity: "Valid 6 Months" },
  { amount: 5000, bonus: "+ ₹750 bonus value", validity: "Valid 9 Months" },
  { amount: 0, bonus: "Any amount you choose", validity: "Valid 6 Months" },
];

/* ============================================================
   PRODUCTS  (buy karne ke liye)
   Naya product add karne ke liye ek { ... } block copy-paste karo.
   "image" mein apni product photo ka link daal sakte ho.
   ============================================================ */
export const PRODUCTS = [
  {
    name: "Aroma Essential Oil",
    desc: "Pure lavender & eucalyptus blend for home relaxation and massage.",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80",
  },
  {
    name: "Herbal Body Scrub",
    desc: "Natural exfoliating scrub for soft, glowing skin. 200g jar.",
    price: 550,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80",
  },
  {
    name: "Soy Wax Candle",
    desc: "Hand-poured aromatherapy candle for a calm, spa-like ambience.",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600&q=80",
  },
  {
    name: "Gold Facial Kit",
    desc: "Salon-grade gold facial kit for a radiant glow at home.",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600&q=80",
  },
];

/* ============================================================
   GALLERY photos
   ============================================================ */
export const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80",
    alt: "Spa treatment room",
  },
  {
    src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    alt: "Massage therapy",
  },
  {
    src: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80",
    alt: "Spa oils and candles",
  },
  {
    src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80",
    alt: "Relaxing spa stones",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Facial treatment",
  },
  {
    src: "https://images.unsplash.com/photo-1583416750470-965b2707b355?w=600&q=80",
    alt: "Spa flowers and towels",
  },
];
