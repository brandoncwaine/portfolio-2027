export const site = {
  name: "Brandon Waine",
  url: "https://brandonwaine.com",
  role: "Designer and developer",
  jobTitle: "Ecommerce Developer",
  location: { city: "London", country: "United Kingdom", countryCode: "GB" },
  intro:
    "Developer building high converting features for medium to large scale ecommerce brands.",
  email: "brandonwaine@outlook.com",

  // Set active: false to hide the pill entirely.
  status: {
    active: true,
    prefix: "Currently working at",
    org: "54 Bit Studios",
    href: "",
  },
  links: [
    {
      label: "Email",
      value: "brandonwaine@outlook.com",
      href: "mailto:brandonwaine@outlook.com",
    },
    {
      label: "GitHub",
      value: "@brandoncwaine",
      href: "https://github.com/brandoncwaine",
    },
    {
      label: "LinkedIn",
      value: "/in/brandonwaine",
      href: "https://www.linkedin.com/in/brandonwaine",
    },
    {
      label: "Instagram",
      value: "@brandonwaine",
      href: "https://www.instagram.com/brandonwaine",
    },
  ],
};

/* Each project becomes a case study page at /projects/<slug>.
   Order matters — the homepage shows the first three.

   slug     the URL, so keep it lowercase and hyphenated
   live     optional; renders a "Visit site" button when set
   sections each one is a heading with paragraphs, and an optional list */
export const projects = [
  {
    slug: "component-library",
    title: "Component Library",
    blurb:
      "An internal component library for 54 Bit Studios that anyone on the team can publish to, with an MCP server so coding agents build against our own patterns.",
    year: "2026",
    role: "Design and build",
    at: "54 Bit Studios",
    live: "",
    video: "/media/component-library.mp4",
    poster: "/media/component-library-poster.webp",
    gallery: [
      { src: "component-library/search-drawer-preview.png", alt: "Component library page for the Search Drawer component, showing a live preview with predictive search results", caption: "Every component has a live preview with desktop and mobile views." },
      { src: "component-library/command-search.png", alt: "Command palette searching the library for 'pro', listing Product Grid Item, Free Shipping Bar and Search Drawer", caption: "Command-K search across every component." },
      { src: "component-library/connect-to-claude.png", alt: "Connect to Claude dialog with the command to add the library as an MCP server in Claude Code", caption: "One command connects the library to Claude Code, gated by GitHub org membership." },
      { src: "component-library/component-code.png", alt: "Tabbed code viewer showing the Search Drawer's Liquid snippet with a copy button", caption: "Copy-ready Liquid, CSS and Alpine.js for each component." },
      { src: "component-library/component-properties.png", alt: "Properties table and do and don't best practices for the Single Image component", caption: "Documented properties, with do and don't guidance." },
      { src: "component-library/best-practices.png", alt: "Best Practices guide covering philosophy, CSS strategy, accessibility and Alpine.js conventions", caption: "House conventions for Shopify theme code, which agents read through the MCP server." },
      { src: "component-library/overview.png", alt: "Component library overview listing nine reusable Shopify components by category", caption: "Nine Shopify components, grouped by where they live in a theme." },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Every new build started by rewriting components we had already written. The same accordion, the same product card, the same form field — solved well once, then solved again slightly differently on the next project.",
          "Coding agents made it sharper. They are fast, but left alone they invent their own patterns, so the output looks like nobody on the team wrote it.",
        ],
      },
      {
        heading: "What it is",
        body: [
          "A component library anyone on the team can publish to. Closer in spirit to Tailwind UI than to a locked-down design system: you find the component you need, see how it is built, and take it.",
          "Keeping uploads open matters. A library only one person can add to stops reflecting how the team actually works within a month.",
        ],
      },
      {
        heading: "The MCP server",
        body: [
          "The library exposes an MCP server, so coding agents can read the components directly rather than guessing.",
          "The result is that generated code arrives already shaped like our code — our components, our conventions, our accessibility defaults — instead of something generic that has to be rewritten by hand.",
        ],
      },
    ],
  },
  {
    slug: "fernpal",
    title: "Fernpal",
    blurb:
      "A chat app where your houseplants text you. Each plant has its own AI personality, reminds you when it's thirsty and answers care questions in character.",
    year: "2026",
    role: "Design and build",
    at: "Personal",
    live: "",
    video: "/media/fernpal.mp4",
    poster: "/media/fernpal-poster.webp",
    gallery: [
      { src: "fernpal/chats.png", alt: "Three phone screens: the chat list with Fernando marked thirsty, Fernando asking for water, and Fernando thanking the owner after the 'I watered you' button is tapped", caption: "Your plants live in a chat list. When one gets thirsty it texts you, and thanks you once it's watered." },
      { src: "fernpal/personality.png", alt: "A chat with Monty the monstera written as a dramatic diva, next to Monty's profile showing watering schedule, species and personality", caption: "Every plant has its own personality, and a profile with its watering schedule and care notes." },
      { src: "fernpal/add-plant.png", alt: "Adding a plant: picking the species from a photo grid, choosing how often it needs water, and choosing one of six personalities", caption: "Adding a plant: pick the species or identify it from a photo, set the watering, choose a personality." },
      { src: "fernpal/meet.png", alt: "Naming the plant with suggested names, then a 'Meet Monty!' screen with its species, watering and personality", caption: "Name it, and it introduces itself in character." },
    ],
    sections: [
      {
        heading: "The idea",
        body: [
          "Plant care apps tend to be spreadsheets with a watering can icon. You get a notification that says \"Water Monstera\", you swipe it away, and the plant dies anyway.",
          "Fernpal turns it around: the plant messages you itself. Your monstera might be a diva, your cactus a grump, your basil an excitable puppy. A reminder from a character is much harder to ignore than a to-do item.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "It looks like a messaging app. A chat list shows every plant, with unread badges, \"typing…\" and a thirsty indicator, and each chat is a conversation with one plant.",
        ],
        list: [
          "An add-a-plant flow: pick a look, a name, a species and a personality, with a suggested watering schedule",
          "Identify a plant from a photo, matched against the species list",
          "Send your plant a photo and it replies about its own leaves, soil and health",
          "Six personalities: diva, grump, zen, puppy, bard and surfer",
        ],
      },
      {
        heading: "Reminders written in character",
        body: [
          "When you water a plant, Claude writes its next reminder in advance, in character, as if it is already due. That text is scheduled as a local notification, moved to 9am if it would land overnight, and posted into the chat when you next open the app, so the notification and the conversation always match.",
          "If a plant stays thirsty it nudges again, at most every 12 hours.",
        ],
      },
      {
        heading: "Under the hood",
        body: [
          "The app is built with Expo and React Native, with plants and chats stored on the device. A small Node server on Railway talks to Claude, so the API key never ships in the app, and it checks an app key and rate-limits each IP before anything reaches the model.",
          "Replies use Claude Haiku at low effort, which works out at about a fiftieth of a penny per message and is plenty for short, in-character texts.",
        ],
      },
    ],
  },
  {
    slug: "ai-drive-thru",
    title: "AI-Powered Drive-Thru",
    blurb:
      "Combining hospitality experience with AI to streamline coffee shop drive-thru operations.",
    year: "2024",
    role: "Solo project",
    at: "Personal",
    live: "",
    sections: [
      {
        heading: "Background",
        body: [
          "I spent a long stretch working in hospitality, serving coffee and keeping the line moving. It is fast, social work, and it gives you a very concrete sense of where the minutes go.",
          "This project came directly out of that — not from looking for a problem to apply AI to, but from already knowing which parts of a drive-thru shift are worth fixing.",
        ],
      },
      {
        heading: "The aim",
        body: [
          "The aim was to use technology to take pressure off the operation without taking the person out of it.",
        ],
        list: [
          "Streamline drive-thru operations",
          "Reduce wait times",
          "Improve order accuracy",
          "Support staff during peak hours",
        ],
      },
      {
        heading: "Hospitality meets technology",
        body: [
          "The interesting constraint was keeping the human part intact. The best drive-thrus are quick because the staff are good at it, not in spite of them — so the software had to make the job easier rather than replace the judgement in it.",
        ],
      },
    ],
  },
  {
    slug: "buccs-life-hackathon",
    title: "BUCCS Life Hackathon",
    blurb:
      "Winner of Bournemouth University's BUCCS Life Hackathon, built solo in June 2024.",
    year: "2024",
    role: "Solo project",
    at: "Bournemouth University",
    live: "",
    sections: [
      {
        heading: "The brief",
        body: [
          "The hackathon was themed around life hacks: build software that solves an everyday problem. I entered as a solo team.",
        ],
      },
      {
        heading: "Working alone",
        body: [
          "A solo entry means every decision is yours, which is freeing right up until the point it is not.",
        ],
        list: [
          "Full ownership of design and engineering",
          "Managing time across each phase of the build",
          "Making technical calls without a second opinion",
          "Shipping something finished, not something half-built, by the deadline",
        ],
      },
      {
        heading: "The result",
        body: [
          "I won. More usefully, it taught me how much you can actually get done in a fixed window if you decide what to cut early rather than late.",
        ],
      },
    ],
  },
  {
    slug: "bu-sustainability-platform",
    title: "BU Sustainability Platform",
    blurb:
      "An educational platform built for Bournemouth University's sustainability team during a hackathon in March 2024.",
    year: "2024",
    role: "Team of four",
    at: "Bournemouth University",
    live: "",
    sections: [
      {
        heading: "The project",
        body: [
          "Four of us built an educational platform for the university's sustainability team, aimed at promoting environmental awareness and more sustainable habits on campus.",
        ],
      },
      {
        heading: "Goals",
        body: [
          "The hackathon window was short, so the scope had to be honest about that.",
        ],
        list: [
          "Make the material engaging rather than worthy",
          "Support the university's existing environmental work",
          "Ship a working prototype inside the deadline",
        ],
      },
      {
        heading: "What I took from it",
        body: [
          "Most of the lessons were about coordination rather than code — splitting work so four people could move at once without standing on each other, and agreeing early on what was not going to make it in.",
        ],
      },
    ],
  },
];
