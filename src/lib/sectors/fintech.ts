import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// Fintech has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "fintech").
// Every question tests a decision someone in these entry jobs makes: risk and fraud, credit, KYC and compliance.
export const FINTECH_SECTOR: Sector = {
  slug: "fintech",
  title: "Fintech",
  metaDescription:
    "See fintech news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what fintech courses in India charge.",
  newsTitle: "Fintech news worth talking about",
  quiz: [
    [
      {
        id: "upi-failures",
        question: "UPI payment failures on your app doubled this morning. What do you check first?",
        options: [
          "Roll back yesterday's app update",
          "Whether the failures come from one bank or from all of them",
          "How many customers have complained",
        ],
        best: 1,
        why: "If one bank's payments are failing, the problem is probably on that bank's side. If every bank is failing, look at your own app. Splitting it first saves hours.",
        skill: "Finding the cause of a problem",
        tip: "Split the numbers (by bank, city, app version) before guessing a cause.",
      },
      {
        id: "approvals",
        question: "A lending app made its form shorter, and loan approvals went up 30%. Is that good news?",
        options: [
          "Yes, more loans means more money",
          "Only if the new borrowers repay as well as the old ones",
          "No, a shorter form is always riskier",
        ],
        best: 1,
        why: "More approvals look good on day one. Missed repayments show up months later. In lending you judge growth and risk together.",
        skill: "Weighing growth against risk",
        tip: "For any lending change, ask what it does to repayments, not just to approvals.",
      },
      {
        id: "kyc",
        question: "Why does an app ask for your PAN and Aadhaar before you can invest or borrow?",
        options: [
          "To send you better offers",
          "Because the rules say it must know who its customers are, to stop fraud and money laundering",
          "To work out your credit score",
        ],
        best: 1,
        why: "This is KYC, short for Know Your Customer. Regulators such as RBI and SEBI require it, so that accounts can't be opened in fake names or used to move stolen money.",
        skill: "Knowing why KYC exists",
        tip: "Be able to say, in one line each, what KYC and anti-money-laundering checks are for.",
      },
      {
        id: "false-positives",
        question: "A stricter fraud check stops more scams, but also blocks some honest payments. How do you judge it?",
        options: [
          "Count both: scams stopped, and honest customers wrongly blocked",
          "Block as many payments as you can, to be safe",
          "Wait to see how many customers complain",
        ],
        best: 0,
        why: "Every fraud rule makes two kinds of mistakes. Blocking honest people costs money and trust too, so you weigh both before choosing.",
        skill: "Seeing both sides of a fraud rule",
        tip: "Learn the two mistakes a check can make: missing a fraud, and blocking an honest customer.",
      },
      {
        id: "loan-maths",
        question:
          "A lender gives 1,000 loans of ₹10,000. 950 are repaid, earning ₹1,500 each in interest and fees. 50 are never repaid. Before running costs, does it make money?",
        options: ["No, it loses about ₹5 lakh", "Yes, about ₹9 lakh", "You can't tell without more data"],
        best: 1,
        why: "It earns 950 × ₹1,500 = ₹14.25 lakh and loses 50 × ₹10,000 = ₹5 lakh, which leaves about ₹9.25 lakh. Interviewers like quick, rough sums said out loud.",
        skill: "Quick money maths",
        tip: "Practise rough sums out loud: what comes in, what is lost, what is left.",
      },
    ],
    [
      {
        id: "explain-upi",
        question: "“Explain UPI to my grandmother.” Which answer works best?",
        options: [
          "It's a payment system run by NPCI that uses virtual addresses on top of IMPS",
          "It lets you send money from your bank account to anyone's, in seconds, using their phone number or a QR code",
          "It's like Paytm or PhonePe",
        ],
        best: 1,
        why: "She wants to know what it does for her, not how it's built. Interviewers ask this to see if you can explain money simply to a customer.",
        skill: "Explaining money simply",
        tip: "Explain one product (UPI, a credit card, an EMI) in two plain sentences.",
      },
      {
        id: "mule",
        question: "An account suddenly gets many small deposits from strangers, then sends it all out the same day. What do you do?",
        options: [
          "Nothing, the amounts are small",
          "Message the customer to say they're under suspicion",
          "Flag it for review through your team's process, as a possible mule account",
        ],
        best: 2,
        why: "Money coming in from many strangers and leaving at once is a common sign of an account used to move scam money. You report it the proper way, and you don't warn the customer.",
        skill: "Spotting a suspicious pattern",
        tip: "Learn the common warning signs in payments, such as mule accounts, and what you do about them.",
      },
      {
        id: "thin-file",
        question: "Why might a lender look at more than a credit score?",
        options: [
          "Many first-time borrowers have no credit history, so other signs, like steady income, help",
          "Credit scores are usually wrong",
          "To slow down approvals on purpose",
        ],
        best: 0,
        why: "A student or first-job borrower often has no score at all. Lenders who can judge them in other ways can lend safely to people others turn away.",
        skill: "Thinking like a lender",
        tip: "Know what a credit score shows, and what a lender can check when someone has none.",
      },
      {
        id: "fraud-fell",
        question: "Card fraud losses fell 40% this quarter. Before you celebrate, what do you check?",
        options: [
          "Whether the team is happy with the result",
          "Whether total card spending fell too",
          "How the company's share price moved",
        ],
        best: 1,
        why: "If people spent less, fraud falls too. Fraud as a share of spending tells you whether things really got safer.",
        skill: "Reading a number fairly",
        tip: "Compare against the right base: fraud per ₹100 spent, not fraud alone.",
      },
      {
        id: "why-fintech",
        question: "“Why fintech?” Which answer works best?",
        options: [
          "Fintech is growing fast and pays well",
          "A money problem you or someone you know faced, and what you'd like to fix",
          "You've always loved technology",
        ],
        best: 1,
        why: "Anyone can say it's growing. A real problem you've seen, such as a parent's loan or a scam call, shows you understand who the product is for.",
        skill: "Answering “Why fintech?”",
        tip: "Prepare one short, true story about a money problem you've seen up close.",
      },
    ],
  ],
  interview: {
    question: "More student loans on your lending app are being repaid late this month. How would you find out why?",
    checks: [
      "Split the late loans to see where it's happening",
      "Check for a change on your side before blaming borrowers",
      "Say what you'd do next, and how you'd know it worked",
    ],
    weak: "I'd send more payment reminders and maybe stop lending to students, because students are risky borrowers.",
    strong:
      "First I'd check when it started, and whether it's all student loans or one group, such as one city, one college, or loans given after a certain date. Then I'd look for a change on our side, like a new approval rule or a moved repayment date, before blaming borrowers. If it's loans approved after we relaxed a rule, I'd tighten that rule, then watch next month's repayments to see if it worked.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about fintech
    // itself, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: IIBF Digital Banking (banking, not fintech); IIM Trichy and NISM (admissions closed);
    // ISB Online (5+ years' work needed); others whose fee was only on aggregators.
    list: [
      {
        provider: "IIBF",
        programme: "Certificate Examination in AML/KYC",
        fee: "\u20b91,600",
        detail: "Plus GST, per exam attempt (\u20b91,100 for IIBF members). An exam, with the study book sold separately. The standard certificate for KYC and compliance jobs.",
        url: "https://www.iibf.org.in/certificate-examination-in-AML-KYC",
      },
      {
        provider: "Imarticus Learning",
        programme: "Digital Finance & Fintech Operations Professional",
        fee: "\u20b91,49,000",
        detail: "3 months on weekdays or 6 months at weekends. For B.Com, BBA and finance graduates, freshers welcome. Placement support.",
        url: "https://imarticus.org/fintech-course/",
      },
      {
        provider: "IIM Calcutta (with Emeritus)",
        programme: "Executive Programme in FinTech and AI",
        fee: "\u20b91,64,900",
        detail: "Plus GST. 19 weeks online, mostly recorded. Aimed at working professionals. No placement service.",
        url: "https://iimcalcutta.emeritus.org/iimc-executive-programme-in-fintech-and-ai",
      },
      {
        provider: "IIT Kharagpur",
        programme: "Professional Certificate Programme in FinTech & AI",
        fee: "\u20b91,90,000",
        detail: "31 weeks, live online on Sunday mornings. For graduates of any subject, aimed at people a few years into work.",
        url: "https://online.iitkgp.ac.in/professional-certificate-programme-in-fintech-and-ai",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Fintech",
    summary:
      "We're building Prepare Me for fintech jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Risk and fraud analyst", "Credit analyst", "KYC and compliance analyst"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why a UPI payment fails or how a lender reads a credit report, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or case. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your reasoning and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "How money moves", covers: "UPI, cards, bank transfers, loans and KYC, explained simply enough that you can explain them back." },
        { skill: "Fraud and risk", covers: "Spot fraud patterns and mule accounts, weigh blocked fraud against blocked genuine customers, and say which rule you'd change." },
        { skill: "Credit", covers: "Judge a borrower with little credit history, and do EMI and interest maths quickly and out loud." },
        { skill: "Working with data", covers: "Excel and basic SQL, and finding out why a number like late repayments went up." },
        { skill: "Rules and your story", covers: "RBI rules in plain words, \u201cwhy fintech?\u201d, and stories from your own life." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How payments and loans work", "Fraud and risk", "Credit decisions", "Your stories and a full mock"],
          sample: "A customer says \u20b92,000 left their account but the shop never got it. What probably happened, and what do you tell them?",
        },
        {
          month: 2,
          title: "Real cases",
          weeks: ["KYC and compliance", "Excel and SQL questions", "Case interviews", "Fraud and credit rounds, start to finish"],
          sample: "Your fraud rule blocks 300 genuine customers a day. Do you loosen it? What would you want to know first?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["RBI rules that change the job", "How lenders use AI models", "Your applications", "The final interviews"],
          sample: "A new model approves loans faster but turns down more first-time borrowers. Is that a problem?",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want a product manager job at a fintech company? You can practise for that now."
      : `Want a product manager job at a fintech company? PM practice opens ${PM_OPENS}.`,
  },
};
