import type { Sector } from "./types";

// Consulting has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "consulting").
// Every question tests what a business analyst, associate consultant or research analyst is asked: cases, structure, numbers.
export const CONSULTING_SECTOR: Sector = {
  slug: "consulting",
  title: "Consulting",
  metaDescription:
    "See business news worth discussing, check your gaps with a quick quiz, try a real case interview question, and compare what consulting courses in India charge.",
  newsTitle: "Business news worth a consultant's time",
  quiz: [
    [
      {
        id: "clarify",
        question: "A case interview starts: \u201cOur client's profits are falling.\u201d What do you do first?",
        options: ["Start listing possible causes", "Ask a few questions: what the client sells, since when profits fell, and what success looks like", "Give your answer straight away"],
        best: 1,
        why: "A few clear questions stop you solving the wrong problem. Interviewers watch for this in the first minute.",
        skill: "Clarifying the case",
        tip: "Open every case by restating it and asking two or three questions.",
      },
      {
        id: "profit-tree",
        question: "How would you break down \u201cprofits are falling\u201d?",
        options: ["Into good news and bad news", "Into revenue and costs, then revenue into price and volume, and costs into fixed and variable", "Into this year and last year"],
        best: 1,
        why: "Profit is revenue minus costs. Splitting each part again makes sure nothing is missed and shows exactly where the drop is.",
        skill: "Structuring a problem",
        tip: "Practise drawing a profit tree from memory in under a minute.",
      },
      {
        id: "mece",
        question: "Your list of reasons for falling sales includes \u201cfewer customers\u201d, \u201cyoung customers leaving\u201d and \u201cprices\u201d. What's wrong with it?",
        options: ["Nothing", "Young customers leaving is part of fewer customers, so the list overlaps and may miss things", "It's too short"],
        best: 1,
        why: "Consultants aim for lists with no overlaps and no gaps. Overlapping items get counted twice and hide what's missing.",
        skill: "No overlaps, no gaps",
        tip: "Check every list you make: does any item sit inside another, and is anything missing?",
      },
      {
        id: "market-size",
        question: "\u201cHow many two-wheelers are sold in India each year?\u201d What matters most in your answer?",
        options: ["Getting the exact number", "A clear method with sensible guesses, said out loud step by step", "Saying you'd look it up"],
        best: 1,
        why: "Nobody expects the real figure. Interviewers judge how you break the problem down and whether your guesses are sensible.",
        skill: "Estimating a market",
        tip: "Practise one estimate a day, saying each step and guess out loud.",
      },
      {
        id: "so-what",
        question: "You've found that a client's costs rose 20% because of a new warehouse. How should you tell the partner?",
        options: ["Show all the data you collected first", "Start with the finding and what you recommend, then the support", "Wait until you've checked everything twice"],
        best: 1,
        why: "Busy partners and clients want the answer first. Leading with the point, then the evidence, is how consultants write and speak.",
        skill: "Leading with the answer",
        tip: "Practise saying any finding in one sentence that starts with what it means.",
      },
    ],
    [
      {
        id: "math",
        question: "A client sells 2 lakh units a year at \u20b9500 each, with a cost of \u20b9350 each. What's the yearly profit before fixed costs?",
        options: ["\u20b91 crore", "\u20b93 crore", "\u20b97 crore"],
        best: 1,
        why: "Each unit makes \u20b9150, and \u20b9150 \u00d7 2,00,000 = \u20b93 crore. Case interviews expect quick, careful maths like this, said out loud.",
        skill: "Case maths",
        tip: "Practise lakh and crore multiplication until you never lose a zero.",
      },
      {
        id: "entry",
        question: "A coffee chain wants to open in a new city. What should you look at?",
        options: ["Only how many people live there", "How big the market is, who the competitors are, what it would cost, and whether it pays back in time", "Only what competitors charge"],
        best: 1,
        why: "Entering a market depends on demand, competition, cost and return together. Looking at one alone can give the wrong answer.",
        skill: "Market entry cases",
        tip: "Learn a simple frame for entry cases: market, competition, the client's ability, and money.",
      },
      {
        id: "data-gap",
        question: "The client can't give you the sales data you need for a week. What do you do?",
        options: ["Wait a week", "Make a reasoned estimate from what you have, say what you assumed, and replace it when the data comes", "Make up a number"],
        best: 1,
        why: "Projects can't stop for one missing number. A clear estimate keeps work moving, and saying it's an estimate keeps it honest.",
        skill: "Working with missing data",
        tip: "Practise turning a missing number into a sensible estimate with stated assumptions.",
      },
      {
        id: "client-pushback",
        question: "In a meeting, the client's manager disagrees with your finding. What do you do?",
        options: ["Argue until they agree", "Ask what they've seen that differs, check it, and come back with what you find", "Drop the finding"],
        best: 1,
        why: "The client often knows things the data doesn't show. Listening and checking either strengthens your finding or fixes it, and keeps their trust.",
        skill: "Handling client pushback",
        tip: "Prepare a story of changing your view after someone challenged it with good reason.",
      },
      {
        id: "why-consulting",
        question: "\u201cWhy consulting?\u201d Which answer works best?",
        options: ["The pay and the brand name", "A problem you solved by breaking it down, what you enjoyed about it, and what you want to learn next", "I want to keep my options open"],
        best: 1,
        why: "\u201cKeeping options open\u201d sounds like you don't want this job. A real problem you enjoyed solving shows why the work itself suits you.",
        skill: "Answering \u201cWhy consulting?\u201d",
        tip: "Prepare one true story of solving a messy problem step by step.",
      },
    ],
  ],
  interview: {
    question: "A chain of 50 gyms has seen its profits fall 30% in a year, even though memberships stayed the same. How would you find out why?",
    checks: [
      "Ask a couple of questions before solving",
      "Break profit into revenue and costs, and go deeper",
      "End with a recommendation and what you'd check next",
    ],
    weak: "Gyms are getting more competition, so they should advertise more and offer discounts to bring people in.",
    strong:
      "First I'd ask whether the fall is across all 50 gyms or a few, and when it started. Since memberships stayed the same, I'd split profit into revenue and costs. On revenue, I'd check whether the average fee fell, from discounts or cheaper plans. On costs, I'd check rent, staff and electricity. If, say, new gyms opened on expensive leases, I'd recommend reviewing those sites, and next I'd compare profit per gym to find the worst ones.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: AIMA business consulting certificate (postgraduate degree and work experience needed); ISB business
    // strategy (5 years' work needed); IIM Kozhikode consulting course and Management Consulted (fee not on a page we could open); Udemy (prices change daily).
    checked: "25 December 2026",
    list: [
      {
        provider: "Thinking Bridge",
        programme: "Management Consulting Masterclass",
        fee: "\u20b92,999",
        detail: "Standard plan, 120 days' access (\u20b93,999 for a year). About 20 hours of recorded lessons on cases, guesstimates and market entry, with a certificate test. Open to freshers. GST not stated.",
        url: "https://www.thinkingbridge.in/courses/Management-Consulting-MasterClass-65582e8ae4b06823eacc99bf",
      },
      {
        provider: "Crafting Cases",
        programme: "Control the Case",
        fee: "US$247",
        detail: "Self-paced online case interview course with 12 months' access. Open to anyone. No placement service.",
        url: "https://students.craftingcases.com/courses/control-the-case",
      },
      {
        provider: "Hacking the Case Interview",
        programme: "Case Interview Course",
        fee: "US$297 a year",
        detail: "100+ short video lessons, about 9 hours, with email support. Open to undergraduates, no business background needed. No placement service.",
        url: "https://www.hackingthecaseinterview.com/collections/browse-courses",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Consulting",
    summary:
      "We're building Prepare Me for consulting jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Business analyst at a consulting firm", "Associate consultant", "Research analyst"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to break down falling profits, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One case or interview question. Talk it through out loud, as you would with an interviewer." },
        { title: "See what to fix", text: "Honest feedback on your structure, your maths and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a full mock case interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Structuring cases", covers: "Clarify the question, break it into parts with no overlaps and no gaps, and go deeper where it matters." },
        { skill: "Case maths", covers: "Quick, careful sums in lakhs and crores, percentages and break-even, out loud." },
        { skill: "Market estimates", covers: "Estimate a market's size step by step with sensible guesses." },
        { skill: "Common cases", covers: "Profit, market entry, growth, pricing and cost cutting cases." },
        { skill: "Communicating and your story", covers: "Lead with the answer, handle pushback, and say why consulting." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Clarifying and structuring", "Profit cases", "Case maths", "Your stories and a full mock"],
          sample: "Our client, a bakery chain, has falling profits. How would you start?",
        },
        {
          month: 2,
          title: "Real cases",
          weeks: ["Market estimates", "Market entry and growth", "Pricing and cost cases", "Full cases, start to finish"],
          sample: "How many cups of tea are drunk at Indian railway stations each day? Talk me through it.",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Charts and data in cases", "AI tools in research, and checking their work", "Your applications", "The final interviews"],
          sample: "A two-wheeler maker wants to sell electric scooters in small towns. Should it? What would you look at?",
        },
      ],
    },
  },
};
