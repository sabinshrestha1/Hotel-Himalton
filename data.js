// ═══════════════════════════════════════════════════════════════════════════
//  HOTEL HIMALTON — CONTENT CONFIGURATION FILE
//
//  ✏️  THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE WEBSITE CONTENT.
//
//  HOW TO USE:
//  - Change any text value inside the quotes: "Old text" → "New text"
//  - Change image paths: "images/page-024.jpg" → "images/your-new-photo.jpg"
//  - Add/remove items in any list (the [...] arrays)
//  - NEVER remove the commas at the end of lines
//  - NEVER remove the closing brackets } or ]
//  - Save the file, then refresh your browser — changes appear instantly!
// ═══════════════════════════════════════════════════════════════════════════

const HOTEL = {

  // ─────────────────────────────────────────────────────────────────────────
  //  BRAND  (hotel name, tagline — used site-wide)
  // ─────────────────────────────────────────────────────────────────────────
  brand: {
    name:     "Hotel Himalton",
    tagline:  "5-Star Luxury · Kathmandu",
    category: "5-Star Luxury Hotel",
    location: "Kathmandu, Nepal",
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  HERO SECTION  (the big full-screen top section)
  // ─────────────────────────────────────────────────────────────────────────
  hero: {
    badge:    "5-Star Luxury Hotel · Kathmandu, Nepal",
    heading1: "Hotel",
    heading2: "Himalton",            // ← displayed in italic gold
    subline:  "Banasthali, Kathmandu · Opening Soon",
    tagline:  "Where the timeless grandeur of the Himalayas\nmeets the finest in boutique luxury hospitality.",
    bgImage:  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85",
    buttons: [
      { text: "Reserve Your Stay", href: "#booking", style: "gold"  },
      { text: "Explore the Hotel", href: "#about",   style: "ghost" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  STATS STRIP  (the 4-number bar below the hero)
  // ─────────────────────────────────────────────────────────────────────────
  stats: [
    { number: "142",  label: "Rooms & Suites"    },
    { number: "5★",   label: "Hotel Category"    },
    { number: "IHG",  label: "Holiday Inn Partner" },
    { number: "8",    label: "Floors of Luxury"  },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  //  ACTUAL PHOTOS SECTION  (the big photo showcase grid)
  // ─────────────────────────────────────────────────────────────────────────
  photosSection: {
    eyebrow:     "The Hotel — Actual 3D Design Renders",
    heading:     "This Is Hotel Himalton",
    description: "Below are the official architectural renders of the hotel as it will be built — exterior, interiors, rooftop, rooms, gym, spa and more — straight from the design drawings.",

    // The 3-image feature block (1 big + 2 small stacked)
    feature: [
      { image: "images/page-024.jpg", alt: "Final Exterior Design",    caption: "Exterior Render · All Elevations", title: "Final Exterior Design"    },
      { image: "images/page-025.jpg", alt: "Aerial View",              caption: "Bird's-Eye Render",               title: "Rooftop & Aerial View"    },
      { image: "images/page-035.jpg", alt: "Site Entrance",            caption: "Site Entrance Design",            title: "Grand Entrance & Driveway"},
    ],

    // The 8-image strip below — add or remove rows freely
    strip: [
      { image: "images/page-043.jpg", alt: "Lobby",          label: "Lobby & Reception"       },
      { image: "images/page-059.jpg", alt: "Guest Room",     label: "Guest Room Interior"     },
      { image: "images/page-040.jpg", alt: "Rooftop Pool",   label: "Rooftop Pool Deck"       },
      { image: "images/page-056.jpg", alt: "Gym",            label: "Fitness Centre"          },
      { image: "images/page-049.jpg", alt: "Restaurant",     label: "Signature Restaurant"    },
      { image: "images/page-078.jpg", alt: "Rooftop Lounge", label: "Rooftop Lounge Pavilion" },
      { image: "images/page-100.jpg", alt: "Rooftop Bar",    label: "Rooftop Bar · Night"     },
      { image: "images/page-052.jpg", alt: "Banquet Hall",   label: "Grand Banquet Hall"      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  ABOUT SECTION
  // ─────────────────────────────────────────────────────────────────────────
  about: {
    eyebrow:   "About Hotel Himalton",
    heading:   "Redefining Luxury Hospitality in Nepal",
    stampText: "Boutique\nLuxury",
    mainImage: "images/page-024.jpg",
    overImage: "images/page-035.jpg",

    // Each item is one paragraph — add more if needed
    paragraphs: [
      'Hotel Himalton Pvt. Ltd. is a <strong>5-star boutique luxury hotel</strong> rising in Banasthali, Kathmandu — a serene hillside setting 650 metres northwest of Bansthalicchowk, offering sweeping panoramic views of the Himalayan range.',
      'Spanning 3,305 sqm of prime land across 8 magnificent floors, Himalton blends cutting-edge contemporary architecture with the warmth of authentic Nepali cultural heritage. As a strategic partner of <strong>Holiday Inn (IHG)</strong> — MOU signed — Himalton brings world-class global standards alongside deeply local character.',
    ],

    // The 4 highlight boxes
    pillars: [
      { icon: "🏔️", title: "Himalayan Views",     desc: "Panoramic vistas from every level"  },
      { icon: "🌿", title: "Eco-Certified",         desc: "Sustainable design & green ops"     },
      { icon: "🎋", title: "Cultural Authenticity", desc: "Deep Nepali heritage throughout"    },
      { icon: "🌐", title: "IHG Standards",         desc: "100M+ Rewards Club members"         },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  EXTERIOR PHOTO STRIP  (4 images in a row)
  // ─────────────────────────────────────────────────────────────────────────
  exteriorStrip: [
    { image: "images/page-030.jpg", alt: "Hotel Exterior Front",  label: "Main Façade"          },
    { image: "images/page-031.jpg", alt: "Hotel Garden View",     label: "Garden & Event Lawn"  },
    { image: "images/page-029.jpg", alt: "Outdoor Event Space",   label: "Outdoor Event Space"  },
    { image: "images/page-032.jpg", alt: "Himalayan Art Wall",    label: "Himalayan Art Wall"   },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  //  ROOMS & SUITES SECTION
  //  Each type has: tab label, main image, 2 thumbnail images, specs list
  // ─────────────────────────────────────────────────────────────────────────
  rooms: {
    eyebrow:     "Accommodations",
    heading:     "Rooms & Suites",
    description: "Four room types crafted to offer every guest the perfect balance of space, warmth, and Himalayan luxury.",

    types: [
      {
        id:          "budget",
        tab:         "Budget Deluxe",
        mainImage:   "images/page-059.jpg",
        tag:         "Budget Deluxe",
        title:       "Himalton Classic Room",
        description: "230 sq.ft of warmly designed comfort. Features Nepali carved wooden lattice ceilings, a plush double bed, relax lounge chair, and en-suite bath. 24 rooms across 4 floors.",
        specs:       ["230 sq.ft", "Double Bed", "Relax Area", "En-Suite Bath"],
        thumbs: [
          { image: "images/page-060.jpg", tag: "Interior Detail", title: "Warm & Refined"  },
          { image: "images/page-061.jpg", tag: "Room Feature",    title: "Custom Joinery"  },
        ],
      },
      {
        id:          "deluxe",
        tab:         "Deluxe Room",
        mainImage:   "images/page-063.jpg",
        tag:         "Deluxe Room",
        title:       "Himalton Deluxe",
        description: "312 sq.ft with glass-panel bathroom, plush double bed, walk-in closet, and generous relax area. 40 rooms — 10 on each floor, many with Himalayan mountain views.",
        specs:       ["312 sq.ft", "Walk-in Closet", "Glass Bath", "Mountain Views"],
        thumbs: [
          { image: "images/page-067.jpg", tag: "Gold Accent Suite",  title: "Signature Detailing" },
          { image: "images/page-072.jpg", tag: "Twin Configuration", title: "Twin Deluxe"          },
        ],
      },
      {
        id:          "suite",
        tab:         "Suite Room",
        mainImage:   "images/page-074.jpg",
        tag:         "Suite Room",
        title:       "Himalton Suite",
        description: "548.89 sq.ft of luxurious space — separate living area, king bed, walk-in closet, study table, and a spacious en-suite. 16 suites across 4 floors (4 per floor).",
        specs:       ["549 sq.ft", "Separate Living", "Walk-in Closet", "Study Table"],
        thumbs: [
          { image: "images/page-068.jpg", tag: "Living Area", title: "Separate Lounge" },
          { image: "images/page-075.jpg", tag: "Workspace",   title: "Dedicated Study" },
        ],
      },
      {
        id:          "premium",
        tab:         "Premium Suite",
        mainImage:   "images/page-070.jpg",
        tag:         "Premium Suite",
        title:       "Grand Living Suite",
        description: "548.89 sq.ft with gold-bar room divider, double + single bed configuration, walk-in closet, separate bathroom, living area, and study table. 16 rooms in total.",
        specs:       ["549 sq.ft", "Double + Single", "Sep. Bathroom", "Gold Interiors"],
        thumbs: [
          { image: "images/page-064.jpg", tag: "Suite Lounge", title: "Premium Living" },
          { image: "images/page-073.jpg", tag: "Twin Premium", title: "Dual-Bed Suite"  },
        ],
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  LOBBY SECTION
  // ─────────────────────────────────────────────────────────────────────────
  lobby: {
    eyebrow: "Ground Floor",
    heading: "A Grand Arrival Experience",
    image:   "images/page-043.jpg",
    paragraphs: [
      "The Hotel Himalton lobby is a statement in refined Nepali luxury. A cascading pendant chandelier of warm amber lights floats above the reception, while gold lattice wall panels and exposed timber beams celebrate local craftsmanship.",
      "The reception desk bears the Himalton crest, and guests are welcomed into a spacious lounge that seamlessly flows to the restaurant, conference hall, and garden beyond.",
    ],
    features: [
      "Gold-lit pendant chandelier canopy",
      "Nepali carved lattice wall art",
      "Timber-beam ceiling architecture",
      "Seamless flow to restaurant & garden",
      "Dedicated concierge & bell service",
      "High-speed Wi-Fi throughout",
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  AMENITIES SECTION
  // ─────────────────────────────────────────────────────────────────────────
  amenities: {
    eyebrow:         "Facilities & Amenities",
    heading:         "World-Class Amenities",
    heroImage:       "images/page-040.jpg",
    heroDescription: "From the rooftop pool with its sunlit deck to the conference hall and garden lawn — every space at Hotel Himalton is designed to elevate your stay.",

    // Amenity cards — add or remove freely
    cards: [
      {
        image:       "images/page-052.jpg",
        alt:         "Banquet Hall",
        icon:        "🎤",
        title:       "Grand Banquet Hall",
        description: "Ornate gold-lattice ceiling, full AV setup, and flexible seating for weddings, corporate galas, and celebrations.",
      },
      {
        image:       "images/page-044.jpg",
        alt:         "Lobby Lounge",
        icon:        "🛋️",
        title:       "Lobby Lounge",
        description: "Spacious lounge seating, complimentary welcome tea, and curated Nepali art collection throughout the ground floor.",
      },
      {
        image:       "images/page-046.jpg",
        alt:         "Cafe and Lounge",
        icon:        "☕",
        title:       "Lounge Café",
        description: "All-day café with floor-to-ceiling windows, artisan coffee, light bites, and a mezzanine viewing gallery above.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  WELLNESS SECTION  (Gym · Spa · Sauna — hover to reveal description)
  // ─────────────────────────────────────────────────────────────────────────
  wellness: [
    {
      image:       "images/page-056.jpg",
      alt:         "Fitness Centre",
      tag:         "Wellness · Level Rooftop",
      title:       "Fitness Centre",
      description: "State-of-the-art gym with cardio machines, free weights, cable stations, and a motivational \"Nothing Is Impossible\" wall. Timber-slat ceiling with accent lighting creates an energising atmosphere.",
    },
    {
      image:       "images/page-082.jpg",
      alt:         "Himalayan Spa",
      tag:         "Wellness · Level Rooftop",
      title:       "Himalayan Spa",
      description: "Holistic spa treatments drawing on ancient Himalayan healing traditions — aromatherapy, deep tissue, hot stone, and traditional Nepali massage in serene private treatment rooms.",
    },
    {
      image:       "images/page-081.jpg",
      alt:         "Sauna and Steam",
      tag:         "Wellness · Level Rooftop",
      title:       "Sauna & Steam",
      description: "Finnish sauna and aromatic steam room with open-air views over the Kathmandu valley — the ultimate recovery and relaxation experience after a day exploring Nepal.",
    },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  //  ROOFTOP SECTION
  // ─────────────────────────────────────────────────────────────────────────
  rooftop: {
    eyebrow:     "The Rooftop",
    heading:     "Above the City, Beneath the Himalayas",
    description: "The crowning glory of Hotel Himalton — a rooftop world of carved wooden pavilions, cascading fairy lights, open-air dining, and an infinity pool set against the sky.",
    heroImage:   "images/page-079.jpg",
    strip: [
      { image: "images/page-078.jpg", alt: "Rooftop Lounge Pavilion",   label: "Carved Pavilion Lounge" },
      { image: "images/page-080.jpg", alt: "Rooftop Open Dining",       label: "Open-Air Dining"        },
      { image: "images/page-083.jpg", alt: "Rooftop Pergola Restaurant", label: "Pergola Restaurant"    },
      { image: "images/page-084.jpg", alt: "Rooftop Garden Seating",    label: "Garden Seating"         },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  BAR & NIGHTLIFE SECTION
  // ─────────────────────────────────────────────────────────────────────────
  bar: {
    bigImage: {
      src:   "images/page-100.jpg",
      alt:   "Himalton Rooftop Bar Night",
      title: "Under a Himalayan Sky",
      desc:  "The rooftop bar at night — a canopy of stars over Kathmandu, panoramic valley views, and expert mixologists crafting signature cocktails with local spirits.",
    },
    smallImages: [
      { src: "images/page-094.jpg", alt: "Rooftop Bar Panoramic View", title: "Panoramic Lounge Bar", desc: "Floor-to-ceiling glass walls with sweeping sky views"        },
      { src: "images/page-090.jpg", alt: "Himalton Bar Interior",      title: "The Himalton Bar",    desc: "Gold-shelved spirits wall, marble counter, and curated seating" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  RESTAURANT SECTION
  // ─────────────────────────────────────────────────────────────────────────
  restaurant: {
    eyebrow: "Dining",
    heading: "A Culinary Journey Through Nepal",
    image:   "images/page-049.jpg",
    paragraphs: [
      "Hotel Himalton's signature restaurant seats guests beneath a dramatic Himalayan mountain mural — a vivid reminder of the peaks that define this nation. Our kitchen team crafts menus that honour Nepali culinary heritage while embracing global technique.",
      "From a hearty Newari breakfast to an intimate dinner of Thakali dal bhat and international dishes, every meal is an experience.",
    ],
    diningOptions: [
      { icon: "🍽️", title: "Ground Floor Restaurant", desc: "All-day dining with Himalayan mural backdrop & mountain views"           },
      { icon: "🌿", title: "Rooftop Dining",           desc: "Al-fresco meals under carved wooden pavilions with fairy lights"         },
      { icon: "🍸", title: "Rooftop Bar",              desc: "Cocktails, wines & spirits under a canopy of Himalayan stars"            },
      { icon: "🎉", title: "Banquet & Events",         desc: "Private dining, weddings & corporate events in the grand hall"           },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  PHOTO GALLERY  (masonry grid — add more images freely)
  // ─────────────────────────────────────────────────────────────────────────
  gallery: {
    eyebrow: "Gallery",
    heading: "Life at Hotel Himalton",
    images: [
      { src: "images/page-025.jpg", alt: "Hotel Aerial View" },
      { src: "images/page-043.jpg", alt: "Reception"         },
      { src: "images/page-059.jpg", alt: "Guest Room"        },
      { src: "images/page-096.jpg", alt: "Bar Evening"       },
      { src: "images/page-040.jpg", alt: "Pool Deck"         },
      { src: "images/page-067.jpg", alt: "Deluxe Room"       },
      { src: "images/page-045.jpg", alt: "Lobby"             },
      { src: "images/page-082.jpg", alt: "Rooftop Night"     },
      { src: "images/page-056.jpg", alt: "Gym"               },
      { src: "images/page-054.jpg", alt: "Banquet Hall"      },
      { src: "images/page-024.jpg", alt: "Exterior"          },
      { src: "images/page-098.jpg", alt: "Bar"               },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  LOCATION SECTION
  // ─────────────────────────────────────────────────────────────────────────
  location: {
    eyebrow:     "Location",
    heading:     "A Serene Address in Kathmandu",
    description: "Nestled in Banasthali — 650 metres northwest of Bansthalicchowk — Hotel Himalton enjoys an elevated, serene position with commanding Himalayan views, yet remains excellently connected to the city.",
    items: [
      { icon: "📍", label: "Address",      value: "Banasthali-16, Kathmandu, Bagmati Province, Nepal" },
      { icon: "🗺️", label: "Coordinates",  value: "27.730307° N, 85.297958° E"                       },
      { icon: "✈️", label: "From Airport", value: "Tribhuvan International — approx. 20 min drive"   },
      { icon: "🏙️", label: "Thamel",       value: "Tourist & cultural district — approx. 15 min drive"},
      { icon: "🛣️", label: "Road Access",  value: "20-ft & 8-ft pitched roads on all sides"          },
    ],
    mapCoordinates: "27.730307,85.297958",
    mapAddress:     "Banasthali-16, Kathmandu\nBagmati Province, Nepal",
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  TEAM / BOARD OF DIRECTORS  (add or remove members freely)
  // ─────────────────────────────────────────────────────────────────────────
  team: {
    eyebrow: "Leadership",
    heading: "Board of Directors",
    credit:  "Project managed by <strong>RKD Holdings Limited</strong> · Architectural consultant <strong>Anil Sharma Associates</strong>",
    members: [
      { image: "images/directors/dir-ramesh.jpg",  name: "Ramesh Prasad Dhamala",  role: "Chairman"           },
      { image: "images/directors/dir-shiva.jpg",   name: "Shiva Prasad Sharma",    role: "Managing Director"  },
      { image: "images/directors/dir-rakesh.jpg",  name: "Rakesh Dhamala",         role: "Director"           },
      { image: "images/directors/dir-basanta.jpg", name: "Basanta Sharma",         role: "Director"           },
      { image: "images/directors/dir-laxmi.jpg",   name: "Laxmi Maharjan (Rijal)", role: "Director"           },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  BOOKING / CONTACT SECTION
  // ─────────────────────────────────────────────────────────────────────────
  booking: {
    eyebrow:     "Get In Touch",
    heading:     "Reserve Your Stay or Enquire Now",
    description: "Hotel Himalton is opening soon. Register your interest, pre-book your suite, or enquire about events, investment opportunities, and corporate partnerships.",
    bgImage:     "images/page-100.jpg",
    contactItems: [
      { icon: "📍", label: "Address",        value: "Banasthali-16, Kathmandu, Nepal"  },
      { icon: "✉️", label: "Email",          value: "info@hotelhimalton.com"           },
      { icon: "🏨", label: "Management",     value: "RKD Holdings Limited"             },
      { icon: "🤝", label: "Global Partner", value: "Holiday Inn (IHG) · MOU Signed"  },
    ],
    enquiryTypes: [
      "Room Reservation",
      "Budget Deluxe Room",
      "Deluxe Room",
      "Suite Room",
      "Premium Suite",
      "Event / Banquet",
      "Corporate Enquiry",
      "Investment Enquiry",
    ],
    submitMessage: "Thank you! Our team will be in touch shortly.",
  },

  // ─────────────────────────────────────────────────────────────────────────
  //  FOOTER
  // ─────────────────────────────────────────────────────────────────────────
  footer: {
    description: "A landmark of luxury, culture, and sustainability set against the timeless majesty of the Himalayas. Opening soon in Banasthali, Kathmandu.",
    copyright:   "© 2025 Hotel Himalton Pvt. Ltd. · All Rights Reserved · Kathmandu, Nepal",
    columns: [
      {
        heading: "Navigate",
        links: [
          { text: "About Us",       href: "#about"      },
          { text: "Rooms & Suites", href: "#rooms"      },
          { text: "Amenities",      href: "#amenities"  },
          { text: "Rooftop",        href: "#rooftop"    },
          { text: "Dining",         href: "#restaurant" },
          { text: "Location",       href: "#location"   },
        ],
      },
      {
        heading: "Facilities",
        links: [
          { text: "Fitness Centre", href: "#wellness"  },
          { text: "Himalayan Spa",  href: "#wellness"  },
          { text: "Sauna & Steam",  href: "#wellness"  },
          { text: "Rooftop Pool",   href: "#amenities" },
          { text: "Banquet Hall",   href: "#amenities" },
          { text: "Rooftop Bar",    href: "#bar"       },
        ],
      },
      {
        heading: "Contact",
        links: [
          { text: "Banasthali-16, Kathmandu",   href: "#"                                              },
          { text: "Bagmati Province, Nepal",    href: "#"                                              },
          { text: "info@hotelhimalton.com",     href: "mailto:info@hotelhimalton.com"                  },
          { text: "27.730307, 85.297958",       href: "https://maps.google.com/?q=27.730307,85.297958", target: "_blank" },
        ],
      },
    ],
    socials: [
      { icon: "f",  href: "#", label: "Facebook"  },
      { icon: "in", href: "#", label: "LinkedIn"  },
      { icon: "𝕏",  href: "#", label: "Twitter/X" },
      { icon: "▶",  href: "#", label: "YouTube"   },
    ],
  },

}; // ← END OF HOTEL DATA — do not remove this line
