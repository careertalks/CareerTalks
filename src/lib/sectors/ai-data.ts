import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// Data and AI has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "ai-data-science").
// Every question tests what a data analyst or junior data scientist is asked: averages, cause, models, SQL, explaining.
export const AI_DATA_SECTOR: Sector = {
  slug: "ai-data-science",
  title: "AI and data science",
  metaDescription:
    "See data and AI news worth discussing, check your gaps with a quick quiz, try a real data interview question, and compare what data science courses in India charge.",
  newsTitle: "Data and AI news worth talking about",
  quiz: [
    [
      {
        id: "median",
        question: "A team of 10 has an average salary of ₹20 lakh, but nine of them earn about ₹8 lakh. What's the fairer number to report?",
        options: [
          "The average, ₹20 lakh",
          "The median, because one very high salary pulls the average up",
          "The highest salary",
        ],
        best: 1,
        why: "One person on a very high salary lifts the average far above what most people earn. The median, the middle value, shows the typical salary.",
        skill: "Picking the right average",
        tip: "Know when to use the mean and when the median, with one example of each.",
      },
      {
        id: "cause",
        question: "Sales went up the week a new ad ran. Did the ad cause it?",
        options: [
          "Yes, the timing proves it",
          "Not necessarily: check what else changed, or compare with people who didn't see the ad",
          "No, ads rarely work",
        ],
        best: 1,
        why: "A festival, a price cut or a competitor's problem could explain the rise. To show cause, you need a fair comparison, not just timing.",
        skill: "Telling cause from coincidence",
        tip: "For any “X caused Y” claim, list two other things that could explain Y.",
      },
      {
        id: "overfit",
        question: "Your model scores 99% on the data it learned from, but 70% on new data. What's likely happening?",
        options: [
          "The model is too simple",
          "It learned the training data by heart, noise included, so it doesn't generalise",
          "The new data must be wrong",
        ],
        best: 1,
        why: "This is overfitting. The model memorised its examples instead of learning the pattern. Simpler models, more data or regularisation usually help.",
        skill: "Spotting overfitting",
        tip: "Be able to explain overfitting in two sentences, and two ways to reduce it.",
      },
      {
        id: "sql",
        question: "In SQL, you want the number of orders in each city. What do you need?",
        options: ["ORDER BY city", "GROUP BY city, with COUNT", "WHERE city = 'all'"],
        best: 1,
        why: "GROUP BY puts the rows for each city together, and COUNT counts them. ORDER BY only sorts; it doesn't combine anything.",
        skill: "SQL basics",
        tip: "Practise GROUP BY, JOIN and WHERE until you can write them without looking.",
      },
      {
        id: "accuracy",
        question: "A fraud model is 99% accurate, but only 1% of payments are fraud. Is it a good model?",
        options: [
          "Yes, 99% is excellent",
          "Not yet: a model that never says “fraud” is also 99% accurate. Check how many frauds it catches",
          "No, it should be 100%",
        ],
        best: 1,
        why: "When one outcome is rare, accuracy hides failure. You check how many real frauds it catches, and how many honest payments it wrongly flags.",
        skill: "Choosing the right measure",
        tip: "Learn precision and recall with one everyday example, such as a spam filter.",
      },
    ],
    [
      {
        id: "dashboard",
        question: "Your manager asks for “a dashboard on sales”. What do you do first?",
        options: [
          "Build one with every chart you can make",
          "Ask what decision it should help with, and who will look at it",
          "Copy last year's report",
        ],
        best: 1,
        why: "A dashboard nobody uses is wasted work. Knowing the decision tells you which few numbers matter.",
        skill: "Understanding the question",
        tip: "Before any analysis, write one line: what decision will this help, and for whom?",
      },
      {
        id: "missing",
        question: "A tenth of your rows have the customer's age missing. What do you do?",
        options: [
          "Delete those rows straight away",
          "First check why they're missing and whether those rows differ, then decide",
          "Fill the gaps with 0",
        ],
        best: 1,
        why: "If, say, older customers skip the question, deleting or filling blindly skews your results. Understand the gap before you fix it.",
        skill: "Handling messy data",
        tip: "Know three ways to deal with missing values, and when each one is safe.",
      },
      {
        id: "ab-test",
        question: "In a test, a new button gets 52% clicks and the old one 50%, with 100 visitors each. Do you switch?",
        options: [
          "Yes, the new one won",
          "Not yet: with so few visitors, a 2-point gap could easily be chance",
          "No, 2 points is too small to matter",
        ],
        best: 1,
        why: "With 100 visitors each, results jump around by more than 2 points just by chance. You'd need far more visitors before trusting the gap.",
        skill: "Knowing when a result is real",
        tip: "Learn what statistical significance means in plain words, and why sample size matters.",
      },
      {
        id: "explain",
        question: "You need to explain your model to a sales manager. Which works best?",
        options: [
          "Walk through the settings you tuned",
          "What it predicts, how often it's right, and what they should do differently because of it",
          "Share the code so they can check it",
        ],
        best: 1,
        why: "They need to act on it, not build it. Plain words about what it does and how much to trust it make your work useful.",
        skill: "Explaining to people who don't code",
        tip: "Practise describing one of your projects to a friend who has never coded.",
      },
      {
        id: "leakage",
        question: "A model predicting loan defaults uses “number of reminder letters sent”. Why is that a problem?",
        options: [
          "It isn't, more data is better",
          "Letters are sent after payments are missed, so you won't have that when you need to predict",
          "Models can't use counts",
        ],
        best: 1,
        why: "This is data leakage. The model looks brilliant in testing because it peeks at the answer, then fails in real use.",
        skill: "Spotting data leakage",
        tip: "For each input, ask: would I really know this at the moment I make the prediction?",
      },
    ],
  ],
  interview: {
    question: "An online store says its new “recommended for you” section increased sales. How would you check if that's true?",
    checks: [
      "Find a fair comparison, not just before and after",
      "Rule out other causes, such as a sale or a festival",
      "Say which number you'd use, and how sure you'd be",
    ],
    weak: "I'd compare total sales in the month before the launch and the month after. If sales went up, it worked.",
    strong:
      "Before and after can mislead, because a festival sale or a price change could explain it. The best check is a test: show the section to a random half of visitors and compare orders per visitor in both halves over a few weeks. If it's already live for everyone, I'd compare people who used the recommendations with similar people who didn't, and say clearly that this is weaker evidence. I'd report the result as a range, like 3 to 6% more orders per visitor, not one exact number.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about data and AI
    // careers, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: IIIT Bangalore with upGrad (fee differs between its pages, aimed at working people);
    // Great Learning (page blocked); AlmaBetter and Coding Ninjas (no total fee on the course page).
    list: [
      {
        provider: "Masai with IIT Roorkee (E&ICT Academy)",
        programme: "Certification Program in Data Analytics with AI and Gen AI",
        fee: "\u20b957,000",
        detail: "Plus GST, after a qualifier test. 6 months online, live weekday evenings. For college students and graduates. Placement support.",
        url: "https://www.masaischool.com/program/iit-roorkee-eict/data-analytics-ai",
      },
      {
        provider: "Imarticus Learning",
        programme: "Postgraduate Program in Data Science and Analytics",
        fee: "\u20b91,89,900",
        detail: "Includes taxes. 6 months on weekdays or about 10 at weekends, classroom or live online. For fresh graduates. Placement support.",
        url: "https://imarticus.org/postgraduate-program-in-data-science-analytics/",
      },
      {
        provider: "IIT Madras",
        programme: "BS in Data Science and Applications",
        fee: "\u20b93,86,000 to \u20b94,50,000",
        detail: "For the full degree, paid term by term (the first level alone is \u20b948,000). Online courses with exams in person, entry by a qualifier. Fee support up to 75%, depending on family income.",
        url: "https://study.iitm.ac.in/ds/academics.html",
      },
      {
        provider: "Scaler",
        programme: "Data Science & Machine Learning",
        fee: "\u20b93,99,000",
        detail: "Live and recorded sessions. For people with up to 4 years' experience, including non-tech graduates. Career support.",
        url: "https://www.scaler.com/data-science-course/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Data & AI",
    summary:
      "We're building Prepare Me for data and AI jobs: one small task a day, explained out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Data analyst", "Junior data scientist", "Machine learning engineer (entry level)"],
    plan: {
      how: [
        { title: "Learn one idea", text: "A 2-minute lesson, like mean versus median or why a model overfits, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question: a SQL query, a number to explain, or a case. Say your answer out loud, or type it." },
        { title: "See what to fix", text: "Honest feedback on your reasoning and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "SQL", covers: "Joins, GROUP BY and window functions: the queries data analyst tests ask for most." },
        { skill: "Statistics", covers: "Mean and median, sampling, A/B tests and p-values, in words you can say in an interview." },
        { skill: "Business cases", covers: "Find why a number moved, choose what to measure, and tell a real change from noise." },
        { skill: "Machine learning", covers: "Overfitting, data leakage, picking the right metric, and when a simple model is enough." },
        { skill: "Explaining results", covers: "Tell a manager who isn't a data person what you found in two minutes, and talk about your projects." },
      ],
      months: [
        {
          month: 1,
          title: "Analyst basics",
          weeks: ["SQL you'll be tested on", "Statistics you'll be asked", "Why a number moved", "Your projects and a full mock"],
          sample: "Orders on a food app fell 12% last Tuesday. What would you check, and in what order?",
        },
        {
          month: 2,
          title: "Going deeper",
          weeks: ["Window functions and harder SQL", "A/B tests", "Machine learning basics", "Case questions on real data"],
          sample: "Your test group bought 1% more than the others. Would you launch the change? What else do you need to know?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Python for data (pandas)", "Working with AI models", "Take-home assignments", "The final interviews"],
          sample: "Your fraud model is 95% accurate. Why might that still be a bad model?",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want to manage AI products instead? You can practise for product manager interviews now."
      : `Want to manage AI products instead? PM practice opens ${PM_OPENS}.`,
  },
};
