import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// UX design has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "ux-design").
// Every question tests what an entry UX designer, UI designer or UX researcher is asked: users, testing, design choices, portfolio.
export const UX_SECTOR: Sector = {
  slug: "ux-design",
  title: "UX design",
  metaDescription:
    "See design news worth discussing, check your gaps with a quick quiz, try a real design interview question, and compare what UX courses in India charge.",
  newsTitle: "Design news worth talking about",
  quiz: [
    [
      {
        id: "drop-off",
        question: "Many people start signing up on an app but give up halfway. What do you do first?",
        options: ["Redesign the whole sign-up", "Find the step where most people leave, and watch a few people try it", "Add bright colours to the button"],
        best: 1,
        why: "Data shows where people leave, and watching them shows why. Redesigning everything without knowing the cause can make it worse.",
        skill: "Finding where users struggle",
        tip: "Pair numbers (where people drop off) with watching people (why they drop off).",
      },
      {
        id: "test-users",
        question: "How many people do you need to watch using a design to find most of its big problems?",
        options: ["At least 500", "Often about five, in a small test", "Only the product manager"],
        best: 1,
        why: "Small tests with a handful of people often uncover the biggest problems, because the same issues show up again and again. Test, fix, and test again.",
        skill: "Usability testing",
        tip: "Run a small test: give three people one task on an app and note where they hesitate.",
      },
      {
        id: "leading",
        question: "In a user interview, which question is best?",
        options: ["\u201cDon't you love this new feature?\u201d", "\u201cTell me about the last time you booked a train ticket.\u201d", "\u201cWould you use this?\u201d"],
        best: 1,
        why: "Asking about real past behaviour gives honest answers. Leading questions and guesses about the future tend to get polite, unreliable replies.",
        skill: "User interviews",
        tip: "Ask about what people actually did, not what they would do.",
      },
      {
        id: "contrast",
        question: "Light grey text on a white background looks elegant. What's the problem?",
        options: ["None", "Many people, including older users and people with poor eyesight, can't read it easily", "It uses too much ink"],
        best: 1,
        why: "Low contrast fails accessibility guidelines and makes text hard to read in sunlight or on cheap screens. Good design works for everyone.",
        skill: "Accessibility",
        tip: "Learn the basics of colour contrast and touch target size.",
      },
      {
        id: "pm-disagree",
        question: "A product manager wants a big pop-up offer the moment the app opens. You think users will hate it. What do you do?",
        options: ["Design it anyway", "Agree on the goal, suggest an alternative, and offer to test both", "Refuse to design it"],
        best: 1,
        why: "Designers and PMs usually want the same result. Agreeing on the goal, then testing, settles the disagreement with evidence instead of opinion.",
        skill: "Working with product managers",
        tip: "Prepare one example of disagreeing politely and settling it with evidence.",
      },
    ],
    [
      {
        id: "hierarchy",
        question: "On a checkout screen, what should stand out the most?",
        options: ["The company logo", "The main action, like \u201cPay \u20b9499\u201d", "Every option equally"],
        best: 1,
        why: "Visual hierarchy guides people to what matters next. When everything stands out, nothing does.",
        skill: "Visual hierarchy",
        tip: "For any screen, decide the one thing a user should do, and make it the most visible.",
      },
      {
        id: "portfolio",
        question: "What makes a strong UX portfolio case study?",
        options: ["Lots of beautiful final screens", "The problem, who it was for, what you tried, what you learned from users, and the result", "A list of tools you know"],
        best: 1,
        why: "Hiring managers want to see how you think. Pretty screens without the problem and the process don't show that.",
        skill: "Building a portfolio",
        tip: "Write one case study that shows a design you changed after testing it.",
      },
      {
        id: "consistency",
        question: "Why do design teams keep a design system with set buttons, colours and spacing?",
        options: ["To limit creativity", "So screens look and work the same way everywhere, and teams build faster", "Because tools require it"],
        best: 1,
        why: "Consistency means users learn once and know everywhere. It also saves designers and developers from rebuilding the same parts.",
        skill: "Design systems",
        tip: "Look at one app you use and note how its buttons and spacing stay the same.",
      },
      {
        id: "metric",
        question: "You redesigned the search screen of a shopping app. How do you know it's better?",
        options: ["The team likes it", "Check numbers like how often searches lead to a purchase, and test it with users", "It looks more modern"],
        best: 1,
        why: "Better means users succeed more, not that it looks newer. Numbers plus a small user test show whether the change really helped.",
        skill: "Measuring a design",
        tip: "Before designing, decide what number should improve.",
      },
      {
        id: "why-ux",
        question: "\u201cWhy UX design?\u201d Which answer works best?",
        options: ["I love making things look beautiful", "A time you noticed someone struggling with an app, what you changed, and what happened", "Design jobs pay well"],
        best: 1,
        why: "UX is about people more than looks. A real moment of solving someone's problem shows you understand the job.",
        skill: "Answering \u201cWhy UX?\u201d",
        tip: "Prepare one true story of making something easier for a real person.",
      },
    ],
  ],
  interview: {
    question: "Older users of a bank's app keep calling the helpline to ask how to send money. How would you improve the experience?",
    checks: [
      "Find out where and why they get stuck before designing",
      "Design for them, not for yourself",
      "Test the change, and say what number should improve",
    ],
    weak: "I'd make the app more modern with a cleaner design and new icons.",
    strong:
      "First I'd listen to some helpline calls and watch a few older users try to send money, to see exactly where they get stuck. If, say, they can't find the button, or the words are confusing, I'd try larger text, clear labels like \u201cSend money\u201d instead of icons alone, and fewer steps. Then I'd test it with five older users, and after launch I'd track whether helpline calls about sending money go down.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: Intellipaat with iHUB IIT Roorkee (admissions close 26 Dec 2026); AND Academy (fee not shown on the page);
    // IIT programmes via TimesPro (aimed at leaders, deadline passed); Masai, upGrad and Kraftshala (no UX course fee on their own pages).
    checked: "25 December 2026",
    list: [
      {
        provider: "Internshala Trainings",
        programme: "UI/UX Design Specialist Course with Placement Assistance",
        fee: "\u20b93,499",
        detail: "For 3 months' access. Online with live sessions and 5 projects, and help applying for jobs. Open to students. GST not stated.",
        url: "https://trainings.internshala.com/uiux-design-launchpad/",
      },
      {
        provider: "Interaction Design Foundation",
        programme: "Student Membership",
        fee: "\u20b9650 a month",
        detail: "Billed yearly. Self-paced access to 46 UX courses with certificates. 14-day money-back guarantee. GST not stated.",
        url: "https://ixdf.org/join",
      },
      {
        provider: "Google (on Coursera)",
        programme: "Google UX Design Professional Certificate",
        fee: "\u20b91,889 a month",
        detail: "After a 7-day free trial. Self-paced, under 6 months at about 10 hours a week, ending with a 3-project portfolio. For beginners. No placement service.",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
      },
      {
        provider: "Web D School",
        programme: "Online UX/UI Design Course",
        fee: "\u20b970,000",
        detail: "Including GST. Live online classes, 72 sessions over about 6 months, with mentor feedback, portfolio projects and placement support.",
        url: "https://www.webdschool.com/online-course/ux-ui-design",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for UX Design",
    summary:
      "We're building Prepare Me for UX design jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["UX designer", "UI designer", "UX researcher"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to ask a user a question that gets an honest answer, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One design question or challenge. Talk it through out loud, as you would in a design interview." },
        { title: "See what to fix", text: "Honest feedback on your thinking about users, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Understanding users", covers: "User interviews, watching people use a product, and turning what you see into a problem to solve." },
        { skill: "Design basics", covers: "Visual hierarchy, layout, consistency and accessibility, and why each matters." },
        { skill: "Testing and numbers", covers: "Small usability tests, and choosing the number that shows a design worked." },
        { skill: "Design challenges", covers: "Solve a design problem out loud in an interview, step by step." },
        { skill: "Portfolio and your story", covers: "Present a case study, take feedback, and answer \u201cwhy UX?\u201d" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Understanding users", "Design basics", "Small usability tests", "Your stories and a full mock"],
          sample: "Pick an app you use every day. What's one thing that annoys you, and how would you fix it?",
        },
        {
          month: 2,
          title: "Real design work",
          weeks: ["Design challenges", "Accessibility", "Working with PMs and developers", "Portfolio reviews"],
          sample: "Design a way for a family to split the cost of a shared grocery order. Where do you start?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Measuring a design", "Designing with AI tools, and designing AI features", "Your applications", "The final interviews"],
          sample: "Walk me through one portfolio project: the problem, what you tried, and what you'd change now.",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want to decide what gets built instead? You can practise for product manager interviews now."
      : `Want to decide what gets built instead? PM practice opens ${PM_OPENS}.`,
  },
};
