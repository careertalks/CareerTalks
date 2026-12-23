import type { Sector } from "./types";

// Prepare Me runs on its own site for now. When preparemefor.com is ready, change this one line.
const PREPARE_ME = "https://prepare-me-pink.vercel.app";

// Keep this in step with OFFER in the prepare-me project (src/lib/price.ts).
const OFFER =
  "Day 1 is free. Month 1 opens on 9 February, free for founding students. After that, Prepare Me is ₹299 a month, and you can stop any time.";

export const PM_SECTOR: Sector = {
  slug: "product-management",
  title: "Product management",
  metaDescription:
    "See product news worth discussing, check your gaps with a quick quiz, try a practice interview, and compare what PM courses in India charge.",
  quiz: [
    [
      {
        id: "clarify",
        question: "An interviewer says, “Improve Google Maps for students.” What do you do first?",
        options: [
          "Give your three best feature ideas",
          "Ask what they'd like to improve, and for which students",
          "Compare it with Apple Maps",
        ],
        best: 1,
        why: "“Students” could mean a new hostel student or someone travelling to exams. Asking first shows you solve the right problem, not the first one.",
        skill: "Understanding the problem",
        day: 2,
      },
      {
        id: "metrics",
        question: "A food app makes delivery free for a week, and orders go up. What tells you it really worked?",
        options: [
          "How many people saw the offer",
          "How many downloaded the app that week",
          "Whether people kept ordering after it ended",
        ],
        best: 2,
        why: "Almost any free offer lifts orders for a week. What matters is whether people come back at the normal price, and what each order cost the company.",
        skill: "Choosing the right number",
        day: 9,
      },
      {
        id: "cause",
        question: "Sign-ups are steady, but orders fell 20% this week. What do you check first?",
        options: [
          "Which step between sign-up and order changed",
          "Whether a bigger discount brings orders back",
          "What a rival app launched",
        ],
        best: 0,
        why: "Find where people stop before you guess why. If the drop is at payment, for example, a discount won't fix it.",
        skill: "Finding out why",
        day: 10,
      },
      {
        id: "scope",
        question: "Launch is in two weeks and only half the features are ready. What do you do?",
        options: [
          "Ask everyone to work weekends and ship it all",
          "Ship the part that solves the main problem, and say what waits",
          "Move the launch by a month so nothing is missing",
        ],
        best: 1,
        why: "A small version that solves the main problem teaches you something real. Saying clearly what waits, and why, is part of the answer.",
        skill: "Deciding what to leave out",
        day: 16,
      },
      {
        id: "story",
        question: "“Tell me about a time you disagreed with your team.” Which answer works best?",
        options: [
          "What you thought, what you did, and what changed",
          "That you rarely disagree, because teamwork matters",
          "Why you were right in the end",
        ],
        best: 0,
        why: "They want to see how you handle a disagreement. A short, true story with a result beats a perfect record.",
        skill: "Telling your story",
        day: 22,
      },
    ],
    [
      {
        id: "user",
        question: "You’re asked to improve Zomato. Who do you design for?",
        options: [
          "Everyone who orders food",
          "People who like trying new restaurants",
          "First-year hostel students who order after 11 pm",
        ],
        best: 2,
        why: "A clear person gives you a clear problem: few places open, tight budgets, no kitchen. “Everyone” gives you nothing to solve.",
        skill: "Picking one user",
        day: 3,
      },
      {
        id: "estimate",
        question: "“How many cups of chai are sold in your city every day?” What matters most?",
        options: [
          "Getting close to the real number",
          "Showing your steps and what you assumed",
          "Answering quickly and confidently",
        ],
        best: 1,
        why: "Nobody expects the exact number. They want to hear how you break a big question into small ones you can reason about.",
        skill: "Estimating a number",
        day: 11,
      },
      {
        id: "funnel",
        question: "1,000 people open a shopping app. 600 search, 90 add something to the cart, and 70 pay. Where do you look first?",
        options: [
          "Between opening and searching",
          "Between searching and adding to the cart",
          "Between the cart and paying",
        ],
        best: 1,
        why: "510 of the 600 people who searched left without adding anything. That’s the biggest loss, so start by asking what they saw in the results.",
        skill: "Finding where people leave",
        day: 8,
      },
      {
        id: "rank",
        question: "Idea A helps 10,000 people a little and takes a week. Idea B helps 500 people a lot and takes three months. Which comes first?",
        options: [
          "A, because it reaches many people for little effort",
          "B, because it makes a deeper difference",
          "Whichever your manager likes more",
        ],
        best: 0,
        why: "Weigh how many people it helps, how much, and how long it takes. B may still be worth doing, but A earns you results while you plan it.",
        skill: "Ranking ideas",
        day: 15,
      },
      {
        id: "pushback",
        question: "You share your idea and the interviewer says, “I don’t think users want that.” What do you do?",
        options: [
          "Drop it and suggest something else",
          "Explain again why it’s a good idea",
          "Ask what makes them doubt it, then say how you’d check",
        ],
        best: 2,
        why: "They’re often testing how you take a challenge. Stay curious, then offer a quick way to find out who’s right.",
        skill: "Handling pushback",
        day: 17,
      },
    ],
    [
      {
        id: "ideas",
        question: "You’ve thought of one good feature. What should you do next?",
        options: [
          "Describe it in full detail",
          "Think of two quite different ideas, then choose",
          "Ask the interviewer whether they like it",
        ],
        best: 1,
        why: "With only one idea, there’s nothing to choose between. Comparing three shows how you decide, which is what they’re listening for.",
        skill: "Comparing ideas",
        day: 4,
      },
      {
        id: "judge",
        question: "You’re launching a new checkout page. When do you decide what success looks like?",
        options: [
          "After seeing the first week’s numbers",
          "Once users start sending feedback",
          "Before it launches",
        ],
        best: 2,
        why: "If you decide afterwards, it’s easy to pick whichever number went up. Choosing first keeps you honest.",
        skill: "Judging a launch",
        day: 12,
      },
      {
        id: "tradeoff",
        question: "A longer sign-up form stops fake accounts, but fewer real people finish it. What do you tell your team?",
        options: [
          "Which one matters more right now, and what you’d give up for it",
          "That you’ll find a way to get both",
          "That it depends on many things",
        ],
        best: 0,
        why: "A trade-off means losing something. Say what you’d choose, what it costs, and what would change your mind.",
        skill: "Explaining a trade-off",
        day: 18,
      },
      {
        id: "no",
        question: "The sales head wants a feature for one client by Friday. It would delay your launch. What do you do?",
        options: [
          "Say yes, to keep the client happy",
          "Find out what the client needs, and show what it would delay",
          "Say no, because the plan is already fixed",
        ],
        best: 1,
        why: "There may be a smaller way to help. If not, showing what it would delay makes your no easier to accept.",
        skill: "Saying no kindly",
        day: 19,
      },
      {
        id: "why",
        question: "“Why product management?” Which answer works best?",
        options: [
          "You enjoy leading people and making decisions",
          "It’s a growing field with good pay",
          "A problem you noticed, and what you did about it",
        ],
        best: 2,
        why: "Anyone can say they like leading. A real example shows you already think this way.",
        skill: "Answering “Why PM?”",
        day: 23,
      },
    ],
  ],
  interview: {
    question: "Five hostel friends want one late-night Swiggy order, but splitting it is a pain. What would you build?",
    checks: ["Who exactly has the problem", "Why your idea beats the others", "How you'd know it worked"],
    href: `${PREPARE_ME}/pm`,
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. Recheck every month: NextLeap and Airtribe were offer prices.
    checked: "21 December 2026",
    list: [
      {
        provider: "Great Learning Academy",
        programme: "Product Management",
        fee: "Free",
        detail: "About 4 hours, recorded. The certificate costs extra.",
        url: "https://www.mygreatlearning.com/academy/learn-for-free/courses/product-management",
      },
      {
        provider: "NPTEL, IIT Roorkee",
        programme: "Product and Brand Management",
        fee: "Free",
        detail: "60 recorded lessons. Leans towards marketing.",
        url: "https://nptel.ac.in/courses/110107161",
      },
      {
        provider: "NextLeap",
        programme: "Product Manager Fellowship",
        fee: "\u20b944,990",
        detail: "Offer price, due to rise after 27 December. 16 weeks, live classes, placement support.",
        url: "https://nextleap.app/course/product-management-course",
      },
      {
        provider: "HelloPM",
        programme: "Flagship programme",
        fee: "\u20b975,000",
        detail: "Includes GST. 15 weeks, live weekend classes, placement support.",
        url: "https://hellopm.co/",
      },
      {
        provider: "Airtribe",
        programme: "AI-First Product Management",
        fee: "\u20b91,44,999",
        detail: "Offer price. 16 weeks, live sessions, career support.",
        url: "https://www.airtribe.live/courses/product-management-launchpad",
      },
      {
        provider: "ISB Online",
        programme: "Product Management",
        fee: "\u20b91,59,900",
        detail: "Plus GST. 16 weeks, mostly recorded. For graduates and diploma holders. No placement service.",
        url: "https://online-er.isb.edu/product-management/index.php",
      },
    ],
  },
  product: {
    name: "Get started in PM",
    summary:
      "Prepare Me gets you ready for product manager interviews in 3 months, with one small task a day. You answer, and we tell you what to fix.",
    how: [
      { title: "Learn one thing", text: "A 2-minute lesson with a weak and a strong answer side by side, then a quick quiz." },
      { title: "Answer it", text: "One interview question. Say your answer out loud, or type it, as you would in the room." },
      { title: "See what to fix", text: "Honest feedback: what worked, what was missing, and a score out of 10 you can watch go up." },
      { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see the difference from Day 1." },
    ],
    learn: [
      { skill: "Product sense", covers: "Understand users, pick the right problem, and give ideas you can defend." },
      { skill: "Numbers", covers: "Choose what to measure, find why a number dropped, and work out guesstimates step by step." },
      { skill: "Judgement", covers: "Weigh trade-offs, cut scope, handle pushback and say no kindly." },
      { skill: "Working with a team", covers: "Talk with engineers in plain words and agree a plan everyone can build." },
      { skill: "Your story", covers: "Answer \u201cwhy PM?\u201d, tell stories from your own life, and ask good questions back." },
    ],
    months: [
      { month: 1, title: "The basics", when: "Opens 9 February", weeks: ["Product sense", "Metrics and root cause", "Judgement under pressure", "Your stories and the final mock"] },
      { month: 2, title: "Real companies", when: "Opens in March", weeks: ["Users you don't know", "Numbers, deeper", "Working with engineers", "Company week"] },
      { month: 3, title: "Interview-ready", when: "Opens in April", weeks: ["Planning ahead", "Products that use AI", "Your applications", "The final interviews"] },
    ],
    start: [
      "Prepare Me opens in your phone's browser. There's nothing to download, and you can add it to your home screen like an app.",
      "Day 1 is one interview about an app you know: five questions, about 6 minutes, no sign-up.",
      "You'll get your score and the one thing to fix first. Then you decide if you want the rest.",
    ],
    companies: [
      { from: "Indian", names: ["Swiggy", "Zepto", "Flipkart", "PhonePe", "Zomato", "Myntra", "IRCTC"] },
      { from: "Global", names: ["Spotify", "Airbnb", "Uber", "Amazon", "Starbucks", "Duolingo"] },
      { from: "Classic", names: ["Myntra closing its website", "How Instagram began", "Snapchat's redesign"] },
    ],
    // The same terms as OFFER, in a student's words. The last figure is the cheapest paid course in the list above.
    cost: [
      "Day 1 is free. Start now.",
      "Month 1 opens on 9 February, free for our founding students. Months 2 and 3 follow in March and April.",
      "After that it's \u20b9299 a month, and you can stop any time. The paid courses we checked start at \u20b944,990.",
    ],
    about: "We're not an institute. We're small, and we do one thing: get you ready to answer.",
    cta: "Start Day 1",
    href: `${PREPARE_ME}/pm`,
    price: OFFER,
  },
  // Said on stage in Washington, 9 March 2020. Reported word for word by CNBC:
  // cnbc.com/2020/03/09/elon-musk-says-college-is-for-fun-not-for-learning-echoing-thiel.html
  quote: { words: "You don't need college to learn stuff.", who: "Elon Musk", where: "Satellite 2020 conference" },
  weeks: [
    { week: 1, title: "Product sense", days: [
      { day: 1, title: "Your first interview" },
      { day: 2, title: "Clarify before you solve" },
      { day: 3, title: "Pick one user" },
      { day: 4, title: "Give three ideas, then choose one" },
      { day: 5, title: "Put the whole answer together" },
      { day: 6, title: "Week 1 mock interview" },
      { day: 7, title: "Your resume and your plan" },
    ] },
    { week: 2, title: "Metrics and root cause", days: [
      { day: 8, title: "Find where users drop off" },
      { day: 9, title: "Choose a North Star and a guardrail" },
      { day: 10, title: "Find out why a number dropped" },
      { day: 11, title: "Estimate any number, step by step" },
      { day: 12, title: "Decide how you'll judge a launch" },
      { day: 13, title: "Week 2 mock" },
      { day: 14, title: "Review" },
    ] },
    { week: 3, title: "Judgement under pressure", days: [
      { day: 15, title: "Rank ideas with RICE" },
      { day: 16, title: "Cut scope to ship sooner" },
      { day: 17, title: "Handle pushback calmly" },
      { day: 18, title: "Explain a trade-off in a minute" },
      { day: 19, title: "Say no, kindly and clearly" },
      { day: 20, title: "Week 3 mock" },
      { day: 21, title: "Review" },
    ] },
    { week: 4, title: "Your stories and the final mock", days: [
      { day: 22, title: "Tell a story with STAR" },
      { day: 23, title: "Answer \"Why product management?\"" },
      { day: 24, title: "Turn your resume into stories" },
      { day: 25, title: "Ask your interviewer good questions" },
      { day: 26, title: "Put it all together" },
      { day: 27, title: "Final mock" },
      { day: 28, title: "Your results" },
    ] },
  ],
};
