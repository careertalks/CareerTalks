import type { Sector } from "./types";

// Core engineering has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "core-engineering").
// Every question tests what a graduate engineer trainee, design engineer or site and production engineer is asked,
// across mechanical, electrical and civil. Basics and judgement, not branch-heavy theory.
export const ENGINEERING_SECTOR: Sector = {
  slug: "core-engineering",
  title: "Core engineering",
  metaDescription:
    "See engineering news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what engineering courses in India charge.",
  newsTitle: "Engineering news worth talking about",
  quiz: [
    [
      {
        id: "breakdown",
        question: "A machine on the production line stops twice every shift. What do you do first?",
        options: ["Order a new machine", "Note when and how it stops, and look for a pattern before guessing the cause", "Tell operators to restart it faster"],
        best: 1,
        why: "Breakdowns usually have a pattern: the same part, the same time, the same load. Recording them points to the real cause, the start of root cause analysis.",
        skill: "Finding the root cause",
        tip: "Learn the \u201c5 whys\u201d: keep asking why until you reach a cause you can fix.",
      },
      {
        id: "safety",
        question: "On site, you see a worker on scaffolding without a safety harness. What do you do?",
        options: ["Ignore it, they're experienced", "Stop the work safely, and make sure the harness is used before it continues", "Mention it at the end of the day"],
        best: 1,
        why: "Falls from height are a major cause of serious injury on sites. An engineer has to act straight away, whatever the delay.",
        skill: "Safety first",
        tip: "Prepare one example of putting safety ahead of speed.",
      },
      {
        id: "tolerance",
        question: "A shaft is drawn as 50 mm \u00b1 0.05 mm. Which measured shaft is acceptable?",
        options: ["50.08 mm", "49.97 mm", "49.90 mm"],
        best: 1,
        why: "The shaft must be between 49.95 and 50.05 mm. Only 49.97 mm is inside that range. Reading tolerances on drawings is a daily task.",
        skill: "Reading drawings",
        tip: "Practise reading tolerances and the symbols on engineering drawings.",
      },
      {
        id: "ohm",
        question: "A 230 V heater draws 10 A. Roughly how much power does it use?",
        options: ["23 W", "2,300 W", "230 W"],
        best: 1,
        why: "Power is voltage times current: 230 \u00d7 10 = 2,300 watts. Quick checks like this catch wrong cables and fuses before they fail.",
        skill: "Electrical basics",
        tip: "Be able to use power = voltage \u00d7 current and Ohm's law without a calculator.",
      },
      {
        id: "concrete",
        question: "Concrete cubes from today's pour fail the strength test. What should happen?",
        options: ["Carry on, it'll get stronger", "Stop and report it, check the mix and curing, and test the poured part before building on it", "Redo the test until it passes"],
        best: 1,
        why: "Weak concrete puts the whole structure at risk. Reporting it, finding the cause and testing what's already poured protects people and the project.",
        skill: "Quality checks",
        tip: "Know the basic quality tests in your branch, and what happens when one fails.",
      },
    ],
    [
      {
        id: "cost-down",
        question: "Your manager wants a part to cost 10% less without making it weaker. Where do you look?",
        options: ["Use cheaper, weaker steel", "Material, design, how it's made, and how many are made at once", "Ask the supplier to cut their price by 10%"],
        best: 1,
        why: "Cost comes from material, design, manufacturing method and batch size. Looking at all four finds savings without hurting strength.",
        skill: "Reducing cost",
        tip: "Prepare one example of saving cost or time in a project, even a college one.",
      },
      {
        id: "material",
        question: "Why are aeroplane parts often made of aluminium alloys, not steel?",
        options: ["Aluminium is stronger than steel", "They're much lighter for their strength, and resist rust", "Aluminium is cheaper"],
        best: 1,
        why: "Aluminium alloys give good strength for their weight, which saves fuel. Choosing materials by what the part needs is a common interview topic.",
        skill: "Choosing materials",
        tip: "Know why common materials are chosen: steel, aluminium, cast iron, copper and concrete.",
      },
      {
        id: "delay",
        question: "A supplier says the steel for your site will arrive a week late. What do you do?",
        options: ["Wait for it", "Check which work depends on it, move other work forward, and tell your manager what it does to the schedule", "Stop the whole site"],
        best: 1,
        why: "Good engineers keep a project moving by reordering work around a delay, and they tell people early what the delay means.",
        skill: "Planning around problems",
        tip: "Learn what a critical path is in project planning.",
      },
      {
        id: "project",
        question: "The interviewer asks about your final-year project. What do they most want to hear?",
        options: ["Only that it worked", "What problem it solved, what you did yourself, what went wrong and what you'd change", "The names of the software you used"],
        best: 1,
        why: "They want to know what you understand and can do yourself. A failure you learned from often impresses more than a smooth success.",
        skill: "Explaining your project",
        tip: "Practise a 2-minute explanation of your project with one thing that went wrong.",
      },
      {
        id: "why-core",
        question: "\u201cWhy core engineering and not a software job?\u201d Which answer works best?",
        options: ["I couldn't get a software job", "Something you built or fixed that you enjoyed, and why physical things interest you", "Core jobs are more stable"],
        best: 1,
        why: "Interviewers want to know you'll stay and enjoy the work. A real interest, shown by something you made or fixed, answers that best.",
        skill: "Answering \u201cWhy core?\u201d",
        tip: "Prepare one true story of building, repairing or testing something real.",
      },
    ],
  ],
  interview: {
    question: "On your production line, 8% of parts are being rejected for being the wrong size, up from 2% last month. How would you find out why?",
    checks: [
      "Find when the change started and what changed then",
      "Check each likely cause: machine, material, method, people",
      "Say what you'd fix, and how you'd confirm it",
    ],
    weak: "I'd tell the operators to be more careful and check every part twice.",
    strong:
      "First I'd find when the rejects started rising, and which machine, shift and dimension they come from. Then I'd check what changed around then: tool wear or a machine setting, a new batch of material, a changed method, or new operators. If the rejects come from one machine since a tool change, I'd check its setting and the new tool, fix it, then measure parts from that machine each hour until the reject rate is back near 2%.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: CADD Centre and Sona College (no fee on their own pages); NIELIT PLC courses (pages no longer load);
    // NICMAR quantity surveying (this year's intake has started); L&T EduTech (registrations closed); NPTEL (free to learn).
    checked: "25 December 2026",
    list: [
      {
        provider: "CTTC Bhubaneswar (MSME, Govt of India)",
        programme: "One-month software courses: AutoCAD, SOLIDWORKS, PLC, Electrical CAD",
        fee: "\u20b97,000 to \u20b98,000",
        detail: "For one course, plus a \u20b91,000 registration fee. Classroom in Bhubaneswar, run through the year. Mechanical, electrical and civil options. Open to students and graduates of that branch. GST not stated.",
        url: "https://www.cttc.gov.in/advtm/2026/Training%20Programme%202026-27.pdf",
      },
      {
        provider: "CTTC Bhubaneswar (MSME, Govt of India)",
        programme: "Junior Designer CAD/CAM (6 months)",
        fee: "\u20b933,810",
        detail: "Plus \u20b91,000 registration and \u20b9800 assessment and other fees. 600 hours in the classroom in Bhubaneswar, with several intakes a year. A government-recognised (NSQF) course. No placement promised.",
        url: "https://www.cttc.gov.in/advtm/2026/Training%20Programme%202026-27.pdf",
      },
      {
        provider: "IIT Madras (CODE)",
        programme: "Construction Technology and Management",
        fee: "\u20b91,18,000",
        detail: "Including 18% GST. 6 months online from 8 January 2027, recorded lessons plus live Saturday sessions. Register by 7 January 2027. Open to all, civil and mechanical backgrounds preferred. Certificate, no placement. Fee not refundable.",
        url: "https://code.iitm.ac.in/construction-technology-and-management",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Core Engineering",
    summary:
      "We're building Prepare Me for core engineering jobs in mechanical, electrical and civil: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Graduate engineer trainee", "Design engineer", "Site and production engineer"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to find why rejected parts went up, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One technical or situation question for your branch. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your basics, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Your branch basics", covers: "The mechanical, electrical or civil questions campus interviews ask most, explained simply." },
        { skill: "Problem solving", covers: "Root cause analysis for breakdowns, rejects and delays, step by step." },
        { skill: "Drawings and design", covers: "Read drawings and tolerances, choose materials, and explain design choices." },
        { skill: "Safety and quality", covers: "Safety on sites and plants, quality checks, and what to do when one fails." },
        { skill: "Your project and story", covers: "Explain your final-year project and internship, and answer \u201cwhy core?\u201d" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Your branch basics", "Drawings and tolerances", "Safety and quality", "Your project and a full mock"],
          sample: "Explain your final-year project in two minutes, including one thing that went wrong.",
        },
        {
          month: 2,
          title: "Real problems",
          weeks: ["Root cause analysis", "Materials and design choices", "Planning and site work", "Technical rounds, start to finish"],
          sample: "A pump in your plant keeps overheating. How would you find out why?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Cost and efficiency", "Automation and AI tools in plants", "Your applications", "The final interviews"],
          sample: "Your manager wants a part to cost 10% less without making it weaker. Where would you look?",
        },
      ],
    },
  },
};
