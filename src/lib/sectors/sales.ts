import type { Sector } from "./types";

// Sales & business development has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged
// "sales-business-development"). Every question tests what a BD executive, inside sales or field sales hire is asked.
export const SALES_SECTOR: Sector = {
  slug: "sales-business-development",
  title: "Sales and business development",
  metaDescription:
    "See sales news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what sales courses in India charge.",
  newsTitle: "Sales news worth talking about",
  quiz: [
    [
      {
        id: "first-call",
        question: "On a first call with a possible customer, what should you do most?",
        options: ["Explain every feature of your product", "Ask questions to understand their problem, and listen", "Offer a discount early"],
        best: 1,
        why: "People buy a fix for their problem, not a list of features. Asking good questions first tells you what to offer, and shows you care.",
        skill: "Discovery questions",
        tip: "Prepare five open questions you'd ask any new customer about their problem.",
      },
      {
        id: "too-expensive",
        question: "A customer says, \u201cYour product is too expensive.\u201d What's the best reply?",
        options: ["Offer 20% off straight away", "Ask what they're comparing it with, and show the value for what they need", "Agree and end the call"],
        best: 1,
        why: "\u201cToo expensive\u201d often means \u201cI don't see enough value yet.\u201d Understanding what they compare it with lets you answer the real worry before touching the price.",
        skill: "Handling objections",
        tip: "Practise answers to the five most common objections: price, timing, need, trust, and \u201csend me an email\u201d.",
      },
      {
        id: "pipeline",
        question: "You need 10 new customers this month. About 1 in 5 meetings becomes a sale, and 1 in 4 calls becomes a meeting. How many calls do you need?",
        options: ["50", "200", "40"],
        best: 1,
        why: "10 sales need 50 meetings, and 50 meetings need 200 calls. Working backwards from the target like this is how sales teams plan their week.",
        skill: "Planning a pipeline",
        tip: "Practise working backwards from a sales target to calls, meetings and deals.",
      },
      {
        id: "follow-up",
        question: "A customer liked your demo, then stopped replying for a week. What do you do?",
        options: ["Wait for them to come back", "Send a short, useful follow-up and suggest a clear next step", "Call them five times a day"],
        best: 1,
        why: "People get busy, so a polite follow-up with something useful and a simple next step often restarts the talk. Too much chasing loses trust.",
        skill: "Following up",
        tip: "Write a three-line follow-up message that gives the customer a reason to reply.",
      },
      {
        id: "target-miss",
        question: "It's the 25th, and you're at 60% of your monthly target. What do you do?",
        options: ["Hope the last week goes well", "Focus on deals closest to closing, tell your manager early, and plan what's missing", "Offer big discounts to everyone"],
        best: 1,
        why: "Managers can help with a gap they know about early. Focusing on the deals nearest to closing gives the best chance of making up the shortfall.",
        skill: "Owning your numbers",
        tip: "Prepare one story of being behind on a goal and what you did about it.",
      },
    ],
    [
      {
        id: "sell-pen",
        question: "\u201cSell me this pen.\u201d What's the strongest way to start?",
        options: ["Describe how smooth the pen writes", "Ask the interviewer when they last needed a pen, and what for", "Say it's the best pen in the world"],
        best: 1,
        why: "The test is whether you find out what the buyer needs before you pitch. Starting with a question shows exactly that.",
        skill: "Selling to a need",
        tip: "Practise any \u201csell me this\u201d by asking two questions before you describe the product.",
      },
      {
        id: "crm",
        question: "Why do sales teams log every call and meeting in a CRM?",
        options: ["So managers can watch them", "So anyone can see where each customer stands and what to do next", "It's a legal rule"],
        best: 1,
        why: "A CRM, short for customer relationship management, keeps the whole history of each customer in one place, so follow-ups aren't forgotten and forecasts are honest.",
        skill: "Using a CRM",
        tip: "Know what a lead, an opportunity and a pipeline stage mean in a CRM.",
      },
      {
        id: "big-small",
        question: "You can chase one big company that may take six months, or ten small shops that decide in a week. What do you do?",
        options: ["Only the big one", "Work on both, so quick wins keep your numbers up while the big deal moves forward", "Only the small ones"],
        best: 1,
        why: "Big deals are slow and uncertain. Mixing quick wins with a big opportunity keeps your target safe without giving up the bigger prize.",
        skill: "Choosing which deals to chase",
        tip: "Learn to judge a deal by its size, how likely it is, and how soon it can close.",
      },
      {
        id: "promise",
        question: "A customer will sign today if you promise a feature your product doesn't have. What do you say?",
        options: ["Promise it, and sort it out later", "Be honest about what it does today, and check with your team what's possible", "Say the feature is coming next month"],
        best: 1,
        why: "A sale built on a false promise turns into a complaint and a lost customer. Honesty keeps trust, and checking with the team may find a real solution.",
        skill: "Selling honestly",
        tip: "Prepare how you'd say \u201cit doesn't do that today\u201d without losing the customer.",
      },
      {
        id: "why-sales",
        question: "\u201cWhy sales?\u201d Which answer works best?",
        options: ["I'm a people person", "A time you convinced people to do something, like getting sponsors for a college fest, and the result", "Sales has good incentives"],
        best: 1,
        why: "A real example with a result shows you can persuade people and handle rejection. Everyone says they're a people person.",
        skill: "Answering \u201cWhy sales?\u201d",
        tip: "Prepare one true story of persuading people, with numbers if you have them.",
      },
    ],
  ],
  interview: {
    question: "You're selling attendance software to schools. A principal says, \u201cWe already use a register. Why would we pay for this?\u201d How do you answer?",
    checks: [
      "Ask questions before pitching",
      "Link the product to a problem they actually have",
      "Suggest a small next step, not a hard close",
    ],
    weak: "I'd explain all the features and say our software is the best in the market, with a discount if they sign today.",
    strong:
      "I'd agree that registers work, then ask a few questions: how long teachers spend on attendance each day, how parents find out when a child is absent, and how reports are made for the board. If teachers lose ten minutes a class and parents hear days later, I'd show how the software saves that time and alerts parents the same day. Then I'd suggest a free trial with one class for two weeks, and agree how we'd judge it.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: IIM Indore, IIM Calcutta and IIM Kozhikode sales programmes (2+ years' work needed); Mahindra Finance
    // Prarambh (closed); ASAP Kerala auto sales (closes 1 Jan 2027); NIIT, AttainU, Internshala, Henry Harvin (no fee on a page we could open);
    // Coursera sales certificates (only a time-limited offer price shown); TATA AIG programme (fee not refunded).
    checked: "25 December 2026",
    list: [
      {
        provider: "Manipal Academy of BFSI",
        programme: "Care Health Insurance Online Sales Program",
        fee: "\u20b960,000",
        detail: "Plus GST, paid back in two halves after your first and second year in the job. 2 weeks of online classes, then 6 months' paid training, leading to an inside sales job in health insurance in Noida. For graduates aged 28 or under with 50% or more in 10th, 12th and college. No batch date shown.",
        url: "https://manipalbfsi.com/job-ready-programs/care-health-ins-online-sales-program",
      },
      {
        provider: "Kraftshala",
        programme: "PGP in AI-Led Sales, Marketing & Business",
        fee: "\u20b92,68,000",
        detail: "Plus 18% GST, online (\u20b94,60,000 plus GST in Gurugram). 9 months, full-time. For graduates and final-year students, no work experience needed. 60% refund if the job you get pays under \u20b97.5 lakh a year. No batch date shown.",
        url: "https://www.kraftshala.com/sales-course/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Sales",
    summary:
      "We're building Prepare Me for sales and business development jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Business development executive", "Inside sales representative", "Field sales executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to answer \u201cit's too expensive\u201d, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or sales role-play. Say your answer out loud, as you would to a real customer." },
        { title: "See what to fix", text: "Honest feedback on what you asked, how you handled the objection and how clearly you spoke, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview and role-play, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Finding customers", covers: "Who to call, how to open a cold call or message, and how to get a meeting." },
        { skill: "Understanding needs", covers: "Ask good questions, listen, and link what you sell to the customer's real problem." },
        { skill: "Objections and closing", covers: "Handle price, timing and trust worries, and agree a clear next step." },
        { skill: "Sales numbers", covers: "Targets, pipelines, conversion rates and a CRM, and planning your week from them." },
        { skill: "Your story", covers: "\u201cWhy sales?\u201d, stories of persuading people and handling rejection, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How a sale happens", "Asking good questions", "Handling objections", "Your stories and a full mock"],
          sample: "\u201cSell me this pen.\u201d Start the way a good salesperson would.",
        },
        {
          month: 2,
          title: "Real selling",
          weeks: ["Cold calls and first messages", "Pipelines and targets", "Selling to businesses", "Sales role-plays, start to finish"],
          sample: "You have two minutes on a cold call with a busy shop owner. What do you say in the first 20 seconds?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Negotiating price", "AI tools in sales, and when not to trust them", "Your applications", "The final interviews"],
          sample: "A customer will sign today if you give 25% off. Your limit is 10%. What do you do?",
        },
      ],
    },
  },
};
