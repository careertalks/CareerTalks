import type { Sector } from "./types";

// Finance & accounting has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "finance-accounting").
// Every question tests what an audit associate, financial analyst or accounts and tax executive is asked.
export const FINANCE_SECTOR: Sector = {
  slug: "finance-accounting",
  title: "Finance and accounting",
  metaDescription:
    "See finance news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what finance and accounting courses in India charge.",
  newsTitle: "Finance news worth talking about",
  quiz: [
    [
      {
        id: "profit-cash",
        question: "A company made a profit this year but has almost no cash in the bank. How can that happen?",
        options: ["It can't, profit is cash", "Customers haven't paid yet, or money went into stock or machines", "The accountant made a mistake"],
        best: 1,
        why: "Profit counts sales when they're made, not when the money arrives. Unpaid customer bills, extra stock or new machines all use cash without lowering profit.",
        skill: "Profit versus cash",
        tip: "Learn to read a cash flow statement next to the profit and loss account.",
      },
      {
        id: "three-statements",
        question: "Which statement shows what a company owns and owes on one day?",
        options: ["The profit and loss account", "The balance sheet", "The cash flow statement"],
        best: 1,
        why: "The balance sheet is a snapshot of assets, liabilities and equity on one date. The other two show what happened over a period.",
        skill: "The three financial statements",
        tip: "Be able to say in one line what each statement shows, and how they link.",
      },
      {
        id: "audit-sample",
        question: "As an audit associate, you can't check all 20,000 invoices. What do you do?",
        options: ["Check the first 100", "Pick a sample that covers the large and unusual ones, plus some chosen at random", "Trust the company's own checks"],
        best: 1,
        why: "Auditors test a sample chosen so that big or odd items aren't missed, and a random part keeps the test fair. The first 100 could all be from one week.",
        skill: "Audit sampling",
        tip: "Know why auditors sample, and how they pick what to test.",
      },
      {
        id: "gst",
        question: "A shop pays \u20b9180 GST when buying stock and collects \u20b9300 GST when selling it. How much does it pay the government?",
        options: ["\u20b9300", "\u20b9120, after claiming credit for the \u20b9180 it already paid", "\u20b9480"],
        best: 1,
        why: "This is input tax credit: GST paid on purchases is set off against GST collected on sales, so tax is paid only on the value added.",
        skill: "GST basics",
        tip: "Practise input tax credit with small numbers until it's quick.",
      },
      {
        id: "mismatch",
        question: "The bank statement shows \u20b915,000 less than the company's cash book. What do you check first?",
        options: ["Assume someone stole it", "Cheques issued but not yet cleared, bank charges, and entries missed on either side", "Change the cash book to match"],
        best: 1,
        why: "Gaps between the books and the bank are usually timing or missed entries. A bank reconciliation lists each one before anyone assumes fraud.",
        skill: "Bank reconciliation",
        tip: "Do one bank reconciliation by hand so you know every usual difference.",
      },
    ],
    [
      {
        id: "ratio",
        question: "A company's current ratio fell from 2 to 0.8. What does that suggest?",
        options: ["It's doing better", "It may struggle to pay bills due in the next year", "Nothing important"],
        best: 1,
        why: "The current ratio compares what the company will receive soon with what it owes soon. Below 1 means short-term debts are bigger than short-term assets.",
        skill: "Reading ratios",
        tip: "Know the current ratio, debt to equity and profit margin, and what a big change in each means.",
      },
      {
        id: "forecast",
        question: "Your manager asks you to forecast next year's sales for a chain of 40 stores. Where do you start?",
        options: ["Add 10% to this year", "Break it down: sales per store, new stores opening, and what's changing in prices and demand", "Ask the stores to guess"],
        best: 1,
        why: "A forecast built from parts can be checked and changed. A flat 10% can't be explained when someone asks why.",
        skill: "Building a forecast",
        tip: "Build one simple forecast in Excel from its drivers: units, price and number of stores.",
      },
      {
        id: "pressure",
        question: "The client's finance head asks you to skip one audit check because the deadline is tomorrow. What do you do?",
        options: ["Skip it to keep the client happy", "Tell your senior, and agree how to finish the check or note it properly", "Quietly mark it as done"],
        best: 1,
        why: "An auditor's sign-off is only worth something if the checks were really done. Your senior decides how to handle the deadline, not the client.",
        skill: "Independence under pressure",
        tip: "Prepare one story of saying no politely when someone pushed you to cut a corner.",
      },
      {
        id: "excel",
        question: "You need to match 3,000 invoice numbers in one sheet against payments in another. What's the quickest way?",
        options: ["Check them one by one", "A lookup formula, such as XLOOKUP or VLOOKUP", "Print both and compare"],
        best: 1,
        why: "A lookup matches thousands of rows in seconds and shows which ones are missing. Finance interviews often include an Excel test like this.",
        skill: "Excel for finance",
        tip: "Practise lookups, pivot tables and SUMIF until you can do them without searching.",
      },
      {
        id: "why-finance",
        question: "\u201cWhy finance?\u201d Which answer works best?",
        options: ["Finance jobs pay well", "Something you did with numbers that mattered, like managing an event budget, and what it taught you", "I'm good at maths"],
        best: 1,
        why: "A real example shows you enjoy the work, not just the pay. Small is fine, if it's true and you can explain what you learned.",
        skill: "Answering \u201cWhy finance?\u201d",
        tip: "Prepare one true story of handling money or numbers that people relied on.",
      },
    ],
  ],
  interview: {
    question: "A company's sales went up 25% this year, but it is short of cash and struggling to pay suppliers. How would you find out why?",
    checks: [
      "Compare profit with cash flow",
      "Check customer payments, stock and big spending",
      "Say what you'd suggest, and how you'd know it worked",
    ],
    weak: "The company should take a bank loan to pay its suppliers.",
    strong:
      "First I'd compare profit with cash flow, since growing sales can still use up cash. Then I'd check three places money gets stuck: customers taking longer to pay, more stock sitting in warehouses, and big spending on machines or new branches. If customers now take 90 days instead of 45, I'd suggest tighter credit terms or chasing old bills, then track how many days customers take to pay each month.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: ICMAI GST certificate (for CMA members and students only); ICSI GST batch and NSE Academy
    // courses (fee couldn't be confirmed on their own pages); IIM Ahmedabad, Kozhikode and Indore finance programmes (2 to 3+ years' work needed);
    // Corporate Finance Institute (discounted price with no end date).
    checked: "25 December 2026",
    list: [
      {
        provider: "NISM",
        programme: "Research Analyst Certification (Series XV)",
        fee: "\u20b91,500",
        detail: "For the exam, including tax; payment gateway charges extra. A 2-hour online-proctored or centre test, no course included. Open to anyone. Valid 3 years. Useful for financial analyst and research jobs.",
        url: "https://www.nism.ac.in/research-analyst-certification-examination/",
      },
      {
        provider: "Tally Education",
        programme: "TallyPrime with GST Fundamentals",
        fee: "\u20b93,600",
        detail: "Plus 18% GST. About 35 hours online and self-paced, with an assessment and a certificate. Open to students. Covers the accounts software many small firms use.",
        url: "https://tallyeducation.com/tepl/online-courses/tallyprime-with-gst-fundamentals/",
      },
      {
        provider: "EY India (FAAS Learning Solutions)",
        programme: "Certificate in Financial Modelling and Valuation",
        fee: "\u20b915,000",
        detail: "Plus taxes. 37+ hours of self-paced video with 6 months' access and an online test. Open to graduates with no work experience. No placement service.",
        url: "https://www.ey.com/en_in/services/ey-faas-learning-solutions/e-learning-certification-in-financial-modelling-and-valuation",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Finance",
    summary:
      "We're building Prepare Me for finance and accounting jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Audit associate", "Financial analyst", "Accounts and tax executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why a profitable company can run out of cash, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question, case or number problem. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your reasoning and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Financial statements", covers: "Read a balance sheet, a profit and loss account and a cash flow statement, and say how they link." },
        { skill: "Accounting and tax", covers: "Journal entries, reconciliations, GST and TDS basics, in words you can explain." },
        { skill: "Audit", covers: "What auditors check, how they pick samples, and how to stay firm under deadline pressure." },
        { skill: "Analysis and Excel", covers: "Ratios, simple forecasts and valuation basics, built quickly in Excel." },
        { skill: "Your story", covers: "Your articleship or internship stories, \u201cwhy finance?\u201d, and good questions to ask back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["The three financial statements", "Accounting entries and reconciliations", "GST and TDS basics", "Your stories and a full mock"],
          sample: "A company made a profit this year but has almost no cash. Explain how that can happen.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["How an audit works", "Ratios and reading a company", "Excel and forecasting", "Finance cases, start to finish"],
          sample: "You can only test 60 of a client's 20,000 invoices. Which ones do you pick, and why?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Valuation basics", "AI tools in finance, and checking their work", "Your applications", "The final interviews"],
          sample: "A client wants to buy a small company. What would you look at first to judge if the price is fair?",
        },
      ],
    },
  },
};
