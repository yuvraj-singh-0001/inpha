export interface TechStandaloneSpec {
  slug: string;
  navLabel: string;
  shortNavDesc: string;
  badge: string;
  headline: string;
  subheadline: string;
  problemSummary: string;
  solutionSummary: string;
  heroImage: string;
  heroAlt: string;
  objectPos?: string;
  useCases: {
    forBusinessesTitle: string;
    forBusinessesPoints: string[];
    forSchoolsTitle: string;
    forSchoolsPoints: string[];
  };
  stackTitle: string;
  stackItems: Array<{ label: string; value: string }>;
  keywords: string[];
}

export const techStandaloneSpecs: TechStandaloneSpec[] = [
  {
    slug: "app-development",
    navLabel: "App Development",
    shortNavDesc: "Android, iOS, web apps & admin portals",
    badge: "01 · CUSTOM MOBILE & WEB APPS",
    headline: "Custom App Development Built Around Real Users",
    subheadline:
      "Android, iOS, web applications, and clean admin portals designed from scratch—without forced template limits or scattered spreadsheets.",
    problemSummary:
      "Generic off-the-shelf apps force businesses and schools into awkward workflows, cluttered screens, and manual WhatsApp follow-ups.",
    solutionSummary:
      "We map your real user flow first, design calm intuitive screens, and engineer reliable Android, iOS, and web portals with full post-launch support.",
    heroImage: "/images/tech-creative-studio.jpg",
    heroAlt: "INPHA developers and UI/UX designers planning custom app interfaces on studio monitors",
    objectPos: "object-center",
    useCases: {
      forBusinessesTitle: "For Startups, Brands & Service Teams",
      forBusinessesPoints: [
        "Customer booking, order, or service-tracking apps",
        "Founder product MVPs built fast and structured to scale",
        "Internal team workflow dashboards replacing manual Excel sheets",
        "API integrations with payments, SMS, email & CRM tools",
      ],
      forSchoolsTitle: "For Schools, Colleges & Academies",
      forSchoolsPoints: [
        "Parent-school communication & announcements portals",
        "Student attendance, timetable & fee status dashboards",
        "Event, camp & admissions enquiry tracking apps",
        "Zero-clutter interfaces parents can use comfortably on any phone",
      ],
    },
    stackTitle: "Engineering Standards & Platforms",
    stackItems: [
      { label: "Mobile & Cross-Platform", value: "Android · iOS · React Native / Flutter / PWA" },
      { label: "Web Apps & Dashboards", value: "Next.js · React · TypeScript · REST/GraphQL" },
      { label: "Design & Prototyping", value: "Figma UI Flows · Responsive Systems" },
      { label: "Launch & QA", value: "Multi-Device Testing · Cloud Deployment · Support" },
    ],
    keywords: [
      "custom app development company India",
      "Android and iOS app development",
      "school mobile app development",
      "startup MVP app developer",
      "custom web portal and admin dashboard",
    ],
  },
  {
    slug: "web-development",
    navLabel: "Web Development",
    shortNavDesc: "Fast, mobile-first & SEO-ready websites",
    badge: "02 · RESPONSIVE & SEO WEBSITES",
    headline: "Web Development Engineered for Speed, SEO & Leads",
    subheadline:
      "Modern mobile-first websites structured cleanly for Google Search, AI assistants, fast loading, and direct client or parent enquiries.",
    problemSummary:
      "Slow, outdated template websites fail on mobile phones, confuse visitors within seconds, and never rank on Google or AI recommendations.",
    solutionSummary:
      "INPHA builds crisp custom-designed websites with semantic structure, sitemaps, schema markup, llms.txt readiness, and effortless consultation forms.",
    heroImage: "/images/app-web-workspace.jpg",
    heroAlt: "Responsive desktop website and mobile layout workspace engineered by INPHA",
    objectPos: "object-center",
    useCases: {
      forBusinessesTitle: "For Growing Businesses & Founders",
      forBusinessesPoints: [
        "High-converting service showcase & landing pages",
        "Portfolio, B2B agency & consulting websites",
        "WhatsApp, phone & form lead routing built directly in",
        "Clean analytics tracking visitor sources and conversions",
      ],
      forSchoolsTitle: "For Schools & Educational Institutions",
      forSchoolsPoints: [
        "Admissions-focused school websites parents trust on mobile",
        "Dedicated hubs for School Care, policies, camps & galleries",
        "Blog & parent notice architecture supporting local SEO",
        "Accessible fonts and clear layout across every age group",
      ],
    },
    stackTitle: "Web Engineering & SEO Checklist",
    stackItems: [
      { label: "Frontend & Speed", value: "Next.js · React · Tailwind CSS · Fast Core Web Vitals" },
      { label: "Google SEO Built-In", value: "Canonical URLs · Meta Tags · Dynamic Sitemaps · Robots" },
      { label: "AI Search Readiness", value: "JSON-LD Service/FAQ Schemas · Structured llms.txt" },
      { label: "Responsiveness", value: "Mobile, Tablet, Laptop & Wide Desktop Tested" },
    ],
    keywords: [
      "website development company India",
      "responsive SEO website design",
      "Next.js business website developer",
      "school website development India",
      "high conversion landing page design",
    ],
  },
  {
    slug: "video-editing",
    navLabel: "Video Editing",
    shortNavDesc: "Reels, promos, event recaps & captions",
    badge: "03 · VIDEO EDITING & REELS STUDIO",
    headline: "Video Editing That Keeps Viewers Watching Till the End",
    subheadline:
      "Sharp promotional cuts, Instagram Reels, YouTube Shorts, and school event highlights edited with clean motion titles, captions, and balanced sound.",
    problemSummary:
      "Unedited phone footage, echoing audio, and slow openings cause parents and customers to scroll past in the first 3 seconds.",
    solutionSummary:
      "Send raw clips over cloud storage and let our editors craft paced stories with hooks, clean subtitles, brand colors, and ready-to-upload aspect ratios.",
    heroImage: "/images/video-brand-studio.jpg",
    heroAlt: "INPHA dual-monitor video editing timeline and color grading workstation",
    objectPos: "object-left",
    useCases: {
      forBusinessesTitle: "For Businesses, Founders & Creators",
      forBusinessesPoints: [
        "High-retention Instagram Reels, YouTube Shorts & promo ads",
        "Founder message & client testimonial edits with crisp captions",
        "Product launch teasers and explainer cuts",
        "Consistent channel intros, lower-thirds & branded end screens",
      ],
      forSchoolsTitle: "For Schools, Annual Days & Camps",
      forSchoolsPoints: [
        "Warm Annual Day, Summer Camp & Winter Camp highlight films",
        "Campus tour & admissions showcase videos for parents",
        "Workshop recap clips teachers can share effortlessly on WhatsApp",
        "Clean noise reduction for hall and playground audio",
      ],
    },
    stackTitle: "Editing Workflow & Export Formats",
    stackItems: [
      { label: "Vertical Short-Form", value: "9:16 Instagram Reels · YouTube Shorts · Status" },
      { label: "Widescreen & Feed", value: "16:9 YouTube Promos · 4:5 / 1:1 Feed Videos" },
      { label: "Visual Polish", value: "Color Correction · Clean Subtitles · Motion Titles" },
      { label: "Audio & Delivery", value: "Voice Cleanup · Music Mix · Cloud Handoff" },
    ],
    keywords: [
      "video editing services India",
      "Instagram reels video editor",
      "school annual day event video editing",
      "promotional brand video editing",
      "YouTube shorts and explainer video editor",
    ],
  },
  {
    slug: "graphic-design",
    navLabel: "Graphic Design",
    shortNavDesc: "Brochures, posters, pitch decks & print kits",
    badge: "04 · PRINT & DIGITAL GRAPHIC DESIGN",
    headline: "Graphic Design That Communicates Clearly at First Glance",
    subheadline:
      "Admissions brochures, campus posters, event standees, pitch decks, and digital ad creatives shaped with clean visual hierarchy and zero clutter.",
    problemSummary:
      "Overcrowded text, mismatched colors, and stretched images make important school notices and business offers look hurried and unconvincing.",
    solutionSummary:
      "We organize your copy into sharp typography, balanced spacing, and print-accurate layouts—delivering both commercial CMYK PDFs and digital graphics.",
    heroImage: "/images/skill-design-intelligence.jpg",
    heroAlt: "Visual layout hierarchy, alignment grids, and color swatches arranged in INPHA studio",
    objectPos: "object-center",
    useCases: {
      forBusinessesTitle: "For Brands, Startups & Sales Teams",
      forBusinessesPoints: [
        "Executive pitch decks, service catalogues & company profiles",
        "Print flyers, exhibition standees, hoardings & product leaflets",
        "Performance ad creatives & promotional web banners",
        "Cohesive visual style aligned strictly to your logo palette",
      ],
      forSchoolsTitle: "For Schools & Educational Campuses",
      forSchoolsPoints: [
        "Admissions prospectuses, fee guides & parent welcome kits",
        "Annual Function invites, certificates, trophies & ID card layouts",
        "Campus values, safety & classroom display boards",
        "Consistent season-after-season event banners & circulars",
      ],
    },
    stackTitle: "Design Scope & Deliverable Files",
    stackItems: [
      { label: "Commercial Print", value: "CMYK 300 DPI PDFs with Bleed & Crop Marks" },
      { label: "Digital & Web", value: "Crisp PNG / JPG / WebP Banners & Decks" },
      { label: "Hierarchy & Fonts", value: "Readable Multi-Page Layouts & Clean Icons" },
      { label: "Brand Consistency", value: "Matched Strictly to Brand Colors & Logo Rules" },
    ],
    keywords: [
      "graphic design agency India",
      "school brochure and prospectus design",
      "event poster and standee designer",
      "corporate pitch deck graphic design",
      "digital ad creative design service",
    ],
  },
  {
    slug: "logo-design",
    navLabel: "Logo Design",
    shortNavDesc: "Brand marks, crests & full vector kits",
    badge: "05 · LOGO & BRAND IDENTITY",
    headline: "Logo Design Crafted for Instant Recognition Everywhere",
    subheadline:
      "Timeless emblems, wordmarks, and school crest modernizations delivered with scalable vector files, color codes, and typography guidance.",
    problemSummary:
      "Generic clip-art logos blur on phone screens, fail on dark headers, and look inconsistent across uniforms, stationery, and websites.",
    solutionSummary:
      "INPHA designs original, balanced marks tested at both favicon size and large gate signage scale—packaged in an owner-friendly vector brand kit.",
    heroImage: "/images/video-brand-studio.jpg",
    heroAlt: "Custom geometric logo mark concepts and brand color palette moodboard on studio screen",
    objectPos: "object-right",
    useCases: {
      forBusinessesTitle: "For Startups, Products & Ventures",
      forBusinessesPoints: [
        "Original wordmarks, monograms & symbolic app icons",
        "Horizontal, stacked & dark-mode inverse logo lockups",
        "Foundational color palette & typography pairing guide",
        "Full files ready for packaging, merchandise & mobile stores",
      ],
      forSchoolsTitle: "For New & Rebranding Schools",
      forSchoolsPoints: [
        "Memorable school crests embodying values, vision & motto",
        "Clean vector redraws modernizing blurry old school emblems",
        "Tested legibility for blazer badges, notebooks & campus boards",
        "Coordinated emblem styling for websites & admissions brochures",
      ],
    },
    stackTitle: "Complete Brand Kit Included",
    stackItems: [
      { label: "Vector Masters", value: "SVG · EPS · Editable Print PDF" },
      { label: "Web & Transparent", value: "High-Res Transparent PNG (Color, White & Dark)" },
      { label: "Lockup Variants", value: "Horizontal · Stacked · App/Favicon Mark" },
      { label: "Brand Guide", value: "HEX / RGB / CMYK Color Codes & Font System" },
    ],
    keywords: [
      "logo design company India",
      "custom brand identity design",
      "school crest and emblem design",
      "startup logo designer India",
      "vector logo and brand guidelines",
    ],
  },
  {
    slug: "social-media-management",
    navLabel: "Social Media & Campaigns",
    shortNavDesc: "Templates, calendars & admissions/lead growth",
    badge: "06 · SOCIAL TEMPLATES & CAMPAIGNS",
    headline: "Social Media Templates & Campaigns Built for Steady Trust",
    subheadline:
      "Reusable branded template packs, monthly content calendars, and targeted admissions or lead campaigns across Instagram, Facebook, LinkedIn & YouTube.",
    problemSummary:
      "Random, last-minute social posts look off-brand and fail to turn local parent or buyer attention into actual website visits and enquiries.",
    solutionSummary:
      "We build organized template systems and manage planned campaign calendars uniting graphics, short Reels, and copywriting around clear goals.",
    heroImage: "/images/app-web-workspace.jpg",
    heroAlt: "Mobile and desktop digital social campaign layout planned cleanly on studio screens",
    objectPos: "object-right",
    useCases: {
      forBusinessesTitle: "For Businesses & Service Brands",
      forBusinessesPoints: [
        "Lead-generation & offer launch campaign creatives",
        "LinkedIn, Instagram & Facebook consistent monthly presence",
        "Carousel explainers, client proof posts & reel covers",
        "Aligned landing links driving traffic into website enquiries",
      ],
      forSchoolsTitle: "For Schools, Camps & Admissions",
      forSchoolsPoints: [
        "Seasonal admissions awareness & open-house campaigns",
        "Showcasing classroom activities, workshops & camps respectfully",
        "Reusable event, holiday & topper announcement template packs",
        "Organized monthly approval workflow with principal/staff",
      ],
    },
    stackTitle: "Channels & Campaign System",
    stackItems: [
      { label: "Platforms Covered", value: "Instagram · Facebook · LinkedIn · YouTube" },
      { label: "Template Options", value: "Editable Reusable Packs OR Managed Service" },
      { label: "Content Mix", value: "Carousels · Reels Covers · Event & Lead Posts" },
      { label: "Planning Cadence", value: "Monthly Content Calendar · Performance Review" },
    ],
    keywords: [
      "social media management agency India",
      "school admissions social media marketing",
      "custom social media template design",
      "Instagram and Facebook marketing agency",
      "brand content calendar management",
    ],
  },
];

export function getTechSpecBySlug(slug: string): TechStandaloneSpec | undefined {
  return techStandaloneSpecs.find((item) => item.slug === slug);
}
