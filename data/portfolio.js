/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to update your CV, add projects, upload astrophotography
 * shots, toggle sections on/off, or add brand-new sections in the future!
 *
 * HOW TO ADD NEW ITEMS:
 * 1. New Project      -> Add an object inside `projects.items`
 * 2. New Astro Photo  -> Put image in `assets/astro/` and add to `astrophotography.items`
 * 3. New Skill Group  -> Add an object inside `skills.groups`
 * 4. New Section      -> Add an object inside `customSections` (see examples at bottom!)
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Saud Ibne Rashid Rohan — Software, AI & Astrophotography",
    brandName: "Saud.dev",
    description:
      "Portfolio of Saud Ibne Rashid Rohan — CSE student at Varendra University, Python & Web Developer, AI/ML Hackathon National Finalist, and Astrophotographer.",
    defaultTheme: "dark", // "dark" | "light"
    enableStarfield: true,
    liveBackground: "cosmic", // "cosmic" (stars + meteors + shifting nebula + cursor web) | "minimal" (stars only) | "off"
    footerNote:
      "Built with a modular config-driven architecture — easy to grow with new projects, astrophotography, and future sections.",
  },

  /**
   * Toggle built-in sections on/off, rename navbar labels, or pick a per-section
   * background theme (`bgTheme`):
   *   "cosmos" | "horizon" | "circuit" | "nebula" | "emerald" | "deepsky" | "solar" | "aurora"
   * Custom sections added to `customSections` automatically appear in the navbar too!
   */
  sections: {
    about: { enabled: true, navLabel: "About", bgTheme: "horizon" },
    skills: { enabled: true, navLabel: "Skills", bgTheme: "circuit" },
    projects: { enabled: true, navLabel: "Projects", bgTheme: "nebula" },
    experience: { enabled: true, navLabel: "Experience", bgTheme: "emerald" },
    astrophotography: { enabled: true, navLabel: "Astrophotography", bgTheme: "deepsky" },
    achievements: { enabled: true, navLabel: "Achievements", bgTheme: "solar" },
    contact: { enabled: true, navLabel: "Contact", bgTheme: "aurora" },
  },

  hero: {
    bgTheme: "cosmos",
    statusBadge: "Open to Internships & Junior Developer Roles",
    greeting: "Hello, I'm",
    name: "Saud Ibne Rashid Rohan",
    roles: [
      "CSE Student",
      "Python & Web Developer",
      "Hackathon National Finalist",
      "Astrophotographer & Visual Creator",
    ],
    summary:
      "CSE student at Varendra University who builds custom software whenever a problem needs solving — from offline-capable Bangla voice AI triage systems and desktop voice assistants to full-stack web apps. Beyond code, I capture the night sky and craft visual stories.",
    portrait: {
      src: "assets/images/profile.jpg",
      alt: "Portrait of Saud Ibne Rashid Rohan",
      caption: "Rajshahi, Bangladesh",
    },
    ctaPrimary: {
      label: "Explore Projects",
      href: "#projects",
    },
    ctaSecondary: {
      label: "Astrophotography",
      href: "#astrophotography",
    },
    highlights: [
      { value: "National Finalist", label: "AI Builders Congress '26" },
      { value: "5+", label: "Shipped & Active Builds" },
      { value: "4 Roles", label: "Engineering & Leadership" },
      { value: "2029", label: "B.Sc. CSE (Varendra Univ.)" },
    ],
  },

  about: {
    eyebrow: "01 / About Me",
    title: "Engineering software with purpose, framing stories through light",
    paragraphs: [
      "I am a Computer Science & Engineering undergraduate at Varendra University (expected graduation: June 2029) with a primary focus on Python, modern web technologies (TypeScript, React, Next.js, Firebase), and practical AI/ML workflows.",
      "Whether it is building store-and-forward offline health triage for low-bandwidth communities at a national hackathon, evaluating production AI model execution states at Craftly, or designing student-club platforms, I enjoy turning real constraints into working software.",
      "Outside software engineering, I am deeply drawn to photography, videography, video editing, and astrophotography — combining patience, technical precision, and post-processing craft under the night sky.",
    ],
    facts: [
      { label: "Location", value: "Rajshahi, Bangladesh" },
      { label: "University", value: "Varendra University (B.Sc. in CSE)" },
      { label: "Primary Stack", value: "Python, TypeScript, React, Next.js, Firebase" },
      { label: "Creative Tools", value: "Lightroom, Premiere Pro, Figma, CapCut" },
    ],
  },

  skills: {
    eyebrow: "02 / Technical Arsenal",
    title: "Tools & Technologies",
    subtitle:
      "Spanning backend systems, web engineering, AI/ML data & evaluation pipelines, hardware basics, and creative production.",
    groups: [
      {
        icon: "code",
        title: "Programming Languages",
        items: ["Python (Primary)", "C", "C++"],
      },
      {
        icon: "globe",
        title: "Web & Full-Stack",
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "Firebase",
        ],
      },
      {
        icon: "cpu",
        title: "AI & Data Engineering",
        items: [
          "AI/ML (Bangla Voice)",
          "Retrieval-Constrained AI",
          "AI Model Training",
          "Model Evaluation",
          "Data Annotation",
        ],
      },
      {
        icon: "camera",
        title: "Design, Photo & Video",
        items: [
          "Adobe Lightroom",
          "Premiere Pro",
          "Figma",
          "Canva",
          "CapCut",
          "Astrophotography",
        ],
      },
      {
        icon: "wrench",
        title: "Developer Tools",
        items: ["Git", "GitHub", "Vercel", "Structured Git Workflows"],
      },
      {
        icon: "chip",
        title: "Hardware & Embedded",
        items: ["Arduino", "ESP32 (Basic)"],
      },
    ],
  },

  projects: {
    eyebrow: "03 / Selected Work",
    title: "Software & AI Projects",
    subtitle:
      "Real-world applications, hackathon systems, and lab engineering builds.",
    categories: ["All", "AI / ML", "Web & Full-Stack", "Systems & Desktop"],
    items: [
      {
        title: "Outpost",
        role: "AI/ML Engineer · Hackathon Team Project",
        status: "National Finalist Build",
        category: "AI / ML",
        featured: true,
        summary:
          "Health triage application built for remote, low-bandwidth communities. Sorts symptoms into three actionable tiers: emergency (one-tap 999 dispatch), see a clinician today, or home care.",
        highlights: [
          "Built the database and backend featuring store-and-forward sync for unreliable connectivity.",
          "Implemented Bangla voice support powered by retrieval-constrained AI.",
        ],
        tech: ["Python", "AI/ML", "Bangla Voice", "Retrieval-Constrained AI", "Offline Sync"],
        links: {
          github: "https://github.com/iqbalhasanshanto-dev/outpost",
        },
      },
      {
        title: "Cognition AI",
        role: "Desktop Voice Assistant Developer",
        status: "In Progress",
        category: "AI / ML",
        featured: true,
        summary:
          "Voice-controlled desktop assistant engineered to execute everyday OS and productivity workflows directly via voice commands.",
        highlights: [
          "Supports opening applications, writing notes, web browsing, volume control, system shutdown, and sending WhatsApp messages.",
          "Combines Python automation with a modern TypeScript/React desktop interface.",
        ],
        tech: ["Python", "TypeScript", "React", "HTML", "CSS", "Voice Commands"],
        links: {},
      },
      {
        title: "OnCall",
        role: "UI Designer & Python Developer · CSE 2103 Lab",
        status: "Team Project",
        category: "Systems & Desktop",
        featured: false,
        summary:
          "Hospital queue-management system built at Varendra University featuring patient token generation and doctor-wise queue tracking.",
        highlights: [
          "Designed the user interface and built the application layer using HTML, Python, and batch scripting.",
          "Integrated with core queue data structures developed in C/C++ by teammates.",
        ],
        tech: ["Python", "HTML", "C / C++", "Batch Scripting", "UI Design"],
        links: {
          github: "https://github.com/Saud-Rashid/OnCall",
        },
      },
      {
        title: "Code Harbor Season 5 Portal",
        role: "Developer · Team Project",
        status: "Deployed on Vercel",
        category: "Web & Full-Stack",
        featured: false,
        summary:
          "Official registration website for Varendra University Programming Club's Code Harbor Season 5 contest with authentication, member directory, and an admin panel.",
        highlights: [
          "Engineered backend authentication, database flows, and admin tooling with Firebase and JavaScript.",
          "Deployed on Vercel in collaboration with a frontend teammate.",
        ],
        tech: ["Firebase", "JavaScript", "Auth", "Admin Panel", "Vercel"],
        links: {
          github: "https://github.com/Saud-Rashid/vupc-official-web",
        },
      },
      {
        title: "Roots POS",
        role: "Developer · Roots Rajshahi",
        status: "Production Tool",
        category: "Web & Full-Stack",
        featured: false,
        summary:
          "Web-based point-of-sale system tailored for Roots Rajshahi using Microsoft Excel as a lightweight, accessible data store.",
        highlights: [
          "Includes real-time inventory management and structured sales reporting.",
          "Built cleanly with HTML, CSS, and JavaScript for fast local operation.",
        ],
        tech: ["HTML", "CSS", "JavaScript", "Excel Data Store", "POS"],
        links: {
          github: "https://github.com/Saud-Rashid/roots-pos",
        },
      },
    ],
  },

  experience: {
    eyebrow: "04 / Experience",
    title: "Engineering, AI & Leadership",
    subtitle:
      "Roles across production AI evaluation, remote model training, club leadership, and digital media.",
    items: [
      {
        role: "Publicity & IT Secretary (Executive Member)",
        organization: "Varendra University Programming Club",
        period: "September 2026 – Present",
        type: "Leadership & Web",
        bullets: [
          "Lead event promotion and manage the club's online presence.",
          "Plan events and maintain the club website.",
          "Produced and edited promotional videos published on the department's and the university's official Facebook pages.",
        ],
        tags: ["Web Maintenance", "Event Strategy", "Video Production"],
      },
      {
        role: "Executive Officer",
        organization: "Craftly",
        period: "March 2026 – Present",
        type: "Software & AI Systems",
        bullets: [
          "Review code and evaluate model execution states to locate logic bugs and performance bottlenecks in production systems.",
          "Diagnose and fix issues in repositories for chatbot and image-processing models; assist with AI model training and evaluation via structured Git workflows.",
        ],
        tags: ["Code Review", "Model Debugging", "Chatbots", "Image Processing", "Git"],
      },
      {
        role: "AI Training Contractor (Remote)",
        organization: "Outlier.ai",
        period: "2025 – 2026",
        type: "Remote Contract",
        bullets: [
          "Completed 3–4 paid projects labeling and annotating text data for AI model training.",
          "Reviewed code quality and correctness as part of AI training tasks.",
        ],
        tags: ["AI Training", "Data Annotation", "Code Review"],
      },
      {
        role: "Marketing Head",
        organization: "Roots Rajshahi",
        period: "July 2025 – April 2026",
        type: "Creative & Growth",
        bullets: [
          "Managed Facebook and Instagram pages, planning content calendars and designing visual posts.",
        ],
        tags: ["Content Strategy", "Social Media", "Visual Design"],
      },
    ],
  },

  /**
   * ==========================================================================
   * ASTROPHOTOGRAPHY GALLERY
   * ==========================================================================
   * To add your real night-sky shots:
   * 1. Drop your .jpg/.png files into `portfolio/assets/astro/`
   * 2. Replace the sample entries below (or add new ones!) with `isSample: false`
   * 3. Update `gear`, `settings`, `location`, `date`, and `story`.
   * ==========================================================================
   */
  astrophotography: {
    eyebrow: "05 / Night Sky Archive",
    title: "Astrophotography",
    subtitle:
      "Capturing deep-sky objects, Milky Way cores, and lunar detail. Currently showing ready-to-replace template slots — drop your captures into assets/astro/ and update data/portfolio.js.",
    categories: ["All", "Milky Way", "Deep Sky", "Lunar & Planetary"],
    items: [
      {
        id: "astro-milkyway-slot",
        title: "Galactic Core Rising (Template Slot)",
        category: "Milky Way",
        image: "assets/astro/sample-milkyway.svg",
        isSample: true,
        date: "Add Capture Date",
        location: "Rajshahi / Dark Sky Site",
        gear: "Camera + Wide Fast Prime Lens",
        settings: {
          focalLength: "24mm",
          aperture: "f/1.8",
          shutter: "15s × 20 frames",
          iso: "ISO 3200",
        },
        story:
          "Sample template card for wide-field Milky Way frames. Replace the image path in data/portfolio.js with your own stacked Lightroom / Sequator photo.",
      },
      {
        id: "astro-nebula-slot",
        title: "Orion Emission Nebula (Template Slot)",
        category: "Deep Sky",
        image: "assets/astro/sample-nebula.svg",
        isSample: true,
        date: "Add Capture Date",
        location: "Backyard / Bortle Class",
        gear: "Telephoto Lens or Telescope + Tracker",
        settings: {
          focalLength: "300mm",
          aperture: "f/4",
          shutter: "60s × 45 subs",
          iso: "ISO 1600",
        },
        story:
          "Sample template card for deep-sky nebulae and galaxies. Click any card to open the full-screen Lightbox with complete EXIF metadata.",
      },
      {
        id: "astro-lunar-slot",
        title: "Waxing Gibbous Terminator (Template Slot)",
        category: "Lunar & Planetary",
        image: "assets/astro/sample-lunar.svg",
        isSample: true,
        date: "Add Capture Date",
        location: "Rajshahi, Bangladesh",
        gear: "Telephoto / Telescope + Tripod",
        settings: {
          focalLength: "600mm",
          aperture: "f/8",
          shutter: "1/250s",
          iso: "ISO 200",
        },
        story:
          "Sample template card for lunar craters and planetary sessions. Add as many shots as you like — filters and lightbox update automatically.",
      },
    ],
  },

  achievements: {
    eyebrow: "06 / Milestones & Education",
    title: "Achievements, Events & Education",
    education: {
      institution: "Varendra University",
      degree: "B.Sc. in Computer Science & Engineering",
      period: "Expected Graduation: June 2029",
      location: "Rajshahi, Bangladesh",
      note: "Active in competitive programming, VUPC executive leadership, and applied AI/ML projects.",
    },
    items: [
      {
        badge: "National Finalist",
        title: "International AI Builders Congress 2026",
        place: "Daffodil International University",
        detail:
          "Competed as AI/ML Engineer on Team Outpost, building offline-resilient Bangla voice health triage.",
      },
      {
        badge: "Contest & Volunteer",
        title: "Code Harbor Season 4 & Season 5",
        place: "Varendra University Programming Club (VUPC)",
        detail:
          "Competed in both Season 4 and Season 5 competitive programming contests; also served as a Season 5 volunteer and co-built the registration portal.",
      },
      {
        badge: "Technical Session",
        title: "1st Bangladesh Formula Student & Automotive Engineering Summit 2026",
        place: "Military Institute of Science and Technology (MIST)",
        detail: "Attended technical sessions exploring automotive systems and engineering.",
      },
      {
        badge: "Conference",
        title: "2nd Undergraduate Conference on Intelligent Computing and Systems 2026",
        place: "Participant",
        detail: "Engaged with undergraduate research across intelligent computing and software systems.",
      },
    ],
  },

  /**
   * ==========================================================================
   * EXTENSIBLE CUSTOM SECTIONS (FOR FUTURE ADDITIONS!)
   * ==========================================================================
   * Add ANY new section here without touching HTML or JS!
   *
   * Supported `layout` types:
   *   - "cards"    : Grid of cards with title, badge, description, tags, and link
   *   - "gallery"  : Image cards that automatically work with the Lightbox modal
   *   - "list"     : Clean bulleted/structured list (great for certifications, coursework, reading)
   *   - "richtext" : Paragraph block with optional CTA link (great for announcements or blog intro)
   *
   * Set `enabled: true` on any section below (or copy-paste a block) to publish it live!
   * ==========================================================================
   */
  customSections: [
    {
      id: "videography",
      enabled: false, // <-- Change to `true` whenever you want to publish a Videography & Editing section!
      navLabel: "Videography",
      bgTheme: "nebula",
      eyebrow: "07 / Motion & Editing",
      title: "Videography & Promotional Reels",
      subtitle: "Visual storytelling, event promos, and color-graded edits crafted in Premiere Pro & CapCut.",
      layout: "cards",
      items: [
        {
          badge: "Promotional Video",
          title: "VUPC Event Highlights",
          description:
            "Edited and published promotional reels for Varendra University Programming Club across department and university social channels.",
          tags: ["Premiere Pro", "Color Grading", "Motion Cuts"],
          linkLabel: "Watch Reel",
          linkUrl: "#",
        },
      ],
    },
    {
      id: "certifications",
      enabled: false, // <-- Change to `true` whenever you want to list certificates or research notes!
      navLabel: "Notes",
      bgTheme: "circuit",
      eyebrow: "08 / Learning Log",
      title: "Certifications & Field Notes",
      subtitle: "Courses, technical write-ups, and astrophotography processing guides.",
      layout: "list",
      items: [
        {
          title: "Retrieval-Constrained Bangla Voice AI Notes",
          meta: "AI/ML Engineering",
          description: "Lessons learned from designing offline-first triage workflows under low bandwidth.",
        },
      ],
    },
  ],

  contact: {
    eyebrow: "07 / Get In Touch",
    title: "Let's Build Something Meaningful",
    subtitle:
      "Open to software engineering internships, Python/web freelance projects, AI collaborations, and astrophotography conversations.",
    email: "saudibnerashidrohan.dev@gmail.com",
    phone: "+880 1646-596523",
    location: "Rajshahi, Bangladesh",
    socials: [
      {
        label: "GitHub",
        handle: "github.com/Saud-Rashid",
        url: "https://github.com/Saud-Rashid",
      },
      {
        label: "LinkedIn",
        handle: "Saud Ibne Rashid Rohan",
        url: "https://www.linkedin.com/in/saud-ibne-rashid-rohan-233825252",
      },
      {
        label: "Email",
        handle: "saudibnerashidrohan.dev@gmail.com",
        url: "mailto:saudibnerashidrohan.dev@gmail.com",
      },
    ],
  },
};
