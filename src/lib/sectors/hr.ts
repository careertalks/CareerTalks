import type { Sector } from "./types";

// HR has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "human-resources").
// Every question tests what an entry HR executive or recruiter is asked: hiring, people problems, pay and payroll.
export const HR_SECTOR: Sector = {
  slug: "human-resources",
  title: "Human resources",
  metaDescription:
    "See HR news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what HR courses in India charge.",
  newsTitle: "HR news worth talking about",
  quiz: [
    [
      {
        id: "brief",
        question: "A manager asks you to hire “a good salesperson” by next week. What do you do first?",
        options: ["Post the job on every job site today", "Ask what the person will actually do, and how the manager will judge them after three months", "Ask friends for referrals"],
        best: 1,
        why: "“Good” means different things to different managers. Agreeing on the work and how success is judged saves you from interviewing the wrong people.",
        skill: "Writing a clear hiring brief",
        tip: "Turn a vague request into three or four must-haves before you start searching.",
      },
      {
        id: "shortlist",
        question: "200 people applied for one job. How do you shortlist fairly?",
        options: ["Pick the people from the best-known colleges", "Check every CV against the same list of must-haves", "Pick the first 20 who applied"],
        best: 1,
        why: "College names and timing say little about who can do the job. The same must-haves for everyone is fairer, and finds better people.",
        skill: "Shortlisting fairly",
        tip: "Write the must-haves down before you open the first CV.",
      },
      {
        id: "leaving",
        question: "Many new joiners leave within three months. What do you check first?",
        options: ["Raise everyone's salary", "Whether it's one team or one manager, and what leavers said when they left", "Hire faster to fill the gaps"],
        best: 1,
        why: "People often leave a manager or a job that wasn't what they were told. Splitting by team and reading exit interviews shows the cause before you spend money.",
        skill: "Finding why people leave",
        tip: "Split leavers by team, manager, role and month before guessing a cause.",
      },
      {
        id: "silent-joiner",
        question: "A candidate accepted your offer, but has stopped replying a week before joining. What do you do?",
        options: ["Wait for the joining day", "Call them, ask how they feel about joining, and keep a backup candidate warm", "Take back the offer at once"],
        best: 1,
        why: "Silence often means another offer. A friendly call can save the hire, and a backup means the team isn't left empty if they don't come.",
        skill: "Keeping candidates",
        tip: "Stay in touch between offer and joining day, and always keep a backup.",
      },
      {
        id: "complaint",
        question: "An employee says their manager shouts at them, and asks you not to tell anyone. What do you do?",
        options: [
          "Promise to keep it secret, whatever happens",
          "Listen, explain what you can keep private and what HR must act on, then follow the company's process",
          "Tell the manager straight away",
        ],
        best: 1,
        why: "You can't promise total secrecy if the company must act, and breaking a promise destroys trust. Being honest about what happens next, and following the process, protects everyone.",
        skill: "Handling a complaint",
        tip: "Learn how a complaint process works, and never promise complete secrecy.",
      },
    ],
    [
      {
        id: "ctc",
        question: "An offer says CTC ₹6 lakh a year. Why will the new joiner get less than ₹50,000 in hand each month?",
        options: [
          "Someone made a mistake in the offer",
          "CTC includes things like the employer's PF share, and tax and other deductions come out of pay",
          "The company keeps some pay as a deposit",
        ],
        best: 1,
        why: "CTC is everything the company spends on you in a year. In-hand pay is what's left after PF, tax and other deductions. Freshers ask this a lot, and HR has to explain it clearly.",
        skill: "Explaining pay",
        tip: "Practise breaking a CTC into basic pay, allowances, PF, tax and in-hand pay.",
      },
      {
        id: "pf",
        question: "A new joiner asks why money is taken out of their pay for PF. What is PF?",
        options: ["A fee the company charges", "A retirement savings fund that the employee and the employer both pay into", "A kind of income tax"],
        best: 1,
        why: "PF, the Provident Fund, is savings for later in life. The employee and the employer each put in a share of pay every month, and the money stays the employee's.",
        skill: "Payroll basics",
        tip: "Be able to explain PF, ESI, gratuity and TDS in one line each.",
      },
      {
        id: "bias",
        question: "Two candidates seem equal. Your manager prefers the one from his home town. What do you suggest?",
        options: ["Go along with the manager", "Score both against the same criteria, with a second interviewer", "Pick the other one, to be fair"],
        best: 1,
        why: "Liking someone similar to you is a common bias. The same questions and a score sheet keep the decision about the job, and a second view catches what one person misses.",
        skill: "Hiring without bias",
        tip: "Use the same questions and a simple score sheet for every candidate.",
      },
      {
        id: "survey",
        question: "A staff survey says 40% of people feel their ideas aren't heard. What's your first step?",
        options: ["Plan a team outing", "Find which teams it's coming from, and talk to some of the people", "Run the survey again next month"],
        best: 1,
        why: "A number tells you something is wrong, not what. Conversations with the teams behind it show the real cause, and show people they were heard.",
        skill: "Acting on a survey",
        tip: "Go from the number to real conversations before planning any fix.",
      },
      {
        id: "why-hr",
        question: "“Why HR?” Which answer works best?",
        options: ["I'm a people person", "A time you organised people or settled a disagreement, and what you learned", "HR has a good work-life balance"],
        best: 1,
        why: "Everyone says they're a people person. A real story, like running a college event or settling a team fight, shows you can do the job.",
        skill: "Answering “Why HR?”",
        tip: "Prepare one short, true story of organising people or solving a conflict.",
      },
    ],
  ],
  interview: {
    question: "Half the people who joined your company's sales team in the last six months have already left. How would you find out why?",
    checks: [
      "Split the leavers: by team, manager and when they left",
      "Hear it from people, not just the numbers",
      "Say what you'd change, and how you'd know it worked",
    ],
    weak: "I'd raise salaries and give a joining bonus so people stay longer.",
    strong:
      "First I'd see where it's happening: one city, one manager, or all of sales, and whether people leave in the first month or later. Then I'd read the exit interviews and talk to a few people who left and a few who stayed. If most left within weeks from one team, the cause is likely that manager, or a job that wasn't what we described when hiring. I'd fix that, with a clearer job description or coaching for the manager, then track how many new joiners stay past 90 days.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about HR itself,
    // with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: XLRI, IIM Trichy, IIM Mumbai, IIM Calcutta and IIM Lucknow HR programmes (2 to 4 years'
    // work needed, or admissions closed); Keka payroll certificate (free); Henry Harvin (page wouldn't load).
    list: [
      {
        provider: "Vskills",
        programme: "Certified Payroll Manager",
        fee: "\u20b93,499",
        detail: "Online and self-paced, about 18 hours, then a 60-minute online exam. Open to students. Covers payroll, a common first HR job.",
        url: "https://www.vskills.in/certification/human-resources/payroll-manager-certification",
      },
      {
        provider: "Symbiosis Centre for Distance Learning",
        programme: "Post Graduate Diploma in HR Management",
        fee: "\u20b981,000",
        detail: "In two instalments, or \u20b976,000 paid at once, plus a \u20b91,200 application fee. 2 years online. Open to fresh graduates. Help with CVs and mock interviews, no job promised.",
        url: "https://scdl.net/programs/post-graduate-diploma-in-human-resource-management",
      },
      {
        provider: "IIM Indore (with Emeritus)",
        programme: "Professional Certificate in HR Management with AI & Analytics",
        fee: "\u20b91,35,000",
        detail: "Plus GST and a processing fee. 22 weeks online, mostly self-paced, with weekly live doubt sessions. Open to graduates with no work experience. No placement service.",
        url: "https://iimindore.emeritus.org/iimi-professional-certificate-in-hr-management-with-ai-and-analytics",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for HR",
    summary:
      "We're building Prepare Me for HR jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["HR executive", "Recruiter (talent acquisition)", "HR operations and payroll executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like turning a vague hiring request into a clear brief, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or people case. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your judgement and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Hiring", covers: "Write a hiring brief, shortlist fairly, run an interview, and keep candidates until they join." },
        { skill: "People problems", covers: "Complaints, conflicts, hard conversations, and finding out why people leave." },
        { skill: "Pay and payroll", covers: "CTC and in-hand pay, PF, ESI, gratuity and TDS, in words a new joiner understands." },
        { skill: "Labour law basics", covers: "Notice periods, leave, and workplace harassment rules (POSH): what HR must know and do." },
        { skill: "HR numbers and your story", covers: "How many people leave, how long hiring takes, and your answer to “why HR?”" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Hiring, from brief to offer", "Interviewing fairly", "Pay and payroll basics", "Your stories and a full mock"],
          sample: "A manager wants “a good salesperson” by Friday. What do you ask before you start?",
        },
        {
          month: 2,
          title: "People at work",
          weeks: ["Complaints and hard conversations", "Why people leave", "Labour law basics", "People cases, start to finish"],
          sample: "Your best recruiter wants to quit because of her manager. What do you do in your first conversation?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["HR numbers and reports", "AI tools in hiring, and their risks", "Your applications", "The final interviews"],
          sample: "Your CV-screening tool keeps rejecting people from small-town colleges. What would you do?",
        },
      ],
    },
  },
};
