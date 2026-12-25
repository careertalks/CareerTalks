import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// Business & startups has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "business-entrepreneurship").
// Every question tests what a business analyst, management trainee or founder's office hire is asked: breaking problems down,
// business numbers, Excel, priorities, testing an idea.
export const BUSINESS_SECTOR: Sector = {
  slug: "business-entrepreneurship",
  title: "Business and startups",
  metaDescription:
    "See business news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what business and startup courses in India charge.",
  newsTitle: "Business news worth talking about",
  quiz: [
    [
      {
        id: "sales-drop",
        question: "A café chain's sales fell 15% last month. What do you check first?",
        options: ["Run a discount to bring sales back", "Whether it's every café or a few, and whether fewer people came or each spent less", "Change the menu"],
        best: 1,
        why: "Sales are customers times what each one spends. Splitting by café, then into those two parts, points to the cause before you spend money fixing the wrong thing.",
        skill: "Breaking a problem down",
        tip: "Split sales into number of customers and average bill, then by location.",
      },
      {
        id: "profit",
        question: "A company's sales went up 20%, but its profit fell. How can that happen?",
        options: ["It can't, more sales always means more profit", "Costs rose faster than sales, or bigger discounts bought the growth", "Profit always lags a year behind sales"],
        best: 1,
        why: "Growth bought with discounts, or costs that grow faster than sales, can shrink profit. That's why analysts always look at costs next to sales.",
        skill: "Sales versus profit",
        tip: "Whenever sales change, check costs and discounts next to them.",
      },
      {
        id: "unit",
        question: "You sell a box for ₹200. Making and delivering it costs ₹230. What happens if you sell many more?",
        options: ["You'll make a profit once you're big", "You'll lose more money, unless the cost of each box falls", "Nothing changes"],
        best: 1,
        why: "Each sale loses ₹30, so more sales mean bigger losses. Growing only helps if the cost per box falls below the price. This is called unit economics.",
        skill: "Unit economics",
        tip: "Work out what you earn or lose on one order before planning to grow.",
      },
      {
        id: "guesstimate",
        question: "An interviewer asks how many gym memberships could be sold in a city of 10 lakh people. What's the best start?",
        options: ["Say a number quickly", "Break it down: adults, how many can afford it, how many would want it", "Say you'd look it up"],
        best: 1,
        why: "Nobody expects the exact number. They want to see you break a big question into small steps and say your guesses out loud.",
        skill: "Guesstimates",
        tip: "Say each step and each guess out loud. The method matters more than the answer.",
      },
      {
        id: "priorities",
        question: "On your first day, the founder gives you five urgent tasks. What do you do?",
        options: ["Do them in the order you got them", "Ask which matters most this week, and agree what can wait", "Stay late and try to finish all five"],
        best: 1,
        why: "Not everything urgent is important. Agreeing on the order early means you finish what matters, and the founder knows what's coming when.",
        skill: "Choosing what comes first",
        tip: "Rank tasks by impact and deadline, then confirm the order with your manager.",
      },
    ],
    [
      {
        id: "pivot",
        question: "You have 5,000 orders in a spreadsheet. What's the quickest way to see total sales by city?",
        options: ["Add them up by hand", "A pivot table", "Sort by city and count the rows"],
        best: 1,
        why: "A pivot table groups and adds up thousands of rows in seconds. Business analyst tests often ask for exactly this.",
        skill: "Excel basics",
        tip: "Practise pivot tables and lookups (VLOOKUP or XLOOKUP) until they're automatic.",
      },
      {
        id: "make-a-call",
        question: "Your manager wants a recommendation by tomorrow, but some of the data is missing. What do you do?",
        options: ["Ask for more time until all the data is in", "Give your best recommendation, say what you assumed, and what would change your mind", "Send all the data and let them decide"],
        best: 1,
        why: "Data is rarely complete. A clear answer with honest assumptions is useful today, and shows you can think for yourself.",
        skill: "Making a recommendation",
        tip: "Start with your answer, then give the reasons and the gaps.",
      },
      {
        id: "repeat",
        question: "A new grocery delivery service gets few repeat orders. Who should you talk to first?",
        options: ["The investors", "Customers who ordered once and never came back", "Competitors' customers"],
        best: 1,
        why: "People who tried it and left know exactly what went wrong. Their answers show whether it's price, delivery, quality or something else.",
        skill: "Talking to customers",
        tip: "Ask people what they actually did and why, not what they might do.",
      },
      {
        id: "test-idea",
        question: "You want to start a tiffin service for students. What's the cheapest way to test the idea?",
        options: ["Build an app first", "Take pre-orders from 20 students for a week over WhatsApp", "Survey 500 people"],
        best: 1,
        why: "People say yes in surveys but don't always pay. A week of real orders shows if they'll pay, for almost no money.",
        skill: "Testing an idea cheaply",
        tip: "Check people will pay before you build anything.",
      },
      {
        id: "why-startup",
        question: "“Why do you want to work at a startup?” Which answer works best?",
        options: ["Startups grow fast, and I want to learn", "Something you started or ran, what went wrong, and what you'd do differently", "I don't want a boring corporate job"],
        best: 1,
        why: "Everyone says they want to learn. Something you ran yourself, mistakes included, shows you can work with little help and own the result.",
        skill: "Answering “Why a startup?”",
        tip: "Prepare one true story of something you ran, including what failed.",
      },
    ],
  ],
  interview: {
    question: "A cloud kitchen's orders dropped 20% in two weeks. As its business analyst, how would you find out why?",
    checks: [
      "Split the orders: by area, time of day, dish and delivery app",
      "Check for a change on your side before blaming competitors",
      "Say what you'd do next, and how you'd know it worked",
    ],
    weak: "I'd run a 30% discount and more ads on the delivery apps to bring orders back.",
    strong:
      "First I'd check whether the drop is everywhere, or in one area, one time of day, or one delivery app. Then I'd look for a change on our side, like a price rise, a dish taken off the menu, slower deliveries or falling ratings, before blaming competitors. If it's one app, and our rating there fell after slow deliveries, I'd fix the kitchen's preparation time, then track orders and ratings on that app over the next two weeks.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about business
    // analysis or starting a business, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: IIM Indore, IIM Trichy, IIM Ahmedabad and ISB analytics programmes (1 to 2 years' work
    // needed); IIT Kanpur (admissions closed, or no fee on its page); founder's office courses (fee only on aggregators).
    list: [
      {
        provider: "IIBA",
        programme: "Entry Certificate in Business Analysis (ECBA)",
        fee: "US$395",
        detail: "Priced in US dollars, with the first year of IIBA membership included. An online exam you study for yourself. No experience needed.",
        url: "https://www.iiba.org/business-analysis-certifications/certification-fees/",
      },
      {
        provider: "ISB Online (with Emeritus)",
        programme: "Applied Business Analytics",
        fee: "\u20b91,20,980",
        detail: "Plus GST. 14 weeks online, 4 to 6 hours a week, mostly recorded, with 13 live sessions. For any graduate, no coding needed. No placement service.",
        url: "https://online-er.isb.edu/applied-business-analytics",
      },
      {
        provider: "ISB",
        programme: "I-Venture Immersive",
        fee: "\u20b96.5 lakh",
        detail: "Plus GST, including a room on campus. 6 months in Hyderabad. Only for founders whose startup already has users or revenue. Scholarships available. Not a job programme.",
        url: "https://www.isb.edu/en/study-isb/ivi/i-venture-immersive.html",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Business",
    summary:
      "We're building Prepare Me for business and startup jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Business analyst", "Management trainee", "Founder's office associate"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like splitting a sales drop into customers and bill size, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question, case or guesstimate. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your thinking and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Breaking problems down", covers: "Find why a number moved, and lay out a case answer step by step." },
        { skill: "Business numbers", covers: "Sales, costs, margins, unit economics, and guesstimates worked out out loud." },
        { skill: "Excel and data", covers: "Pivot tables, lookups, and simple charts that make one clear point." },
        { skill: "Startup work", covers: "Test an idea cheaply, talk to customers, and juggle a founder's priorities." },
        { skill: "Clear updates and your story", covers: "Start with your answer, write a short update, and say why business or startups." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Breaking problems down", "Business numbers", "Guesstimates", "Your stories and a full mock"],
          sample: "How many cups of tea are sold in a day outside a big college? Walk me through how you'd work it out.",
        },
        {
          month: 2,
          title: "Real cases",
          weeks: ["Excel and data questions", "Growth and pricing cases", "Operations: supply, delivery and costs", "Case interviews, start to finish"],
          sample: "A grocery app wants to cut delivery costs by 10% without slower deliveries. Where would you look?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Founder's office work: plans, updates, priorities", "AI tools at work, and checking them", "Your applications", "The final interviews"],
          sample: "Your founder wants to launch in a second city next month. What would you want to know first?",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want to build products instead? You can practise for product manager interviews now."
      : `Want to build products instead? PM practice opens ${PM_OPENS}.`,
  },
};
