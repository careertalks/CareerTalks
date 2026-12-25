import type { Sector } from "./types";

// Retail & logistics has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "retail-logistics").
// Every question tests what an entry supply chain, store operations or demand planning hire is asked.
export const RETAIL_SECTOR: Sector = {
  slug: "retail-logistics",
  title: "Retail and logistics",
  metaDescription:
    "See retail and logistics news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what supply chain courses in India charge.",
  newsTitle: "Retail and logistics news worth talking about",
  quiz: [
    [
      {
        id: "late",
        question: "Late deliveries doubled this week. What do you check first?",
        options: ["Hire more delivery staff", "Whether it's one warehouse, one area or one courier partner, or everywhere", "Send customers an apology"],
        best: 1,
        why: "If one warehouse or courier is behind, the fix is there. If it's everywhere, look at something shared, like a system change or a sale. Splitting first saves money and time.",
        skill: "Finding where delays happen",
        tip: "Split late orders by warehouse, area and courier before guessing a cause.",
      },
      {
        id: "stock",
        question: "One shampoo keeps running out in your store, while another sits unsold for months. What do you change?",
        options: ["Order more of both", "Order each according to how fast it sells, and cut back the slow one", "Only put the slow one on sale"],
        best: 1,
        why: "Stock should follow what sells. Too little of a fast seller loses sales, and too much of a slow one ties up money and shelf space.",
        skill: "Managing stock",
        tip: "Know what stock turnover and reorder level mean.",
      },
      {
        id: "footfall",
        question: "20% more people visited your store this month, but sales didn't change. What does that suggest?",
        options: ["The store is doing well", "More people came but fewer bought. Check missing stock, long billing queues or prices", "You need more ads"],
        best: 1,
        why: "Sales are visitors times the share who buy times the average bill. If visitors rose and sales didn't, something stopped people buying once they were inside.",
        skill: "Reading store numbers",
        tip: "Know footfall, conversion and average bill, and how they make up sales.",
      },
      {
        id: "layout",
        question: "Pickers in your warehouse spend most of their time walking. What helps most?",
        options: ["Hire more pickers", "Keep the fastest-selling items closest to packing", "Ask them to walk faster"],
        best: 1,
        why: "A few items make up most orders. Putting them near packing cuts walking for most orders without hiring anyone.",
        skill: "Warehouse layout",
        tip: "Learn ABC analysis: sorting items into fast, medium and slow sellers.",
      },
      {
        id: "festive",
        question: "The Diwali rush is coming. When should a store start planning its stock?",
        options: ["A week before", "Weeks or months before, using last year's sales and how long suppliers take to deliver", "When the shelves start to empty"],
        best: 1,
        why: "Suppliers are busy before festivals too, so orders take longer. Planning early from last year's sales means the right stock arrives in time.",
        skill: "Planning for busy seasons",
        tip: "Know what lead time means: how long from placing an order to stock on the shelf.",
      },
    ],
    [
      {
        id: "returns",
        question: "On your shopping app, one shoe model is returned far more often than others. What's the likely cause?",
        options: ["Customers are fussy", "Its size chart may be wrong. Check the reasons customers give for returning it", "Stop selling it"],
        best: 1,
        why: "Return reasons usually point straight at the problem: wrong size, poor photos, or damage in delivery. Each needs a different fix.",
        skill: "Reading returns",
        tip: "Always read the reasons for returns, not just how many there are.",
      },
      {
        id: "rail",
        question: "Sending goods by rail instead of road is 15% cheaper but takes two more days. When is it worth it?",
        options: ["Always, cheaper is better", "For goods that aren't urgent, when the stock can cover the extra two days", "Never, slower is worse"],
        best: 1,
        why: "Saving money is only good if shelves don't run empty while you wait. The right answer depends on how urgent the goods are and how much stock you hold.",
        skill: "Weighing cost against time",
        tip: "For any change, ask what it does to cost, time and stock levels.",
      },
      {
        id: "forecast",
        question: "Your forecast said you'd sell 1,000 units this month. You sold 1,400. What do you do?",
        options: ["Nothing, it's good news", "Find out what drove it, such as a sale, the weather or a competitor running out, and update the forecast", "Blame the forecasting tool"],
        best: 1,
        why: "If a one-off event caused the jump, next month will be different. Knowing the cause stops the forecast from being fooled next time.",
        skill: "Demand planning",
        tip: "Note one-off causes so they don't distort the next forecast.",
      },
      {
        id: "shrinkage",
        question: "A stock count finds 3% fewer items than the system says you have. What could cause it?",
        options: ["Only theft", "Theft, damage, or mistakes when goods arrive or are billed. Check where the gap shows up", "A bug in the system"],
        best: 1,
        why: "This gap is called shrinkage, and it has several causes. Finding where it appears, such as one store, one shift or one supplier, points to the cause.",
        skill: "Finding stock gaps",
        tip: "Know what shrinkage means, and its most common causes.",
      },
      {
        id: "why-retail",
        question: "“Why retail and logistics?” Which answer works best?",
        options: ["Everyone needs to buy things", "Something you noticed in a shop or a delivery that could work better, and how you'd fix it", "There are lots of jobs"],
        best: 1,
        why: "Noticing a real problem, like a long billing queue or a late parcel, and thinking through a fix shows the curiosity these jobs need.",
        skill: "Answering “Why retail?”",
        tip: "Pick one real problem you've seen in a shop or a delivery, and think through how you'd fix it.",
      },
    ],
  ],
  interview: {
    question:
      "A quick-delivery app promises orders in 10 minutes. One of its small local warehouses is late on 30% of evening orders. How would you find out why?",
    checks: [
      "Time each step: picking, packing, waiting for a rider, the ride",
      "Split late orders by time and area",
      "Say what you'd change, and how you'd know it worked",
    ],
    weak: "I'd hire more delivery riders for the evening.",
    strong:
      "First I'd time each step for the late orders: picking, packing, waiting for a rider, and the ride itself. Then I'd split them by time and area, because evenings can mean too few riders, traffic in one area, or popular items stored far from packing. If most of the delay is pickers walking to fetch a few popular items, I'd move those items near the packing desk, then check the share of late orders over the next week.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about supply chain,
    // logistics or retail operations, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: AIMA retail PGCM (couldn't confirm the next intake); ASCM CSCP (fee page blocked);
    // IIM Indore, IIT Bombay and IIM Mumbai SCM programmes (1 to 3 years' work needed, or not open yet).
    list: [
      {
        provider: "Logistics Sector Skill Council",
        programme: "Online Certificate Programme (Logistics or E-commerce)",
        fee: "\u20b91,500",
        detail: "Per programme. Self-paced online, three 60-hour courses with online exams. Made for degree students who want a logistics job.",
        url: "https://education.lsc-india.com/online-programmes",
      },
      {
        provider: "CII Institute of Logistics",
        programme: "Certificate in Supply Chain Management (distance)",
        fee: "\u20b912,000",
        detail: "Plus GST. 6 months, distance learning. Open to final-year students and graduates of any subject.",
        url: "https://www.ciilogistics.com/downloads/education/course-details/CSCM.pdf",
      },
      {
        provider: "IIT Delhi CEP (with TeamLease)",
        programme: "Executive Programme in AI for Supply Chain and Operations",
        fee: "\u20b91,20,000",
        detail: "Plus GST. 6 months of live online classes. Open to any graduate. Apply by 15 January 2027. No placement service.",
        url: "https://cep.digivarsity.com/iit-delhi/executive-management-program-in-supply-chain-operations-analytics.html",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Retail & Logistics",
    summary:
      "We're building Prepare Me for retail and supply chain jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Supply chain and logistics executive", "Store operations trainee", "Inventory and demand planning analyst"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why a store with more visitors can sell less, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or case. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your thinking and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "How goods move", covers: "From factory to warehouse to shop or doorstep, and where delays usually happen." },
        { skill: "Stock and warehouses", covers: "Reorder levels, lead times, ABC analysis and warehouse layout." },
        { skill: "Store operations", covers: "Footfall, conversion and average bill, staffing, and stock that goes missing." },
        { skill: "Demand planning", covers: "Forecast sales, plan for festive rushes, and learn from the months you got wrong." },
        { skill: "Excel and your story", covers: "Pivot tables and simple charts, and your answer to “why retail and logistics?”" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How goods move", "Stock and reorder levels", "Store numbers", "Your stories and a full mock"],
          sample: "One item keeps running out while another sits unsold for months. What would you change?",
        },
        {
          month: 2,
          title: "Real cases",
          weeks: ["Warehouses and delivery", "Demand planning", "Returns and costs", "Case interviews, start to finish"],
          sample: "Rail is 15% cheaper than road but two days slower. Would you switch? What would you want to know first?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Planning for the festive season", "Quick delivery, and AI tools in supply chains", "Your applications", "The final interviews"],
          sample: "Late deliveries doubled this week. What do you check, and in what order?",
        },
      ],
    },
  },
};
