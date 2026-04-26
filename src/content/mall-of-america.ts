export type DeckMetric = {
  value: string;
  label: string;
  note: string;
};

export type StorySection = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  summary: string;
  body: string;
  highlights: string[];
  statValue: string;
  statLabel: string;
  callout: string;
  imageSrc: string;
  imageAlt: string;
  mediaSrc?: string;
};

export type VenueCard = {
  name: string;
  venueType: string;
  stat: string;
  description: string;
  imageSrc?: string;
  ctaLabel: string;
  ctaHref: string;
};

export type ActionCard = {
  title: string;
  stat: string;
  body: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
};

export type SponsorshipTier = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  imageSrc: string;
  highlights: string[];
};

export type DeckData = {
  property: string;
  location: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    posterSrc: string;
    posterAlt: string;
    mediaSrc?: string;
    metrics: DeckMetric[];
  };
  sections: StorySection[];
  events: {
    eyebrow: string;
    title: string;
    summary: string;
    capabilityBullets: string[];
    venues: VenueCard[];
  };
  closing: {
    eyebrow: string;
    title: string;
    summary: string;
    processSteps: string[];
    proofPoints: DeckMetric[];
  };
  sponsorship: {
    eyebrow: string;
    title: string;
    summary: string;
    tiers: SponsorshipTier[];
  };
  actions: ActionCard[];
  sources: {
    label: string;
    href: string;
  }[];
};

export const mallDeck: DeckData = {
  property: "Mall of America",
  location: "Bloomington, Minnesota",
  hero: {
    eyebrow: "North America's retail and entertainment capital",
    title: "A destination that sells like a city, not a mall.",
    subtitle:
      "Built for leasing, sponsorship, and event conversations that need scale, spectacle, and commercial proof in the first screen.",
    description:
      "This deck reframes Mall of America as a commercial platform: a place where flagship retail, tourism, attractions, and live programming compound into year-round brand gravity.",
    posterSrc: "/media/moa-hero-arrival.jpg",
    posterAlt:
      "Exterior arrival view for Mall of America used as the opening media panel.",
    mediaSrc:
      "https://mallofamerica.com/sites/default/files/2024-01/TourismHero_Final%20No%20Fade.mp4",
    metrics: [
      {
        value: "32M",
        label: "annual visitors",
        note: "Current official Mall of America property facts",
      },
      {
        value: "5.6M",
        label: "square feet of destination scale",
        note: "Current official Mall of America site footprint",
      },
      {
        value: "$1B+",
        label: "sales cited on leasing page",
        note: "Current official Mall of America leasing materials",
      },
    ],
  },
  sections: [
    {
      id: "why-here",
      label: "Why Here",
      kicker: "Regional gravity",
      title: "Traffic begins with tourism, then compounds with convenience.",
      summary:
        "Mall of America sits adjacent to MSP International Airport, surrounded by more than 50 nearby hotels and plugged into a tourism loop that keeps the property active beyond local shopping patterns.",
      body:
        "For brands and producers, that means the audience is not a single neighborhood catchment. It is a rotating mix of destination travelers, family groups, corporate visitors, and local repeat guests who arrive with time, intent, and reasons to dwell.",
      highlights: [
        "Adjacent to MSP International Airport for frictionless visitor access",
        "50+ hotels located within 10 minutes of the property",
        "More than $3B in annual economic impact for Minnesota",
      ],
      statValue: "50+",
      statLabel: "nearby hotels",
      callout: "Travel, hospitality, and retail all stack into one visit cycle.",
      imageSrc: "/media/moa-travel-wall.jpg",
      imageAlt: "Travel and destination wall at Mall of America.",
    },
    {
      id: "retail-platform",
      label: "Leasing Engine",
      kicker: "Flagship potential",
      title: "Leasing here means entering a destination with built-in demand.",
      summary:
        "The leasing story is not generic footfall. Mall of America positions itself as a destination retail environment with 32 million annual customer visits, more than $1 billion in sales, and a proven first-to-market track record.",
      body:
        "That lets the pitch move beyond vacancy. For flagship brands, pop-ups, and modern luxury, the property offers visibility, launch energy, and a travel-heavy audience mix that makes physical presence feel bigger than a standard store opening.",
      highlights: [
        "170+ brands have launched first-to-market locations here",
        "Nearly 500 iconic stores and over 45 eateries in the current leasing story",
        "No sales tax on clothing or shoes strengthens the shopping proposition",
      ],
      statValue: "170+",
      statLabel: "first-to-market brands",
      callout: "The property already behaves like a live launch platform.",
      imageSrc: "/media/moa-hero-arrival.jpg",
      imageAlt: "Mall of America arrival scene emphasizing large-format retail.",
    },
    {
      id: "attractions",
      label: "Attractions",
      kicker: "Entertainment moat",
      title: "The attractions are not side quests. They are the demand engine.",
      summary:
        "Mall of America differentiates through destination-scale entertainment, including Nickelodeon Universe, SEA LIFE Minnesota Aquarium, FlyOver America, Crayola Experience, and other attraction anchors that increase dwell time and repeat visitation.",
      body:
        "That matters commercially because attractions convert a retail trip into a multi-hour itinerary. The resulting rhythm is more valuable for tenants, more expressive for sponsors, and more programmable for event partners.",
      highlights: [
        "Nickelodeon Universe spans seven acres inside the property",
        "SEA LIFE Minnesota Aquarium features 1.3 million gallons of water",
        "30+ rides and attractions help turn visits into full-day plans",
      ],
      statValue: "7 acres",
      statLabel: "indoor theme park scale",
      callout: "Entertainment gives the property a reason to be chosen, not just visited.",
      imageSrc: "/media/moa-travel-wall.jpg",
      imageAlt: "Mall of America experiential destination visuals.",
    },
    {
      id: "sponsorship",
      label: "Sponsorship",
      kicker: "Partnership surface",
      title: "The sponsorship inventory spans signage, activations, events, and travel partners.",
      summary:
        "Mall of America's partnership story is built around access to 32 million annual guests, custom activations, and full-property digital and physical touchpoints that brands can own.",
      body:
        "That creates a stronger pitch than simple logo placement. Partnerships can live on site, around existing calendar moments, inside tentpole events, or alongside hotel and trip-planning channels that extend the guest journey beyond the building itself.",
      highlights: [
        "Digital and static signage opportunities are sold across the property",
        "Activation concepts range from product sampling to live competitions",
        "Preferred hotel partner programs extend visibility into trip-planning touchpoints",
      ],
      statValue: "32M",
      statLabel: "annual guest impressions",
      callout: "The property can function like a physical media network with built-in distribution.",
      imageSrc: "/media/moa-travel-wall.jpg",
      imageAlt: "Mall of America destination visuals used for sponsorship storytelling.",
      mediaSrc:
        "https://mallofamerica.com/sites/default/files/2022-09/MOA_VIP%20Tours_16x9_LOOP.mp4",
    },
  ],
  sponsorship: {
    eyebrow: "Partnership surface",
    title: "The sponsorship inventory spans signage, activations, events, and travel partners.",
    summary:
      "Mall of America's partnership story is built around access to 32 million annual guests, custom activations, and full-property digital and physical touchpoints that brands can own.",
    tiers: [
      {
        id: "digital-signage",
        name: "Digital & Static Signage",
        tagline: "Own the visual real estate",
        description:
          "High-traffic digital billboards and static placements across the property's main corridors, food courts, and attraction entrances. Premium positioning that puts brands in front of 32M annual guests.",
        imageSrc: "/media/generated/sponsorship_digital_signage.webp",
        highlights: [
          "LED screens at all major entry points and escalator banks",
          "Rotating digital inventory sold by daypart or campaign flight",
          "Static placements near anchor attractions and parking structures",
        ],
      },
      {
        id: "brand-activation",
        name: "Custom Activations",
        tagline: "Build experiences, not just impressions",
        description:
          "Branded pop-up installations, sampling programs, and interactive experiences that turn foot traffic into engaged brand moments. From product launches to seasonal campaigns.",
        imageSrc: "/media/generated/sponsorship_brand_activation.webp",
        highlights: [
          "Turnkey pop-up zones in high-dwell areas near attractions",
          "Sampling and experiential programs tied to live event calendar",
          "Co-branded activations with attraction partners like Nickelodeon Universe",
        ],
      },
      {
        id: "hotel-partner",
        name: "Hotel & Travel Partners",
        tagline: "Extend the guest journey beyond the building",
        description:
          "Preferred partner programs that embed brand visibility into the trip-planning and hospitality touchpoints surrounding Mall of America's 50+ nearby hotels.",
        imageSrc: "/media/generated/sponsorship_hotel_partner.webp",
        highlights: [
          "In-room collateral and concierge desk placements at partner hotels",
          "Digital presence in MOA trip-planning tools and visitor guides",
          "Cross-promotional packages tying hotel stays to in-mall experiences",
        ],
      },
    ],
  },
  events: {
    eyebrow: "Events + hosting",
    title: "Public spectacle up front. Private conversion behind it.",
    summary:
      "Mall of America currently describes more than 300 events a year, plus a private event inventory that turns audience energy into bookable formats for launches, summits, hospitality, and branded experiences.",
    capabilityBullets: [
      "Public-facing stages for launches, celebrity moments, and fan-facing exposure",
      "Private rooms that support hosted experiences from casual gatherings to 350-person events",
      "Theme park adjacency and group attractions that make activations feel bigger on arrival",
      "A natural bridge from event inquiry into sponsorship and leasing follow-up",
    ],
    venues: [
      {
        name: "Huntington Bank Rotunda",
        venueType: "Signature public stage",
        stat: "High-visibility stage inside the core mall experience",
        description:
          "Best used as the hero venue for launches, celebrity appearances, music moments, and branded programming that needs center-of-property exposure.",
        imageSrc: "/media/generated/luxury_events_stage.webp",
        ctaLabel: "Explore events",
        ctaHref: "https://www.mallofamerica.com/events",
      },
      {
        name: "Parkview Meeting + Event Center",
        venueType: "Private hosted environment",
        stat: "4,000 sq ft | up to 350 guests",
        description:
          "A flexible private venue overlooking Nickelodeon Universe, positioned for partner summits, hosted previews, VIP events, and client entertaining.",
        imageSrc: "/media/generated/parkview_meeting_center.webp",
        ctaLabel: "View venue",
        ctaHref: "https://mallofamerica.com/visit/meetings-events/parkview",
      },
      {
        name: "Executive Center",
        venueType: "Corporate-ready meeting space",
        stat: "2,800 sq ft | 100+ person capacity",
        description:
          "A more formal room set for meetings, receptions, and working sessions that still benefit from the property's destination energy.",
        ctaLabel: "View meetings + events",
        ctaHref: "https://www.mallofamerica.com/visit/meetings-events",
      },
    ],
  },
  closing: {
    eyebrow: "Conversion layer",
    title: "Three commercial paths. One destination with year-round intent.",
    summary:
      "This build now sells Mall of America as a platform, not a property: a place where tourism, attractions, retail, and live programming combine into leasing, sponsorship, and event momentum.",
    processSteps: [
      "Choose the right commercial lane for the prospect.",
      "Use property proof to qualify fit and ambition.",
      "Move directly into the official inquiry path.",
    ],
    proofPoints: [
      {
        value: "32M",
        label: "annual guests",
        note: "Current official property and partnership materials",
      },
      {
        value: "300+",
        label: "events each year",
        note: "Current official About page positioning",
      },
      {
        value: "50+",
        label: "hotels nearby",
        note: "Current official tourism and partnership materials",
      },
      {
        value: "170+",
        label: "first-to-market brands",
        note: "Current official leasing materials",
      },
    ],
  },
  actions: [
    {
      title: "Leasing inquiry",
      stat: "32M annual customer visits",
      body:
        "Lead with sales potential, first-to-market history, and a launch-stage environment for flagship, pop-up, and destination retail.",
      bullets: [
        "More than $1B in sales cited on the official leasing page",
        "Nearly 500 stores and over 45 eateries in the current leasing story",
        "No sales tax on clothing and shoes strengthens the shopper pitch",
      ],
      ctaLabel: "Open leasing",
      ctaHref: "https://mallofamerica.com/leasing",
    },
    {
      title: "Sponsorship conversation",
      stat: "32M annual guests",
      body:
        "Frame MOA as a full-property media surface with signage, activations, events, and hotel-partner extensions.",
      bullets: [
        "Digital and static signage inventory across the mall",
        "Custom activations tied to live programming and sampling",
        "Hotel-partner visibility that extends the trip-planning journey",
      ],
      ctaLabel: "Open partnerships",
      ctaHref: "https://www.mallofamerica.com/partnership-opportunities",
    },
    {
      title: "Book an event",
      stat: "Public + private venue mix",
      body:
        "Move from inspiration to booking with featured spaces, park adjacency, and formats built for launches, hospitality, and corporate groups.",
      bullets: [
        "Parkview supports up to 350 guests",
        "Executive Center adds a focused corporate format",
        "Theme park adjacency makes hosted moments memorable on arrival",
      ],
      ctaLabel: "Open meetings + events",
      ctaHref: "https://mallofamerica.com/visit/meetings-events",
    },
  ],
  sources: [
    {
      label: "About",
      href: "https://www.mallofamerica.com/about",
    },
    {
      label: "Leasing",
      href: "https://mallofamerica.com/leasing",
    },
    {
      label: "Partnership Opportunities",
      href: "https://www.mallofamerica.com/partnership-opportunities",
    },
    {
      label: "Meetings + Events",
      href: "https://www.mallofamerica.com/visit/meetings-events",
    },
    {
      label: "Nickelodeon Universe",
      href: "https://www.mallofamerica.com/directory/nickelodeon-universe",
    },
  ],
};
