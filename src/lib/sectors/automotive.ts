import type { Sector } from "./types";

// Automotive has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "automotive").
// Every question tests what a graduate engineer trainee at a vehicle maker, an EV or powertrain trainee, or a
// quality or service engineer is asked.
export const AUTOMOTIVE_SECTOR: Sector = {
  slug: "automotive",
  title: "Automotive",
  metaDescription:
    "See automotive news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what automotive courses in India charge.",
  newsTitle: "Automotive news worth talking about",
  quiz: [
    [
      {
        id: "ev-range",
        question: "An electric scooter's range drops a lot in summer heat and on hilly roads. Why?",
        options: ["The battery is fake", "Heat and climbing both make the battery work harder, and heat can reduce how much it delivers", "The speedometer is wrong"],
        best: 1,
        why: "Climbing needs more energy, and batteries lose efficiency and need cooling in heat. Range figures are measured in easier conditions.",
        skill: "How EV range works",
        tip: "Learn what affects EV range: weight, speed, temperature, slopes and battery health.",
      },
      {
        id: "warranty",
        question: "Warranty claims for one gearbox part have doubled this quarter. What do you look at first?",
        options: ["Blame the customers", "Which vehicles, build dates and suppliers the failed parts share", "Increase the warranty price"],
        best: 1,
        why: "Failures that share a build date or supplier point to the cause. This is how quality teams trace a problem back to the line.",
        skill: "Tracing quality problems",
        tip: "Learn to look for what failed parts have in common: date, shift, supplier, model.",
      },
      {
        id: "takt",
        question: "A plant must build 480 cars in an 8-hour shift. How often must a car leave the line?",
        options: ["Every 10 minutes", "Every minute", "Every 8 minutes"],
        best: 1,
        why: "480 minutes \u00f7 480 cars = one car a minute. This rhythm is called takt time, and every station must keep up with it.",
        skill: "Takt time",
        tip: "Practise takt time, and what happens when one station is slower than it.",
      },
      {
        id: "bottleneck",
        question: "One station on the line takes 70 seconds when the takt time is 60. What happens?",
        options: ["Nothing, the others are faster", "It holds up the whole line, so output falls", "The line runs faster to make up"],
        best: 1,
        why: "The slowest station sets the pace of the whole line. Fixing that bottleneck is where improvement starts.",
        skill: "Finding bottlenecks",
        tip: "Learn simple ways to speed up a slow station: split the work, move parts closer, fix tools.",
      },
      {
        id: "poka-yoke",
        question: "Workers sometimes fit a bracket the wrong way round. What's the best long-term fix?",
        options: ["Tell them to be more careful", "Change the part or fixture so it can only fit the right way", "Add a fine for mistakes"],
        best: 1,
        why: "Designing out the mistake, called poka-yoke or mistake-proofing, works every time. Reminders wear off.",
        skill: "Mistake-proofing",
        tip: "Learn a few examples of poka-yoke from factories or daily life.",
      },
    ],
    [
      {
        id: "ice-ev",
        question: "Why does an electric car need far fewer moving parts than a petrol car?",
        options: ["It's smaller", "An electric motor replaces the engine, and most EVs need no multi-gear gearbox", "EVs don't have wheels"],
        best: 1,
        why: "Fewer moving parts means less routine servicing, which is changing how dealers and service centres earn money.",
        skill: "EV versus petrol",
        tip: "Know the main parts of an EV: battery, motor, controller, charger, and what each does.",
      },
      {
        id: "battery-safety",
        question: "Why do EV batteries have a battery management system?",
        options: ["To play music", "To watch each cell's voltage and temperature and keep the battery safe and healthy", "To make the car faster"],
        best: 1,
        why: "Cells that get too hot, or charge too much or too little, can fail or catch fire. The BMS watches and balances them.",
        skill: "Battery basics",
        tip: "Learn what a BMS does and why overheating is dangerous.",
      },
      {
        id: "service",
        question: "A customer's new car has been back to the service centre three times for the same noise. What do you do?",
        options: ["Tell them it's normal", "Find the root cause this time, check if other cars have it, and tell the customer honestly what you found", "Offer a free car wash"],
        best: 1,
        why: "Repeat visits mean the real cause hasn't been found. Checking other cars can turn one complaint into a fix for many.",
        skill: "Service problems",
        tip: "Prepare how you'd talk to an upset customer while you find the cause.",
      },
      {
        id: "weight",
        question: "Why do car makers work hard to cut weight?",
        options: ["To make cars look sleek", "Lighter cars use less fuel or battery, and handle and brake better", "It's cheaper to ship"],
        best: 1,
        why: "Every kilogram costs fuel or range. That's why materials like aluminium and high-strength steel are used where they matter.",
        skill: "Weight and efficiency",
        tip: "Know why materials are chosen in cars: strength, weight, cost and safety.",
      },
      {
        id: "why-auto",
        question: "\u201cWhy automotive?\u201d Which answer works best?",
        options: ["I love cars", "Something you built or fixed, like a college Formula Student or go-kart project, and what it taught you", "It's a big industry"],
        best: 1,
        why: "Many people love cars. Building or fixing one shows you understand how they work and can work in a team.",
        skill: "Answering \u201cWhy automotive?\u201d",
        tip: "Prepare one true story of building, repairing or testing a vehicle part.",
      },
    ],
  ],
  interview: {
    question: "Warranty claims for brake noise on one two-wheeler model doubled in three months. How would you find out why?",
    checks: [
      "Find what the failed vehicles have in common",
      "Check the likely causes: part, supplier, assembly, use",
      "Say what you'd fix, and how you'd confirm it worked",
    ],
    weak: "I'd replace the brakes on all the complaining vehicles and ask the workers to be more careful.",
    strong:
      "First I'd look at the claims: build dates, plant, supplier batch of brake parts, and where and how the bikes are ridden. If most come from bikes built after a certain date, I'd check what changed then, such as a new brake pad supplier or a changed assembly step. I'd inspect returned parts to confirm. Then I'd fix the cause, for example with the supplier, and track claims for bikes built after the fix.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: ASDC e-learning and NPTEL (free); ICAT (2+ years' work needed); IIT Kanpur EV course (batch started);
    // IIT Madras and NIELIT EV courses (fee not readable on their pages). ARAI's in-person seminars close in early January, so they are not listed.
    checked: "25 December 2026",
    list: [
      {
        provider: "ARAI",
        programme: "e-learning: Batteries for EVs",
        fee: "\u20b91,475",
        detail: "Student price, including 18% GST. 2.5 hours, self-paced, 60 days' access, with a certificate. Open to students.",
        url: "https://www.araiindia.com/wp-content/uploads/2026/04/18.-Batteries-for-EVs.pdf",
      },
      {
        provider: "ARAI",
        programme: "e-learning: Fundamentals of EV and HEV Technology",
        fee: "\u20b91,475",
        detail: "Student price, including 18% GST. Self-paced online with 60 days' access and a certificate. Open to students.",
        url: "https://www.araiindia.com/wp-content/uploads/2026/04/16.-Fundamentals-of-EV-HEV-Technology.pdf",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Automotive",
    summary:
      "We're building Prepare Me for automotive jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Graduate engineer trainee", "EV or powertrain engineer trainee", "Quality or service engineer"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why one slow station holds up a whole line, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One technical or situation question. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your basics, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Vehicle basics", covers: "How engines, gearboxes, brakes and EV batteries and motors work." },
        { skill: "Manufacturing", covers: "Takt time, bottlenecks, mistake-proofing and lean basics on the line." },
        { skill: "Quality", covers: "Trace warranty problems to their cause and stop them coming back." },
        { skill: "Electric vehicles", covers: "Range, batteries, charging and safety, and how EVs change the industry." },
        { skill: "Your story", covers: "Your projects like Formula Student, \u201cwhy automotive?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How vehicles work", "How EVs work", "Safety and quality basics", "Your project and a full mock"],
          sample: "Explain to a friend why an electric car needs less servicing than a petrol one.",
        },
        {
          month: 2,
          title: "Real problems",
          weeks: ["The production line", "Warranty and quality problems", "Service problems", "Technical rounds, start to finish"],
          sample: "One station takes 70 seconds when the takt time is 60. What would you do?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Batteries and charging", "Software and AI in vehicles", "Your applications", "The final interviews"],
          sample: "An electric scooter's range drops a lot in summer. How would you explain it, and what could be improved?",
        },
      ],
    },
  },
};
