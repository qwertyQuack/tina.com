/* ═══════════════════════════════════════════════
   YOUR WORK — edit this one file to add/change projects.
   Each entry = one folder in the Catalogue + one project page
   (project.html?look=01, ?look=02 …).
   intro = the paragraphs on the project page. Looks without a case write-up
   (situation / metrics …) simply skip that section.
   HTML like <i>…</i> is allowed for italic swaps.
   Images: put files in assets/img/ and set cover: "assets/img/xyz.jpg"
   ═══════════════════════════════════════════════ */

window.LOOKS = [
  {
    id: "01",
    code: "CODE_001 // STRATEGY",
    name: "Case <i>Competitions</i>",
    big: "Ca<i>s</i>es",
    year: "2025—",
    desc: "Complex problems, commercial hypotheses, and recommendations built under the clock.",
    stamp: "Strategy",
    sheet: "Hypothesis <i>first.</i>",
    lines: ["<b>Decks</b> — Ten and counting", "<b>Industries</b> — Financial services, retail, healthcare", "<b>Method</b> — Research · Analysis · Storytelling"],
    note: "← every deck starts as a blank slide",
    c: "#A8875E", fg: "#141414", img: "linear-gradient(135deg,#7a5c3a,#d6bf98)",
    cover: "assets/img/how-i-work/case-comp-first-place.jpg",
    intro: [
      "Case competitions are where my curiosity, competitiveness, and love of structured problem-solving converge. I've explored commercial challenges across industries, including financial services, retail, consumer goods, and healthcare, developing recommendations through market research, quantitative analysis, and collaborative problem-solving.",
      "Beyond arriving at the answer, I enjoy the challenge of communicating it clearly and persuasively."
    ],

    // project page
    role: "",
    team: "Solo and in teams of four",
    timeline: "",
    tools: "Research · Analysis · Storytelling",
    situation: "I'm a business student who can't pick just one industry, so I found the format that lets me try them all. Case competitions hand you a real company, a real problem and a deadline, and ask what you'd do.",
    complication: "In a few days I go from knowing nothing about apprenticeships, rehab hospitals or low-alcohol beer to defending a recommendation in front of judges. It's equal parts research sprint, team sport and very late nights.",
    resolution: "I love them for three reasons: I get to explore industries I'd never otherwise touch, I meet really cool people (teammates, judges and the other teams), and I have a completely legitimate excuse to order food on UberEats.",
    impact: "Ten decks later, I've worked on fashion retail, insurance, healthcare, construction, venture capital and more. Every deck is below, each with the problem, what we recommended and what I learned.",
    metrics: [{ v: "10", l: "Decks and counting" }, { v: "9", l: "Industries explored" }, { v: "∞", l: "UberEats orders" }],
    margin: ["", ""],
    metricNote: "↑ the most important number",

    // slides shown in "In brief": first two pinned on the left page, the rest in the strip below
    exhibits: [
      { src: "assets/img/look-01-uniqlo-patches.jpg", cap: "Uniqlo: UHere Patches" },
      { src: "assets/img/look-01-definity-journey.jpg", cap: "Definity: the crumbling step" },
      { src: "assets/img/look-01-definity-summary.jpg", cap: "Definity: executive summary" },
      { src: "assets/img/look-01-lbo-returns.jpg", cap: "Encompass: returns analysis" },
      { src: "assets/img/look-01-ledcor-summary.jpg", cap: "Ledcor: executive summary" }
    ],
    // team photos, shown as prints under the introduction
    photos: [
      { src: "assets/img/team-catalyze.jpg", cap: "Catalyze 2025: first place with Team 11" },
      { src: "assets/img/team-unicef-madegood.jpg", cap: "UNICEF x MadeGood x WEB 2026: first place" }
    ],
    decks: true // the shelf reads assets/js/decks.js
  },
  {
    id: "02",
    code: "CODE_002 // EDITORIAL",
    name: "R'<i>ATELIER</i>",
    big: "R'<i>AT</i>ELIER",
    year: "2022—",
    desc: "An exploration of the systems, stories, and ethics behind what we wear.",
    stamp: "Editorial",
    sheet: "An independent <i>fashion publication.</i>",
    lines: ["<b>Role</b> — Co-founder & Editor-in-Chief", "<b>Focus</b> — Fashion, culture, commerce, ethics", "<b>Read</b> — ratelier.org"],
    note: "Lagerfeld's Ladies →",
    c: "#141414", fg: "#EFEBE3", img: "linear-gradient(160deg,#2b2b2b,#9a9a92)",
    cover: "assets/img/ratelier/look-02-runway.jpg",
    coverPos: "50% 45%",
    link: { href: "#lib-h", label: "Read R'ATELIER", local: true },
    intro: [
      "I founded R'ATELIER to explore the relationship between fashion, culture, commerce, and responsibility. What began as an interest in the ethical implications of the fashion industry evolved into an independent publication and a lesson in building something from the ground up.",
      "Through research, editorial direction, visual storytelling, and team leadership, R'ATELIER became a space for examining the questions that exist beneath the surface of the clothes we wear."
    ],
    role: "Co-founder & Editor-in-Chief", team: "", timeline: "2022 — present", tools: "Research · Editorial direction · Design",
    library: true // the bookshelf reads assets/js/articles.js
  },
  {
    id: "03",
    code: "CODE_003 // THE PRODUCT STUDIO",
    name: "The Product <i>Studio</i>",
    big: "Stu<i>d</i>io",
    year: "Ongoing",
    desc: "Beauty, fashion, and the business and psychology behind what we choose to buy.",
    stamp: "Ongoing",
    sheet: "Beyond <i>the packaging.</i>",
    lines: ["<b>Beauty</b> — Brand & consumer explorations", "<b>Fashion</b> — Retail & brand strategy", "<b>Status</b> — An ongoing exploration"],
    note: "← where aesthetics meet commerce",
    c: "#C9B9A6", fg: "#141414", img: "linear-gradient(135deg,#b98c80,#efd8cc)",
    cover: "assets/img/how-i-work/flow-of-voice-cover.jpg", coverFit: "phone",
    // product demos: each opens with the question behind it (q), then the brief and the screen recording
    demos: [{ q: "Does music shape our mood, or does our mood shape the music we seek?", src: "assets/video/flow-of-voice-demo.mp4", poster: "assets/img/how-i-work/flow-of-voice-cover.jpg", title: "Flow <i>of</i> Voice", cap: "Product demo, screen recording" }],
    intro: [
      "My interest in beauty extends beyond the products themselves. I'm fascinated by formulation, brand identity, consumer perception, and the seemingly intangible qualities that make certain products desirable.",
      "I've also long been drawn to fashion as both a form of expression and a complex commercial ecosystem. I'm interested in how brands develop distinctive identities, navigate changing consumer preferences, and balance creative integrity with commercial realities.",
      "This is an ongoing collection of independent explorations into both industries, from product positioning and consumer trends to the commercial strategies behind the brands that capture our attention."
    ],
    role: "", team: "", timeline: "Ongoing", tools: "Research · Observation · Brand analysis"
  },
  {
    id: "04",
    code: "CODE_004 // PERSONAL",
    name: "Out of <i>Curiosity</i>",
    big: "Af<i>t</i>er <span class='script'>h</span>ours",
    year: "Always",
    desc: "The things I do when nobody is grading, evaluating, or paying me.",
    stamp: "Personal",
    sheet: "Not everything needs <i>a business case.</i>",
    lines: ["<b>Kitchen</b> — Recipes and experiments", "<b>Off hours</b> — Sketching, volleyball, museums", "<b>Ongoing</b> — Toronto's best baguette"],
    note: "the baguette search continues ↗",
    c: "#6B2A2A", fg: "#EFEBE3", img: "linear-gradient(160deg,#3a1a1a,#c49a7a)",
    cover: "assets/img/how-i-work/sunset-swim.jpg",
    intro: [
      "Not everything needs a business case.",
      "Outside of my professional interests, I'm an enthusiastic home cook, recreational artist, volleyball player, fashion enthusiast, and unapologetically curious museum visitor. I enjoy collecting fragrances, exploring art history, experimenting with recipes, and finding beauty in seemingly ordinary things.",
      "I'm also perpetually searching for Toronto's best baguette. Consider this section a collection of the things that make life interesting."
    ],
    role: "", team: "", timeline: "Always", tools: "Kitchen · Sketchbook · Museum pass",
    // the scrapbook: each page is a messy collage over mixed-media doodles.
    // Items are [photo, caption, look, width in 12ths, crop]. look: print, torn, kraft, bare. crop: aspect ratio, or "" to keep the photo's own.
    scrapbook: [
      { page: "Seats, stages & runways", note: "front row, back row, nosebleeds: all count", doodle: "stage", items: [
        ["orchestra", "Yuja Wang plays Rachmaninoff", "print", 3, "4/5"], ["ballet-bows", "The Nutcracker, curtain call", "torn", 3, "1/1"],
        ["runway-marigold", "front row, marigold moment", "bare", 4, "16/10"], ["concert-ember", "The Weeknd, lights down", "kraft", 2, "2/3"],
        ["runway-wings", "pink organza wings", "print", 2, ""], ["concert-stage", "Don Toliver, a sea of phone lights", "torn", 3, "5/4"] ] },
      { page: "Outside", note: "Iceland → Dover → Japan → home", doodle: "outside", items: [
        ["ridge-trail", "Landmannalaugar, Iceland: the trail kept going", "print", 3, "3/4"], ["valley-lake", "worth the climb", "bare", 2, "1/1"],
        ["white-cliffs", "the white cliffs of Dover", "torn", 3, "4/3"], ["snow-ridge", "top of the run, Hakuba, Japan", "kraft", 3, "2/3"],
        ["volleyball", "tournament day", "bare", 2, "4/5"], ["pressed-flower", "pressed and kept", "pressed", 2, ""], ["golf-autumn", "a fall round at Cherry Downs", "print", 3, "16/10"] ] },
      { page: "Wandering", note: "museums, tunnels, the Seine", doodle: "wander", items: [
        ["gallery", "the paintings vs. the phones", "print", 4, "3/2"], ["catacombs", "the catacombs, Paris", "kraft", 2, "3/5"],
        ["sketchbook", "sketching along the Seine", "torn", 3, "1/1"], ["anatomy-sketch", "pen study, neck muscles", "bare", 2, "4/5"],
        ["general-assembly", "the UN General Assembly hall", "print", 2, ""] ] },
      { page: "Kitchen & table", note: "eat first, photograph second (usually)", doodle: "table", items: [
        ["charcuterie", "assembled with care", "print", 4, ""], ["radish-toast", "radish toast, peppered", "torn", 3, "1/1"],
        ["oysters", "oysters, mignonette on the side", "bare", 2, "3/4"], ["kitchen-line", "the line at Linh Cafe", "kraft", 3, "5/4"],
        ["melon", "a melon, proudly displayed", "print", 2, "2/3"], ["the-pass", "the pass at The Lunch Lady", "print", 4, "4/5"],
        ["receipt", "egg coffee and bún riêu, kept", "bare", 3, "3/4"] ] },
      { page: "Friends, cats & me", note: "the good stuff", doodle: "me", items: [
        ["nscc-booth-1", "NSCC 2026, photo booth round one", "print", 5, ""], ["nscc-booth-2", "…and round two", "bare", 4, ""],
        ["tabby-and-me", "me and the boss", "print", 4, "4/3"], ["guitar", "my Fender Stratocaster", "torn", 3, "4/5"],
        ["word-game", "BLOOPING, 68 points", "bare", 2, ""], ["ginger-cat", "a friend I made", "kraft", 2, "1/1"], ["selfie-trail", "golden hour walk", "print", 3, "16/10"] ] }
    ]
  }
];
