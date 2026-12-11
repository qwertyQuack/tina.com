/* ─────────────────────────────────────────────────────────────
   DECKS: one entry per case competition deck.
   Each deck gets its own page: deck.html?d=<id>
   Files: assets/decks/<id>.pdf, cover: assets/decks/covers/<id>.jpg

   problem / rec / pillars / metrics are drafted from the decks themselves.
   learned and role are yours to write: replace the [bracketed] text.
   ───────────────────────────────────────────────────────────── */
window.DECKS = [
  {
    id: "invested-in-inclusion-wah",
    t: "Definity: <i>Cracking the Code</i>",
    full: "Cracking the Code: Opening the Door to Equitable Advancement",
    co: "Invested in Inclusion Case Competition", year: "2026", note: "Definity case", team: "WAH Advisory",
    with: "Cindy Chen, Max Bratch Dohle, Erick Yang", role: "[Your role]", p: 94,
    problem: "Definity's people feel they belong, but they can't see a path up. Only 43 of 150 eligible employees got stretch work, and just 17 were promoted last year. Stretch opportunities moved through managers' personal networks, so newer and underrepresented staff stayed invisible. How could Definity make career development transparent and accessible for its Ontario teams, with $400K and four hours a month per manager?",
    rec: "Two linked fixes that turn belonging into promotion.",
    pillars: [
      ["Decode the Path", "Show what each promotion needs, and track progress against it every quarter."],
      ["Unlock the Opportunity", "An open, fair way for anyone to apply for stretch work, instead of waiting to be tapped by a manager's network."]
    ],
    metrics: [["43 → 72", "Stretch placements a year"], ["+$195K", "Net gain after 3 years"], ["34", "Fewer departures in 3 years"]],
    learned: "Belonging and advancement aren't the same thing: people can love their team and still not see a future there. Opportunity tends to flow through whoever already knows whom, so fairness has to be designed into the process. It also taught me that a $400K budget forces better ideas than an unlimited one. And our persona, Cynthia the claims adjuster, became the fifth member of the team."
  },
  {
    id: "impact-ehc-lbo",
    t: "Encompass Health: an <i>LBO</i>",
    full: "Encompass Health (NYSE: EHC): Leveraged Buyout Pitch",
    co: "Ares x Ivey Private Capital Global LBO Competition", year: "2026", note: "LBO pitch", team: "Team IMPACT",
    with: "Clarissa Chen, Preston Cole, Asa Nichols", role: "[Your role]", p: 22,
    problem: "Encompass Health, the largest operator of inpatient rehabilitation hospitals in the US, fell 17.4% after Q3 earnings, even though it beat on revenue and EPS. Was the market's reaction a mispricing that a private equity buyer could take advantage of?",
    rec: "Take Encompass private with 5.0x leverage, hold it for eight years, and grow it on two levers.",
    pillars: [
      ["In-house dialysis", "Roll out Tablo dialysis across its rehab hospitals, so patients don't lose therapy time to outside treatment and Encompass keeps about $300 per treatment."],
      ["Geographic expansion", "Enter underserved regions, starting with Grand Rapids, Michigan (no Encompass hospitals yet, and demand protected by Certificate of Need laws) and California (a large 65+ population and no CON laws)."]
    ],
    metrics: [["3.9x", "MOIC"], ["18.6%", "IRR"], ["8 yrs", "Hold period"]],
    learned: "An aging population is one of the most predictable trends in business: more people over 65 means more demand for rehab care, and Medicare spending to match. I also learned the market can punish a company for its sector's problems even when it beats earnings, and that's exactly where a buyer finds value. Building the debt schedule taught me patience; nothing humbles you like a circular reference at 2 a.m."
  },
  {
    id: "nscc-2026-ledcor-finals",
    t: "Ledcor: <i>Building Bridges</i>",
    full: "Building Bridges to Connect Projects",
    co: "National Strategy Consulting Competition", year: "2026", note: "Finals", team: "Team BOGO",
    with: "Amanda Li, Max Bratch Dohle, Samuel Wu", role: "[Your role]", p: 83,
    problem: "Ledcor struggles to keep and develop its apprentices. Construction work is short-term and project-based, while an apprenticeship is a multi-year commitment that is expensive for the apprentice: 63% face financial barriers and 40% drop out within two years.",
    rec: "The Ledcor Apprenticeship Pathway: two programs rolled out over three years, with four KPI-based decision gates so expansion only happens when training progression, retention and the finances hold up.",
    pillars: [
      ["Ledcor Support Program", "Accessible financial support for apprentices, with forgiveness tied to their progression and to staying with Ledcor."],
      ["One Ledcor Workforce", "Use Ledcor's other business sectors to keep apprentices working between projects and cut shortage-of-work layoffs."]
    ],
    metrics: [["$756K", "Saved every year"], ["3 yrs", "Phased rollout"], ["4", "KPI decision gates"]],
    learned: "Retention is a money problem before it's a culture problem. Most apprentices weren't leaving because they disliked the work; they couldn't afford to stay. Also: never underestimate how many bridge puns four people can fit into one finals deck."
  },
  {
    id: "nscc-2026-uniqlo",
    t: "Location, Location, <i>LifeWear</i>",
    full: "Location, Location, LifeWear with Uniqlo",
    co: "National Strategy Consulting Competition", year: "2026", note: "Uniqlo case", team: "Team BOGO",
    with: "Amanda Li, Max Bratch Dohle, Samuel Wu", role: "[Your role]", p: 79,
    problem: "Uniqlo's growth in Canada came from clustering stores in the same malls. Those markets are close to saturated, prime mall rents have climbed to $175–200 per square foot, and Shein and Temu make the mall trip less necessary, so the next mall store risks taking sales from the last one.",
    rec: "Open a 7,000 sq ft Uniqlo on Banff Avenue in Banff, Alberta: a new kind of location with heavy, year-round and diverse tourist traffic that fits Uniqlo's \"Made for All\" philosophy.",
    pillars: [
      ["A store built for Banff", "Seasonal hero zone up front, HEATTECH and fleece in winter, AIRism in summer, and a layout that keeps visitors wandering."],
      ["UHere Patches", "Free Banff-inspired patches (the Gondola, Johnston Canyon, Lake Louise) on select purchases, so basics become souvenirs."],
      ["A phased launch", "Soft open in the off-season to train the team, grand opening ahead of the peak, and staff housing for a 13-person year-round team."]
    ],
    metrics: [["$6.3M", "Year-1 sales"], ["$0.94M", "Year-1 EBITDA"], ["3 / 3", "Bear, base and bull cases profitable"]],
    learned: "Our hero product was a $24.90 AIRism tee that all four of us already owned. Never forget that I am also a consumer data point. The bigger lesson: when the old growth playbook stops working, the answer can be a new kind of place, not just another mall."
  },
  {
    id: "deloitte-2026-atha",
    t: "ATHA: <i>AI-synced</i> retail",
    full: "AI Optimization of Touchpoint & Supply Chain Ops",
    co: "Deloitte National Case Competition", year: "2026", note: "Touchpoints & supply chain", team: "Team ATHA",
    with: "", role: "[Your role]", p: 34,
    problem: "ATHA, a Canadian luxury sportswear brand for health-conscious customers, wanted to put AI to work across its customer touchpoints and supply chain. Most fashion companies (about 73%) already use AI, but only in fragmented functions, and customers shop by activity or goal rather than by product type.",
    rec: "AI Sync: one connected system that links a personalized shopping experience to the operations behind it.",
    pillars: [
      ["Style Sync", "Personalized, routine-based product recommendations built around how each customer trains and lives."],
      ["Stock Sync", "A closed-loop machine-learning inventory engine that feeds demand back into operations."]
    ],
    metrics: [["$27.6M", "3-year gross benefit"], ["$15.9M", "3-year net EBITDA impact"], ["135.7%", "Year-3 cumulative ROI"]],
    learned: "Everyone in fashion says they use AI, but most of it lives in silos. The real value shows up when the front end (what you recommend) and the back end (what you stock) learn from each other. Personalization is only as good as the inventory behind it."
  },
  {
    id: "vision-2026-harborfield",
    t: "HarborField: a <i>better</i> straw",
    full: "Building a Better Plastic Straw",
    co: "Vision Case Competition", year: "2026", note: "Investment case", team: "Team 7",
    with: "", role: "[Your role]", p: 44,
    also: { id: "vision-2026-harborfield-presented", l: "Presented version (53 slides)" },
    problem: "HarborField, an early-stage sustainable food-packaging company, was raising $1M for 20%. Our team had to decide whether it was the right bet over the other startups in play, like GameMetric AI and Eunoia Therapeutics.",
    rec: "Back HarborField, and grow it on two pillars.",
    pillars: [
      ["PFAS & go-to-market", "Capitalize on the moat that new PFAS regulations will create in food packaging."],
      ["Clownfish & Anemone", "Partner with Coors Light and Ocean Spray in a relationship that benefits both sides."]
    ],
    metrics: [["5–10%", "Lower cost of goods"], ["$60K", "Year-3 operating profit"], ["$2.1M", "Revenue by 2027"]],
    learned: "Regulation can be a moat. New PFAS rules turned a compliance headache into HarborField's biggest advantage. And I learned that opening an investment pitch with Andrew Wiggins is, apparently, a valid strategy."
  },
  {
    id: "ardency-layerone-series-a",
    t: "LayerOne: <i>Series A</i> memo",
    full: "LayerOne: Series A Investment Memo",
    co: "Ardency", year: "[Year]", note: "Investment memo", team: "",
    with: "", role: "[Your role]", p: 70,
    problem: "Should RedPine Ventures, already a small pre-seed investor, increase its stake in LayerOne, a generative engine optimization (GEO) platform? AI is changing search fast: about 60% of searches now end without a single click to a website.",
    rec: "Invest in LayerOne's Series A and co-lead the round.",
    pillars: [
      ["Concentration is a strength", "The top 5 enterprise accounts drive over half of contract value: evidence of land-and-expand, and of the power-law revenue venture outcomes follow."],
      ["It strengthens RedPine's thesis", "A $100K pre-seed stake can't move the fund. Co-leading the Series A creates fund-level impact in a category backed by Lightspeed, Sequoia and KP."]
    ],
    metrics: [["$30.2M", "Obtainable market"], ["$15.1B", "Serviceable market"], ["0.27x", "Burn multiple"]],
    learned: "Thinking like an investor flips the question from \"is this a good company?\" to \"does this move the fund?\" A risk on paper, like customer concentration, can be the strongest signal in the deck. Also: search is quietly becoming answers, and someone has to optimize for that."
  },
  {
    id: "catalyze-2025-manulife",
    t: "Manulife: <i>promoters</i>, not detractors",
    full: "Revolutionizing Insurance Forever",
    co: "Catalyze Case Competition", year: "2025", note: "Customer satisfaction", team: "Team SWTH",
    with: "", role: "[Your role]", p: 33,
    problem: "Manulife's Net Promoter Score sat at 27. Customers pointed to long wait times, a lack of personalization and difficult online support. How could Manulife turn detractors into promoters?",
    rec: "Fix the two moments customers feel most: getting help, and filing.",
    pillars: [
      ["Digital Support Overhaul", "Use similar past cases to give faster, better advice and lift customer satisfaction."],
      ["Processing Partners", "Streamline the filing process so claims move faster and feel easier."]
    ],
    metrics: [["37", "NPS by 2027"], ["$23.8M", "Net profit by 2027"], ["56.2%", "Lifetime ROI"]],
    learned: "Customer satisfaction lives in the boring moments: hold music, claim forms, a chatbot that doesn't get it. Fixing the unglamorous parts of insurance moves the score more than any campaign could."
  },
  {
    id: "iccc-2026-small-beer",
    t: "Small Beer: <i>Small, but Mighty</i>",
    full: "Small, but Mighty",
    co: "Ivey Case Competition Club", year: "2026", note: "Application case", team: "",
    with: "", role: "Solo", p: 5,
    problem: "Small Beer, a low-alcohol craft brewer, was weighing whether to diversify. The US alcohol market is shrinking, younger drinkers want moderation, and big brewers could launch their own low-ABV lines within 18–24 months.",
    rec: "The real question is sequencing, not diversification. Capture the advantages that can't be won back later first, and only add products once scale thresholds are met.",
    pillars: [
      ["Focus first", "Enter three priority markets through existing relationships, with lean fixed costs and contract brewing."],
      ["Diversify on a trigger", "Add products only once velocity holds above target for two straight quarters and volume reaches 20,000 cases by month 18."],
      ["A 3-year roadmap", "Grow state by state toward a dominant category position and a premium acquisition."]
    ],
    metrics: [["18–24 mo", "Window before incumbents"], ["20,000", "Cases by month 18"], ["3", "Priority markets first"]],
    learned: "Sometimes the right strategy is a \"not yet\". Knowing which decisions you can't take back, and making those first, beats chasing every option at once. Also: Gen Z drinking less is a real market trend, not just a vibe."
  },
  {
    id: "aleph-group-soundbound",
    t: "SoundBound: <i>growth</i> plan",
    full: "SoundBound: Growth Strategy",
    co: "The Aleph Group", year: "[Year]", note: "Consulting analyst case", team: "",
    with: "", role: "Solo", p: 4,
    problem: "SoundBound, an app that connects music fans with local artists, couldn't reach its target LTV/CAC and was losing users to churn. The diagnosis: a product problem, not a marketing one. With too few artists on the platform, fans weren't getting enough value to stay.",
    rec: "Expand to Vancouver rather than London, Ontario. Its dense indie-music scene fixes the supply problem and proves the model to Series A investors.",
    pillars: [
      ["Live events ticketing", "Organize and ticket events for local artists, giving fans a reason to come back."],
      ["Artist subscription tier", "A paid tier for artists that rebuilds lifetime value from the supply side."]
    ],
    metrics: [["50K", "Users already in Toronto"], ["1", "Next city: Vancouver"], ["2", "New revenue streams"]],
    learned: "Before fixing the marketing, check the product. SoundBound didn't need more fans; it needed more artists. A marketplace is only as strong as its thinner side, and the city you pick can fix that."
  }
];
