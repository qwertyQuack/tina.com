/* ═══════════════════════════════════════════════
   YOUR WORK — edit this one file to add/change projects.
   Each entry = one folder in the Catalogue + one project page
   (project.html?look=01, ?look=02 …).
   Text in [brackets] is placeholder: replace with your real content.
   HTML like <i>…</i> is allowed for italic swaps.
   Images: put files in assets/img/ and set cover: "assets/img/xyz.jpg"
   ═══════════════════════════════════════════════ */

window.LOOKS = [
  {
    id: "01",
    code: "CODE_001 // STRATEGY",
    name: "Case <i>Competition</i> Decks",
    big: "Ca<i>s</i>es",
    year: "2025",
    desc: "Market entry, growth & turnaround cases built under the clock.",
    stamp: "Confidential",
    sheet: "Hypothesis <i>first.</i>",
    lines: ["<b>Format</b> — [Competition name], [placement]", "<b>Role</b> — [Your role on the team]", "<b>Question</b> — [The client problem in one line]"],
    note: "← [the insight that won it]",
    c: "#A8875E", fg: "#141414", img: "linear-gradient(135deg,#7a5c3a,#d6bf98)",
    cover: "",

    // project page
    role: "[Team lead / Analyst]",
    team: "[4 people]",
    timeline: "[48 hours]",
    tools: "[Excel · PowerPoint · Survey design]",
    situation: "I'm a business student who can't pick just one industry, so I found the format that lets me try them all. Case competitions hand you a real company, a real problem and a deadline, and ask what you'd do.",
    complication: "In a few days I go from knowing nothing about apprenticeships, rehab hospitals or low-alcohol beer to defending a recommendation in front of judges. It's equal parts research sprint, team sport and very late nights.",
    resolution: "I love them for three reasons: I get to explore industries I'd never otherwise touch, I meet really cool people (teammates, judges and the other teams), and I have a completely legitimate excuse to order food on UberEats.",
    impact: "Ten decks later, I've worked on fashion retail, insurance, healthcare, construction, venture capital and more. Every deck is below, each with the problem, what we recommended and what I learned.",
    metrics: [{ v: "10", l: "Decks and counting" }, { v: "9", l: "Industries explored" }, { v: "∞", l: "UberEats orders" }],
    margin: ["← every deck starts as a blank slide", "the most important number ↑"],

    // slides shown in "In brief": first two pinned on the left page, the rest in the strip below
    exhibits: [
      { src: "assets/img/look-01-uniqlo-patches.jpg", cap: "Uniqlo: UHere Patches" },
      { src: "assets/img/look-01-definity-journey.jpg", cap: "Definity: the crumbling step" },
      { src: "assets/img/look-01-definity-summary.jpg", cap: "Definity: executive summary" },
      { src: "assets/img/look-01-lbo-returns.jpg", cap: "Encompass: returns analysis" },
      { src: "assets/img/look-01-ledcor-summary.jpg", cap: "Ledcor: executive summary" }
    ],
    decks: true // the shelf reads assets/js/decks.js
  },
  {
    id: "02",
    code: "CODE_002 // EDITORIAL",
    name: "R'<i>ATELIER</i>",
    big: "R'<i>At</i>elier",
    year: "2024—",
    desc: "A publication on fashion ethics: who makes our clothes, and at what cost.",
    stamp: "In print",
    sheet: "Fashion, <i>examined.</i>",
    lines: ["<b>Role</b> — [Founder / Editor-in-chief]", "<b>Issues</b> — [No. of issues / articles]", "<b>Reach</b> — [Readers, contributors, partners]"],
    note: "[favourite story] →",
    c: "#141414", fg: "#EFEBE3", img: "linear-gradient(160deg,#2b2b2b,#9a9a92)",
    cover: "",

    role: "[Founder / Editor-in-chief]",
    team: "[No. of writers / editors]",
    timeline: "[2024 — present]",
    tools: "[Editorial · Layout · Social]",
    situation: "[Why R'ATELIER exists. The gap you saw in how fashion ethics is talked about.]",
    complication: "[What was hard about building it: audience, sourcing stories, staying rigorous and still beautiful.]",
    resolution: "[How you shaped the publication: editorial pillars, format, the voice.]",
    impact: "[Readership, contributors, partnerships, a piece you're proud of.]",
    metrics: [{ v: "[00]", l: "[Issues published]" }, { v: "[0k]", l: "[Readers]" }, { v: "[00]", l: "[Contributors]" }],
    margin: ["← [read this one first]", "[a line from a reader] ↗"]
  },
  {
    id: "03",
    code: "CODE_003 // BEAUTY",
    name: "Brand <i>Teardown</i>",
    big: "Be<i>au</i>ty",
    year: "[Year]",
    desc: "[A beauty brand or category, and the strategic question you took on.]",
    stamp: "Draft",
    sheet: "The <i>shelf</i> test.",
    lines: ["<b>Brand</b> — [Brand / category]", "<b>Lens</b> — [Positioning, pricing, channel…]", "<b>Takeaway</b> — [One-line recommendation]"],
    note: "← [what surprised you]",
    c: "#C9B9A6", fg: "#141414", img: "linear-gradient(135deg,#b98c80,#efd8cc)",
    cover: "",

    role: "[Independent analysis]", team: "[Solo]", timeline: "[3 weeks]", tools: "[Category data · Store visits]",
    situation: "[The brand and where it sits in the category.]",
    complication: "[The strategic question.]",
    resolution: "[Your recommendation.]",
    impact: "[What you learned / where it was shared.]",
    metrics: [{ v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }],
    margin: ["← [note]", "[note] ↑"]
  },
  {
    id: "04",
    code: "CODE_004 // FASHION",
    name: "Retail <i>Strategy</i>",
    big: "Fa<i>sh</i>ion",
    year: "[Year]",
    desc: "[A fashion business problem: retail, resale, a collection's commercial logic.]",
    stamp: "Look 04",
    sheet: "Taste, <i>quantified.</i>",
    lines: ["<b>Brief</b> — [What you set out to answer]", "<b>Method</b> — [Data, interviews, store visits]", "<b>Result</b> — [Metric or outcome]"],
    note: "[key number] ↑",
    c: "#6E6B58", fg: "#EFEBE3", img: "linear-gradient(150deg,#3f4a3a,#b7b59c)",
    cover: "",

    role: "[Role]", team: "[Team]", timeline: "[Timeline]", tools: "[Tools]",
    situation: "[Situation.]", complication: "[Complication.]", resolution: "[Resolution.]", impact: "[Impact.]",
    metrics: [{ v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }],
    margin: ["← [note]", "[note] ↑"]
  },
  {
    id: "05",
    code: "CODE_005 // VENTURES",
    name: "Clubs <i>&amp;</i> Leadership",
    big: "Ven<i>t</i>ures",
    year: "[Year]",
    desc: "[Organisations you've led or built, and what changed because of you.]",
    stamp: "Ongoing",
    sheet: "Built, <i>not</i> joined.",
    lines: ["<b>Org</b> — [Club / venture]", "<b>Role</b> — [Title]", "<b>Impact</b> — [Members, revenue, events]"],
    note: "← [proudest moment]",
    c: "#8A877F", fg: "#141414", img: "linear-gradient(135deg,#55534d,#cfccc4)",
    cover: "",

    role: "[Title]", team: "[Team size]", timeline: "[Years]", tools: "[Leadership · Ops · Events]",
    situation: "[Situation.]", complication: "[Complication.]", resolution: "[Resolution.]", impact: "[Impact.]",
    metrics: [{ v: "[0]", l: "[Members]" }, { v: "[0]", l: "[Events]" }, { v: "[0]", l: "[Raised]" }],
    margin: ["← [note]", "[note] ↑"]
  },
  {
    id: "06",
    code: "CODE_006 // AFTER HOURS",
    name: "Side <i>Interests</i>",
    big: "Af<i>t</i>er <span class='script'>h</span>ours",
    year: "Always",
    desc: "[Photography, styling, writing: the things you do when no one's grading.]",
    stamp: "Personal",
    sheet: "Off <i>the clock.</i>",
    lines: ["<b>Medium</b> — [Photography / styling / …]", "<b>Why</b> — [What it teaches you]", "<b>See</b> — [Link or series name]"],
    note: "[a favourite frame] ↗",
    c: "#6B2A2A", fg: "#EFEBE3", img: "linear-gradient(160deg,#3a1a1a,#c49a7a)",
    cover: "",

    role: "[Just me]", team: "—", timeline: "[Ongoing]", tools: "[Camera · Notebook]",
    situation: "[What you make.]", complication: "[Why it matters to you.]", resolution: "[A few favourite pieces.]", impact: "[How it feeds your other work.]",
    metrics: [{ v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }, { v: "[0]", l: "[Metric]" }],
    margin: ["← [note]", "[note] ↑"]
  }
];
