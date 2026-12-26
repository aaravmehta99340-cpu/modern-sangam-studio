/**
 * Modern Sangam Studio — Shared Verified Data Across All Pages
 * Non-gallery pages use 100% new high-res DSLR photos & videos from the client media folder.
 * Gallery page retains earlier public listing photos alongside the new portfolio.
 */

window.STUDIO_INFO = {
  name: "Modern Sangam Studio",
  brandLine: "Prem Raj · Patna",
  hindiName: "मॉडर्न संगम स्टूडियो",
  category: "Wedding Photography, Videography & Photo Editing",
  city: "Patna, Bihar",
  address:
    "Ram Lakhan Singh Path, Ashiana–Digha Rd (near Exotica Hotel / Nepali Nagar area), Jagat Vihar Colony, Rukanpura, Patna, Bihar 800025",
  landmark: "Near Exotica Hotel & Bhadhai Banquet Hall, Nepali Nagar",
  plusCode: "J3HP+J2 Patna, Bihar",
  lat: 25.6291173,
  lng: 85.0850724,
  phone: "+91 62021 03835",
  phoneDisplay: "062021 03835",
  phoneSecondary: "+91 74880 21159",
  phoneRaw: "916202103835",
  email: "modernsangamstudio@gmail.com",
  rating: "5.0",
  gmapsReviews: "156",
  reviewsRange: "156–174",
  fiveStarCount: 151,
  fourStarCount: 5,
  ytSubscribers: "242",
  ytVideos: "39",
  ytViews: "11,036+",
  ytJoined: "Feb 2021",
  logoFull: "assets/images/studio-logo-clean.png",
  logoMark: "assets/images/studio-logo-clean.png",
  youtubeHandle: "@modernsangamstudio5173",
  youtubeUrl: "https://www.youtube.com/@modernsangamstudio5173",
  googleMapsUrl:
    "https://www.google.com/maps/place/Modern+Sangam+Studio/@25.6291173,85.0850724,17z/data=!3m1!4b1!4m6!3m5!1s0x39ed5781190546b5:0x8ede50c5f18bd2e4!8m2!3d25.6291173!4d85.0850724!16s%2Fg%2F11kbr7zdnf?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  googleMapsEmbed:
    "https://maps.google.com/maps?q=25.6291173,85.0850724+(Modern+Sangam+Studio)&z=16&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=25.6291173,85.0850724",
  justdialUrl:
    "https://www.justdial.com/Patna/Modern-Sangam-Studio-Near-By-Bhadhai-Banquet-Hall-Nepali-Nagar/0612PX612-X612-220206081535-Q9L6_BZDET"
};

window.HOURS_TABLE = [
  { dayIndex: 1, day: "Monday", open: 10, close: 20, label: "10:00 AM – 8:00 PM" },
  { dayIndex: 2, day: "Tuesday", open: 10, close: 21, label: "10:00 AM – 9:00 PM" },
  { dayIndex: 3, day: "Wednesday", open: 10, close: 21, label: "10:00 AM – 9:00 PM" },
  { dayIndex: 4, day: "Thursday", open: 10, close: 21, label: "10:00 AM – 9:00 PM" },
  { dayIndex: 5, day: "Friday", open: 10, close: 21, label: "10:00 AM – 9:00 PM" },
  { dayIndex: 6, day: "Saturday", open: 10, close: 21, label: "10:00 AM – 9:00 PM" },
  { dayIndex: 0, day: "Sunday", open: null, close: null, label: "Closed (Verify event slots)" }
];

window.NAV_ITEMS = [
  { href: "index.html", label: "Home", id: "home" },
  { href: "catalog.html", label: "Services", id: "catalog" },
  { href: "gallery.html", label: "Gallery", id: "gallery" },
  { href: "films.html", label: "Films", id: "films" },
  { href: "about.html", label: "About", id: "about" },
  { href: "reviews.html", label: "Reviews", id: "reviews" },
  { href: "maps.html", label: "Maps", id: "maps" }
];

window.CATALOG_CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "weddings", label: "Weddings" },
  { id: "events", label: "Events & Functions" },
  { id: "portraits", label: "Portraits & Maternity" },
  { id: "video", label: "Video & Editing" }
];

window.CATALOG_ITEMS = [
  {
    id: "wedding-photography",
    index: "01",
    category: "weddings",
    categoryLabel: "Weddings",
    title: "Wedding Photography",
    subtitle: "Candid & traditional coverage for Patna weddings",
    minPrice: 25000,
    maxPrice: 30000,
    priceLabel: "₹25,000 – ₹30,000",
    priceNote: "Indicative range reported on Justdial",
    image: "assets/images/client/wedding-stage-royal.jpg",
    imagePos: "center 18%",
    description:
      "Full wedding photography spanning key rituals, family portraits, and candid moments. Final package cost depends on event duration, crew size, albums, and drone or cinematic add-ons.",
    highlights: [
      "Traditional & candid wedding ceremony photography",
      "Family group portraits and ritual documentation",
      "Bridal & groom detail frames before and during events",
      "Optional cinematic teaser, drone & custom album add-ons",
      "Confirm exact dates, deliverables & quote directly with the studio"
    ]
  },
  {
    id: "engagement-party-function",
    index: "02",
    category: "events",
    categoryLabel: "Events & Functions",
    title: "Engagement / Party / Function",
    subtitle: "Ring ceremonies, receptions & family gatherings",
    minPrice: 12000,
    maxPrice: 20000,
    priceLabel: "₹12,000 – ₹20,000",
    priceNote: "Indicative range reported on Justdial",
    image: "assets/images/client/couple-engagement-red.jpg",
    imagePos: "center 20%",
    description:
      "Dedicated photography and optional video coverage for ring ceremonies, engagement parties, receptions, and family functions across Patna.",
    highlights: [
      "Stage, ring exchange & mehendi detail captures",
      "Candid guest interactions & family group portraits",
      "Indoor banquet & evening lighting setup",
      "Optional highlight video & teaser cut",
      "Exact rate depends on hours and venue schedule"
    ]
  },
  {
    id: "birthday-anniversary",
    index: "03",
    category: "events",
    categoryLabel: "Events & Functions",
    title: "Birthday & Anniversary",
    subtitle: "First birthdays, milestones & family celebrations",
    minPrice: 10000,
    maxPrice: 15000,
    priceLabel: "₹10,000 – ₹15,000",
    priceNote: "Indicative range reported on Justdial",
    image: "assets/images/client/birthday-one-tent.jpg",
    imagePos: "center 22%",
    description:
      "Warm, reliable coverage for children’s first birthdays, themed outdoor setups, family anniversaries, and golden jubilee celebrations.",
    highlights: [
      "Themed decor, cake cutting & candid family moments",
      "Outdoor kids & milestone portrait setups",
      "Full group portraits with guests and elders",
      "Optional event videography & highlight reel",
      "Custom pricing available for multi-session events"
    ]
  },
  {
    id: "festival-coverage",
    index: "04",
    category: "events",
    categoryLabel: "Events & Functions",
    title: "Festivals, Haldi & Rituals",
    subtitle: "Haldi, puja, traditional ceremonies & gatherings",
    minPrice: 7000,
    maxPrice: 12000,
    priceLabel: "₹7,000 – ₹12,000",
    priceNote: "Indicative range reported on Justdial",
    image: "assets/images/client/haldi-yellow-portrait.jpg",
    imagePos: "center 18%",
    description:
      "Respectful, vibrant photography and video documentation for Haldi ceremonies, festive pujas, home rituals, and cultural functions in Patna.",
    highlights: [
      "Haldi, marigold showers & ritual sequence coverage",
      "Family and guest portraits in festive attire",
      "Flexible half-day or evening event scheduling",
      "Edited digital photo set ready for prints",
      "Confirm festival-date availability in advance"
    ]
  },
  {
    id: "pre-wedding-shoots",
    index: "05",
    category: "weddings",
    categoryLabel: "Weddings",
    title: "Pre-Wedding Shoots",
    subtitle: "Ganga waterfront, heritage arches & sunset cinema",
    minPrice: null,
    maxPrice: null,
    priceLabel: "Ask for Quote",
    priceNote: "Custom quote based on locations & outfits",
    image: "assets/images/client/prewedding-bridge-saree.jpg",
    imagePos: "center 28%",
    description:
      "Scenic couple photography and cinematic pre-wedding films around Patna’s Ganga riverfront, Digha–Sonepur bridge, heritage arches, hills, and cafes.",
    highlights: [
      "Waterfront, bridge, hilltop & café location shoots",
      "Custom pre-wedding highlight film & reels option",
      "Flexible half-day or full-day scheduling",
      "Color-graded photos & social-ready teaser video",
      "Contact the studio for tailored package pricing"
    ]
  },
  {
    id: "bridal-portrait-studio",
    index: "06",
    category: "portraits",
    categoryLabel: "Portraits & Maternity",
    title: "Bridal & Portrait Photography",
    subtitle: "Studio editorial, candlelight & bridal portraiture",
    minPrice: null,
    maxPrice: null,
    priceLabel: "Ask for Quote",
    priceNote: "Custom quote based on session scope",
    image: "assets/images/client/bridal-maroon-smile.jpg",
    imagePos: "center 14%",
    description:
      "Thoughtful bridal, groom, and fashion-inspired studio portraiture capturing jewellery, drapes, candlelight warmth, and natural expressions.",
    highlights: [
      "Bridal, couple & solo editorial portrait sessions",
      "Jewelry, veil & getting-ready close-up framing",
      "Dramatic studio lighting & candlelight setups",
      "Retouched digital frames ready for framing",
      "Call or message for current portrait rates"
    ]
  },
  {
    id: "maternity-newborn-kids",
    index: "07",
    category: "portraits",
    categoryLabel: "Portraits & Maternity",
    title: "Maternity, Newborn & Kids",
    subtitle: "Outdoor & studio family milestone portraits",
    minPrice: null,
    maxPrice: null,
    priceLabel: "Ask for Quote",
    priceNote: "Custom quote based on studio or outdoor shoot",
    image: "assets/images/client/maternity-sonogram.jpg",
    imagePos: "center 18%",
    description:
      "Calm, comfortable studio and garden sessions celebrating expecting parents, newborns, and young children with curated props and gentle pacing.",
    highlights: [
      "Outdoor & studio maternity couple sessions",
      "Sonogram, baby-shoe & milestone announcement shots",
      "Kids themed outdoor shoots & portraits",
      "Retouched high-resolution digital photographs",
      "Reach out to schedule a relaxed slot"
    ]
  },
  {
    id: "videography-photo-editing",
    index: "08",
    category: "video",
    categoryLabel: "Video & Editing",
    title: "Videography, Reels & Album Editing",
    subtitle: "Pre-wedding films, reels, retouching & album layouts",
    minPrice: null,
    maxPrice: null,
    priceLabel: "Ask for Quote",
    priceNote: "Custom quote per event or edit project",
    image: "assets/images/client/album-love-edit.jpg",
    imagePos: "center 22%",
    description:
      "Full event videography, cinematic pre-wedding films, vertical Instagram reels, double-exposure album design, and high-end photo retouching.",
    highlights: [
      "Indoor & outdoor event videography + vertical reels",
      "Pre-wedding films & wedding teaser cuts",
      "Artistic album spread layouts & photo retouching",
      "Digital sharing formats & archival copies",
      "Email or WhatsApp your project details for a quote"
    ]
  }
];

window.GALLERY_CATEGORIES = [
  { id: "all", label: "All Photos" },
  { id: "weddings", label: "Weddings" },
  { id: "prewedding", label: "Pre-Wedding" },
  { id: "portraits", label: "Portraits" },
  { id: "haldi", label: "Haldi & Rituals" },
  { id: "maternity", label: "Maternity & Kids" },
  { id: "archive", label: "Earlier Archive" }
];

/* Home page preview — strictly NEW client DSLR media */
window.HOME_GALLERY_PREVIEW = [
  {
    src: "assets/images/client/bridal-diya-candle.jpg",
    caption: "Candlelight Bridal Study",
    category: "portraits",
    source: "Studio Shoot",
    pos: "center 20%"
  },
  {
    src: "assets/images/client/prewedding-boat-patna.jpg",
    caption: "Ganga Boat Pre-Wedding",
    category: "prewedding",
    source: "Patna Shoot",
    pos: "center 24%"
  },
  {
    src: "assets/images/client/haldi-petal-shower.jpg",
    caption: "Haldi Petal Celebration",
    category: "haldi",
    source: "Studio Shoot",
    pos: "center 18%"
  }
];

/* Full Gallery — includes ALL new curated DSLR photos + earlier listing archive kept exclusively in Gallery */
window.REAL_GALLERY = [
  // New Client DSLR Showcase
  { src: "assets/images/client/wedding-chandelier-couple.jpg", caption: "Royal Chandelier Wedding", category: "weddings", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/prewedding-bridge-saree.jpg", caption: "Digha Bridge Pre-Wedding", category: "prewedding", source: "Patna DSLR", pos: "center 30%" },
  { src: "assets/images/client/bridal-diya-candle.jpg", caption: "Candlelight Bridal Study", category: "portraits", source: "Studio DSLR", pos: "center 20%" },
  { src: "assets/images/client/bridal-maroon-smile.jpg", caption: "Bridal Maroon Portrait", category: "portraits", source: "Studio DSLR", pos: "center 14%" },
  { src: "assets/images/client/bridal-veil-portrait.jpg", caption: "Crimson Veil Portrait", category: "portraits", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/bride-mandap-smile.jpg", caption: "Mandap Entry Smile", category: "weddings", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/wedding-stage-royal.jpg", caption: "Wedding Stage Couple", category: "weddings", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/wedding-stage-vertical.jpg", caption: "Grand Stage Portrait", category: "weddings", source: "Studio DSLR", pos: "center 14%" },
  { src: "assets/images/client/wedding-floral-arch.jpg", caption: "Floral Arch Reception", category: "weddings", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/bridal-gold-halo.jpg", caption: "Golden Halo Bride", category: "portraits", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/bride-mother-moment.jpg", caption: "Mother & Bride Moment", category: "weddings", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/prewedding-boat-patna.jpg", caption: "Ganga Boat Pre-Wedding", category: "prewedding", source: "Patna DSLR", pos: "center 24%" },
  { src: "assets/images/client/prewedding-bridge-walk.jpg", caption: "Riverfront Walk", category: "prewedding", source: "Patna DSLR", pos: "center 36%" },
  { src: "assets/images/client/prewedding-twilight-hill.jpg", caption: "Twilight Hilltop Couple", category: "prewedding", source: "Studio DSLR", pos: "center 30%" },
  { src: "assets/images/client/prewedding-river-white.jpg", caption: "Riverside Golden Hour", category: "prewedding", source: "Studio DSLR", pos: "center 22%" },
  { src: "assets/images/client/prewedding-arches.jpg", caption: "Heritage Arches Shoot", category: "prewedding", source: "Studio DSLR", pos: "center 26%" },
  { src: "assets/images/client/prewedding-gazebo.jpg", caption: "Garden Gazebo Portrait", category: "prewedding", source: "Studio DSLR", pos: "center 28%" },
  { src: "assets/images/client/prewedding-sunset-silhouette.jpg", caption: "Sunset Silhouette", category: "prewedding", source: "Studio DSLR", pos: "center 28%" },
  { src: "assets/images/client/prewedding-water-sunset.jpg", caption: "Mirror Water Sunset", category: "prewedding", source: "Studio DSLR", pos: "center 30%" },
  { src: "assets/images/client/prewedding-cafe-date.jpg", caption: "Café Date Editorial", category: "prewedding", source: "Studio DSLR", pos: "center 22%" },
  { src: "assets/images/client/haldi-yellow-portrait.jpg", caption: "Haldi Marigold Portrait", category: "haldi", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/haldi-petal-shower.jpg", caption: "Haldi Petal Shower", category: "haldi", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/couple-engagement-red.jpg", caption: "Couple Warm Portrait", category: "portraits", source: "Studio DSLR", pos: "center 18%" },
  { src: "assets/images/client/couple-brick-portrait.jpg", caption: "Studio Couple Frame", category: "portraits", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/editorial-couple-studio.jpg", caption: "Editorial Couple Shoot", category: "portraits", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/editorial-couple-mono.jpg", caption: "Monochrome Studio Duo", category: "portraits", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/maternity-sonogram.jpg", caption: "Maternity Sonogram Shoot", category: "maternity", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/maternity-coming-soon.jpg", caption: "Coming Soon Maternity", category: "maternity", source: "Studio DSLR", pos: "center 28%" },
  { src: "assets/images/client/maternity-studio-red.jpg", caption: "Studio Maternity Couple", category: "maternity", source: "Studio DSLR", pos: "center 16%" },
  { src: "assets/images/client/birthday-one-tent.jpg", caption: "First Birthday Tent Setup", category: "maternity", source: "Studio DSLR", pos: "center 22%" },
  { src: "assets/images/client/birthday-kids-jeep.jpg", caption: "Kids Outdoor Portrait", category: "maternity", source: "Studio DSLR", pos: "center 20%" },
  { src: "assets/images/client/album-love-edit.jpg", caption: "Double-Exposure Album Edit", category: "prewedding", source: "Album Edit", pos: "center 20%" },

  // Earlier Public Listing Photos (retained exclusively in Gallery as requested)
  { src: "assets/images/gmaps-gallery-2.jpg", caption: "Waterfront Pre-Wedding", category: "archive", source: "Google Maps", pos: "center 40%" },
  { src: "assets/images/jd-couple-outdoor.jpg", caption: "Outdoor Wedding Candid", category: "archive", source: "Justdial", pos: "center 4%" },
  { src: "assets/images/gmaps-hero.jpg", caption: "Candlelit Couple Portrait", category: "archive", source: "Google Maps", pos: "center 20%" },
  { src: "assets/images/jd-maternity.jpg", caption: "Bridal Evening Portrait", category: "archive", source: "Justdial", pos: "center 18%" },
  { src: "assets/images/jd-mehendi-ring.jpg", caption: "Engagement Ring & Mehendi", category: "archive", source: "Justdial", pos: "center 58%" },
  { src: "assets/images/jd-portrait-blue.jpg", caption: "Traditional Portrait Study", category: "archive", source: "Justdial", pos: "center 15%" },
  { src: "assets/images/jd-studio-listing.jpg", caption: "Maternity Couple Portrait", category: "archive", source: "Justdial", pos: "center 16%" },
  { src: "assets/images/jd-couple-studio.jpg", caption: "Couple Celebration Portrait", category: "archive", source: "Justdial", pos: "center 20%" },
  { src: "assets/images/yt-alankrita-vikash.jpg", caption: "Alankrita weds Vikash Still", category: "archive", source: "YouTube", pos: "center 20%" },
  { src: "assets/images/yt-kajal-nikhil.jpg", caption: "Kajal & Nikhil Ceremony", category: "archive", source: "YouTube", pos: "center 18%" },
  { src: "assets/images/yt-50th-anniversary.jpg", caption: "50th Anniversary Jubilee", category: "archive", source: "YouTube", pos: "center 18%" }
];

/* Featured Films — Live YouTube embeds from @modernsangamstudio5173 (keeps deploy under GitHub limits) */
window.FEATURED_FILMS = [
  {
    id: "alankrita-vikash",
    videoId: "736PQNdC6jA",
    title: "Alankrita weds Vikash",
    kind: "Wedding Teaser",
    duration: "07:03",
    image: "assets/images/client/prewedding-twilight-hill.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=736PQNdC6jA"
  },
  {
    id: "kajal-nikhil",
    videoId: "s5kt0jPIUm4",
    title: "Kajal & Nikhil",
    kind: "Wedding & Ritual Film",
    duration: "04:01",
    image: "assets/images/client/wedding-chandelier-couple.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=s5kt0jPIUm4"
  },
  {
    id: "50th-anniversary",
    videoId: "GJhQNAJBJ-0",
    title: "50th Anniversary Celebration",
    kind: "Golden Jubilee Film",
    duration: "22:00",
    image: "assets/images/client/prewedding-sunset-silhouette.jpg",
    youtubeUrl: "https://www.youtube.com/watch?v=GJhQNAJBJ-0"
  }
];

window.MORE_YOUTUBE_VIDEOS = [
  { title: "Alankrita weds Vikash", meta: "7:03", type: "Wedding Teaser", url: "https://www.youtube.com/watch?v=736PQNdC6jA" },
  { title: "Kajal & Nikhil", meta: "4:01", type: "Wedding", url: "https://www.youtube.com/watch?v=s5kt0jPIUm4" },
  { title: "50th Anniversary Celebration", meta: "22:00", type: "Jubilee", url: "https://www.youtube.com/watch?v=GJhQNAJBJ-0" },
  { title: "Abhishek & Beauty", meta: "4:23", type: "Wedding", url: "https://www.youtube.com/watch?v=bvdBUus24Wc" },
  { title: "Pre-Wedding Video", meta: "4:03", type: "Pre-Wedding", url: "https://www.youtube.com/watch?v=Pv6bKU4k_wg" },
  { title: "Ring Ceremony", meta: "4:20", type: "Engagement", url: "https://www.youtube.com/watch?v=14QnSMA0KvU" },
  { title: "Anushka weds Avinash", meta: "4:34", type: "Wedding", url: "https://www.youtube.com/watch?v=AHjBRaq8ek8" },
  { title: "Prashant weds Smita Teaser", meta: "5:24", type: "Teaser", url: "https://www.youtube.com/watch?v=wUL9t-CUFWg" },
  { title: "Prasoon weds Priyanka Teaser", meta: "5:29", type: "Teaser", url: "https://www.youtube.com/watch?v=cfNM8y1nTug" },
  { title: "Anchal & Gaurav", meta: "5:45", type: "Wedding", url: "https://www.youtube.com/watch?v=UTn8fHOS1U0" },
  { title: "Shailesh & Shweta", meta: "3:18", type: "Wedding", url: "https://www.youtube.com/watch?v=PsZEBiY4wYA" }
];

window.FAQS = [
  {
    q: "How accurate are the listed prices?",
    a: "Wedding (₹25,000–₹30,000), Engagement / Party / Function (₹12,000–₹20,000), Birthday & Anniversary (₹10,000–₹15,000), and Festivals (₹7,000–₹12,000) reflect indicative brackets reported on Justdial. Final quotes depend on event duration, crew size, albums, and travel."
  },
  {
    q: "Is the studio open on Sundays or holidays?",
    a: "Google Maps lists Sunday as Closed (Monday 10:00 AM–8:00 PM; Tuesday–Saturday 10:00 AM–9:00 PM). Please call 062021 03835 to verify Sunday or holiday appointments and event coverage slots."
  },
  {
    q: "Can we book both photography and videography together?",
    a: "Yes — Modern Sangam Studio handles wedding photography, indoor and outdoor event videography, pre-wedding films, reels, and album editing under one roof. Use the Inquiry List to combine services and request a single package quote."
  },
  {
    q: "Where is Modern Sangam Studio located?",
    a: "Ram Lakhan Singh Path, Ashiana–Digha Road (near Exotica Hotel / Nepali Nagar area / Bhadhai Banquet Hall), Jagat Vihar Colony, Rukanpura, Patna, Bihar 800025. Plus Code: J3HP+J2 Patna, Bihar."
  },
  {
    q: "How far in advance should we inquire for weddings?",
    a: "Wedding peak dates in Patna fill quickly. Share your tentative dates and venue via WhatsApp (062021 03835) or email (modernsangamstudio@gmail.com) as soon as dates are finalized."
  }
];

