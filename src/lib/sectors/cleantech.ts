import type { Sector } from "./types";

// Clean tech has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "clean-tech").
// Every question tests what a solar or wind project trainee, energy analyst or sustainability analyst is asked.
export const CLEANTECH_SECTOR: Sector = {
  slug: "clean-tech",
  title: "Clean tech and green energy",
  metaDescription:
    "See clean energy news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what green energy courses in India charge.",
  newsTitle: "Clean energy news worth talking about",
  quiz: [
    [
      {
        id: "capacity-factor",
        question: "A 10 MW solar plant doesn't produce 10 MW all day. Why not?",
        options: ["It's badly built", "Sunlight changes through the day and seasons, and there's none at night", "The panels are switched off to save them"],
        best: 1,
        why: "Solar output follows the sun. The share of its full power a plant actually delivers over a year is its capacity factor, often around a fifth for solar in India.",
        skill: "Capacity factor",
        tip: "Be able to explain capacity factor, and why solar and wind are lower than coal.",
      },
      {
        id: "soiling",
        question: "A solar plant's output dropped 8% over a dry, dusty month, with no faults found. What's the likely cause?",
        options: ["The panels are wearing out", "Dust on the panels blocking sunlight", "The grid is taking less power"],
        best: 1,
        why: "Dust, called soiling, cuts output in dry months. Plants plan cleaning cycles by comparing the cost of cleaning with the power lost.",
        skill: "Running a solar plant",
        tip: "Learn the common causes of lost output: dust, shade, heat and inverter faults.",
      },
      {
        id: "storage",
        question: "Why do grids with lots of solar need batteries or other storage?",
        options: ["Batteries make solar cheaper", "Solar peaks at midday, but demand peaks in the evening", "The law requires it"],
        best: 1,
        why: "Storage shifts cheap midday solar to the evening peak. Without it, grids still need other plants for the evening.",
        skill: "Storage and the grid",
        tip: "Know why evening demand is the hard part of a clean grid.",
      },
      {
        id: "site",
        question: "You're choosing between two sites for a solar farm. Which matters most?",
        options: ["Which one is closer to your office", "Sunlight, land cost, and how close it is to a substation that can take the power", "Which one looks better in photos"],
        best: 1,
        why: "A sunny, cheap site is useless if the power can't reach the grid. Sunlight, land and grid connection together decide if the project pays.",
        skill: "Choosing a site",
        tip: "Learn what makes a solar or wind site good, including grid connection.",
      },
      {
        id: "greenwash",
        question: "A company says it is \u201cnet zero\u201d but only buys cheap carbon offsets and cuts nothing. As a sustainability analyst, what do you say?",
        options: ["Nothing, offsets count", "That real cuts should come first, with offsets only for what's left", "That net zero is impossible"],
        best: 1,
        why: "Claims built only on offsets are often called greenwashing and are increasingly checked by investors and regulators. Cutting emissions comes first.",
        skill: "Judging green claims",
        tip: "Know the difference between cutting emissions and offsetting them.",
      },
    ],
    [
      {
        id: "scopes",
        question: "A factory's electricity comes from the grid. Which part of its emissions is that?",
        options: ["Scope 1, its own fuel", "Scope 2, the electricity it buys", "Not counted"],
        best: 1,
        why: "Scope 1 is fuel burned on site, Scope 2 is bought electricity, and Scope 3 is everything else in its supply chain. ESG reports use these terms.",
        skill: "Measuring emissions",
        tip: "Learn Scopes 1, 2 and 3 with one example of each.",
      },
      {
        id: "payback",
        question: "Rooftop solar costs \u20b93 lakh and saves \u20b960,000 a year on bills. Roughly how long until it pays for itself?",
        options: ["2 years", "5 years", "15 years"],
        best: 1,
        why: "\u20b93,00,000 \u00f7 \u20b960,000 = 5 years. Simple payback is the first number customers and managers ask for.",
        skill: "Project payback",
        tip: "Practise simple payback, then learn why lenders also look at the whole life of a project.",
      },
      {
        id: "safety",
        question: "On site, a technician wants to work on panels without isolating the system because it's cloudy. What do you do?",
        options: ["Allow it, clouds mean low power", "Stop the work until the system is safely isolated", "Let them wear gloves"],
        best: 1,
        why: "Panels still make dangerous voltage in cloudy weather. Isolating the system first is the basic safety rule.",
        skill: "Site safety",
        tip: "Prepare an example of putting safety before speed.",
      },
      {
        id: "data",
        question: "One inverter in a plant always reports lower output than the rest. What do you check first?",
        options: ["Replace it straight away", "Compare its panels, wiring and readings with the others, and look for shade or faults on that string", "Ignore it, the average is fine"],
        best: 1,
        why: "Comparing one unit with the others narrows the cause quickly. Small losses on one string add up over years.",
        skill: "Finding faults from data",
        tip: "Practise reading simple output data to find the unit that's underperforming.",
      },
      {
        id: "why-clean",
        question: "\u201cWhy clean energy?\u201d Which answer works best?",
        options: ["It's the future and everyone's talking about it", "Something you did, like a solar project or energy audit at college, and what you learned from it", "I want to save the planet"],
        best: 1,
        why: "A real project shows you understand the work, not just the headlines. Caring is good, but it needs an example.",
        skill: "Answering \u201cWhy clean energy?\u201d",
        tip: "Prepare one true story of working on something energy-related.",
      },
    ],
  ],
  interview: {
    question: "A 50 MW solar plant produced 12% less power this year than its forecast. How would you find out why?",
    checks: [
      "Check whether it's the weather or the plant",
      "Break the loss into causes you can measure",
      "Say what you'd fix first, and how you'd confirm it",
    ],
    weak: "The panels are probably old, so I'd suggest replacing them.",
    strong:
      "First I'd check whether this year was simply less sunny, by comparing sunlight readings with the forecast. If sunlight was normal, I'd split the loss by cause: dust, shading, inverter downtime, panel faults, and times the grid couldn't take the power. I'd compare inverters and strings to find where the loss is concentrated. If, say, dust and inverter downtime explain most of it, I'd change the cleaning schedule and fix the inverters, then track output against sunlight each week.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: NISE Suryamitra and NPTEL (free); Skill Council for Green Jobs (fees set by training partners);
    // NIELIT solar courses (only old batch fees); NPTI PG diploma (registration closed).
    checked: "25 December 2026",
    list: [
      {
        provider: "National Institute of Solar Energy (MNRE)",
        programme: "Training on Performance Evaluation of Solar PV Systems",
        fee: "\u20b913,665",
        detail: "Including 18% GST. 3 days on campus in Gurugram, next batch 23 to 25 February 2027. No placement service.",
        url: "https://training.nise.res.in/trainings?id=4",
      },
      {
        provider: "NISM and Crisil",
        programme: "Course on ESG Fundamentals",
        fee: "\u20b98,000",
        detail: "Plus GST, and a \u20b92,000 exam fee plus GST per attempt. About 20 hours online and self-paced, with 2 years' access and an online exam. Open to graduates. No placement service.",
        url: "https://www.crisil.com/en/home/crisil-1academy/nism-and-crisil-course-on-esg-fundamentals.html",
      },
      {
        provider: "CFA Institute",
        programme: "Sustainable Investing Certificate",
        fee: "US$890",
        detail: "About 100 hours of self-study, then an exam within 6 months. No entry requirements. No placement service.",
        url: "https://www.cfainstitute.org/programs/sustainable-investing-certificate",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Clean Energy",
    summary:
      "We're building Prepare Me for clean energy jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Solar or wind project trainee", "Energy analyst", "Sustainability analyst"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why a solar plant never runs at full power all day, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or problem. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your basics, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Energy basics", covers: "Solar, wind, storage and the grid, and why each behaves the way it does." },
        { skill: "Projects", covers: "Choosing sites, payback, and what makes a clean energy project worth building." },
        { skill: "Running plants", covers: "Finding lost output from data, maintenance and site safety." },
        { skill: "Sustainability", covers: "Measuring emissions, ESG reports, and judging green claims honestly." },
        { skill: "Your story", covers: "Your projects and internships, \u201cwhy clean energy?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How solar and wind work", "Storage and the grid", "Site safety", "Your stories and a full mock"],
          sample: "Why does a grid with lots of solar need storage? Explain it simply.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Choosing a site", "Payback and project costs", "Finding lost output", "Plant problems, start to finish"],
          sample: "One inverter always reports lower output than the rest. How would you find out why?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Emissions and ESG reports", "AI and data in energy", "Your applications", "The final interviews"],
          sample: "A company says it's net zero but only buys offsets. What would you tell them?",
        },
      ],
    },
  },
};
