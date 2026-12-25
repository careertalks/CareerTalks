import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// Software has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "software-development").
// Every question tests what a fresher developer or tester is asked: debugging, data structures, explaining code, projects.
export const SOFTWARE_SECTOR: Sector = {
  slug: "software-development",
  title: "Software development",
  metaDescription:
    "See tech news worth discussing, check your gaps with a quick quiz, try a real coding interview question, and compare what software courses in India charge.",
  newsTitle: "Tech news worth talking about",
  quiz: [
    [
      {
        id: "works-on-mine",
        question: "Your code works on your laptop but fails on the test server. What do you check first?",
        options: [
          "Rewrite the part that fails",
          "What's different between the two: versions, settings and data",
          "Ask a senior to fix it",
        ],
        best: 1,
        why: "If the code is the same, something around it differs: a library version, a setting, or the data it reads. Finding the difference is faster than rewriting.",
        skill: "Debugging step by step",
        tip: "When something breaks, list what changed or differs before you touch the code.",
      },
      {
        id: "lookup",
        question: "You must check, many times a second, whether a name is in a list of a million names. What helps most?",
        options: [
          "Go through the list from the start each time",
          "Put the names in a hash set once, so each check is quick",
          "Sort the list before every check",
        ],
        best: 1,
        why: "Going through the list checks up to a million names each time. A hash set finds a name in about the same short time however big the list grows.",
        skill: "Choosing the right data structure",
        tip: "Learn when to use a list, a hash map or set, a stack and a queue, and why.",
      },
      {
        id: "unclear",
        question: "In a coding round, the question seems unclear. What do you do first?",
        options: [
          "Start coding, to save time",
          "Ask about the inputs, the tricky cases and the expected output, then say your plan",
          "Think quietly until you're sure",
        ],
        best: 1,
        why: "Interviewers often leave questions vague on purpose. Asking first, then talking through your plan, shows how you'd work on a real team.",
        skill: "Clarifying before you code",
        tip: "Practise asking two or three questions about inputs and edge cases before writing any code.",
      },
      {
        id: "faster",
        question: "Your first solution works but is slow for big inputs. “Can you do better?” What do you say?",
        options: [
          "It works, so it should be fine",
          "Why it's slow, such as checking every pair, then an idea that avoids that",
          "That you'd try a faster programming language",
        ],
        best: 1,
        why: "Saying where the time goes, and how it grows with the input, is what they're testing. A better idea usually follows from that.",
        skill: "Talking about speed",
        tip: "Learn to say how an approach grows with input size, such as O(n) or O(n²), in plain words.",
      },
      {
        id: "review",
        question: "You spot a bug in a teammate's code while reviewing it. How do you tell them?",
        options: [
          "Quietly fix it yourself",
          "Comment on that line: what goes wrong, and a suggestion",
          "Bring it up in the team meeting",
        ],
        best: 1,
        why: "A clear note on the exact line helps them fix it and learn from it, without embarrassing anyone.",
        skill: "Reviewing code kindly",
        tip: "Write review comments that say what breaks, when, and one way to fix it.",
      },
    ],
    [
      {
        id: "git",
        question: "What does Git let a team do?",
        options: [
          "Put a website online",
          "Keep track of every change to the code, so people can work side by side and undo mistakes",
          "Test the code automatically",
        ],
        best: 1,
        why: "Git keeps the history of the code. Each person works on a branch, and changes are merged when they're ready.",
        skill: "Knowing the everyday tools",
        tip: "Be able to explain a branch, a commit and a merge, and how you'd undo a bad change.",
      },
      {
        id: "crash",
        question: "A customer says the app crashes when they upload a photo. Before fixing anything, what do you do?",
        options: [
          "Wrap all the upload code in error handling",
          "Make it happen yourself: find which photos and phones it fails on",
          "Ask them to use a smaller photo",
        ],
        best: 1,
        why: "If you can't make the crash happen, you can't be sure you've fixed it. Finding the exact case often points straight at the cause.",
        skill: "Reproducing a bug",
        tip: "Before fixing a bug, write down the exact steps that make it happen.",
      },
      {
        id: "edge-cases",
        question: "You're testing a login page. Which tests are easiest to forget, and still matter?",
        options: [
          "That the right password logs you in",
          "A wrong password, empty boxes and very long input",
          "That the page colours match the design",
        ],
        best: 1,
        why: "Everyone tests the happy path. Bugs and security holes hide in the unusual cases, and testers are hired to find them.",
        skill: "Thinking about edge cases",
        tip: "For any feature, list the empty, wrong, huge and repeated inputs before you test.",
      },
      {
        id: "project",
        question: "“Tell me about a project.” Which answer works best?",
        options: [
          "Every technology you used in it",
          "The problem it solved, one hard part, and how you got past it",
          "That it was a team project, so you only did a part",
        ],
        best: 1,
        why: "Interviewers want to see how you think when you're stuck. One real problem you solved says more than a list of tools.",
        skill: "Talking about your projects",
        tip: "For each project on your resume, prepare one hard moment and what you did about it.",
      },
      {
        id: "late",
        question: "Your feature is due Friday. On Wednesday you realise it will take longer. What do you do?",
        options: [
          "Work all night and say nothing",
          "Tell your lead now: what's done, what's left, and a smaller version that could ship Friday",
          "Ship it on Friday with the known bugs",
        ],
        best: 1,
        why: "Bad news early lets the team plan. Offering a smaller version shows you're thinking about what the user needs first.",
        skill: "Raising problems early",
        tip: "Prepare a story about a time you were running late, and what you told people.",
      },
    ],
  ],
  interview: {
    question: "Given a word, find the first letter that appears only once. For “swiss” the answer is “w”. How would you solve it, and how fast is it?",
    checks: [
      "Ask about tricky cases, such as no answer or capital letters",
      "Explain a simple way first, then a faster one",
      "Say how the time grows as the word gets longer",
    ],
    weak: "I'd compare each letter with every other letter and return the first one that has no match. That works.",
    strong:
      "First I'd ask what to return if no letter appears once, and whether S and s count as the same. The simple way compares every letter with every other, which gets slow for long words because the work grows with the square of the length. Better: go through the word once, counting each letter in a hash map, then go through it again and return the first letter with a count of one. That's two passes, so the time grows in step with the length. For “swiss”, the counts are s 3, w 1, i 1, so it returns w.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about becoming a
    // software developer or tester, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: Scaler Academy (aimed at working engineers, now mostly AI); Masai (pay after placement,
    // or admissions closed); Crio.Do and Newton School (no total fee on the page); NIIT (fee pages gone). No software
    // testing course showed a fee on its own page.
    list: [
      {
        provider: "GeeksforGeeks",
        programme: "Placement 360: Complete Tech Interview Prep",
        fee: "\u20b95,599",
        detail: "Offer price (usually \u20b99,999). Self-paced with live doubt sessions, 2 years' access. Coding problems, computer science basics and aptitude for developer interviews.",
        url: "https://www.geeksforgeeks.org/courses/placement-360-cip-complete-tech-interview",
      },
      {
        provider: "Coding Ninjas with IITM Pravartak",
        programme: "Software Development with GenAI and DSA",
        fee: "\u20b979,999",
        detail: "9 months online, mostly recorded, with live doubt support. For college students; no computer science degree needed. Career support, no job promised.",
        url: "https://www.codingninjas.com/careercamp/iitm-student-training-and-internship-certification-fswd/",
      },
      {
        provider: "upGrad (Whitefield centre, Bengaluru)",
        programme: "Full Stack Developer Course",
        fee: "\u20b91,00,000",
        detail: "Classroom course, 4 to 6 months. For graduates and final-year students, no coding needed to start. Placement support. Fees differ by city.",
        url: "https://www.upgrad.com/offline-centres/full-stack-development-course-in-whitefield-bangalore/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Software",
    summary:
      "We're building Prepare Me for software jobs: one small task a day, explained out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Software developer (fresher roles)", "Software test (QA) engineer", "Full-stack web developer"],
    plan: {
      how: [
        { title: "Learn one pattern", text: "A 2-minute lesson on one idea, like a hash map or two pointers, with a weak and a strong explanation side by side." },
        { title: "Solve it out loud", text: "One interview problem. Explain your approach before you code, as you would with an interviewer watching." },
        { title: "See what to fix", text: "Honest feedback on your approach, the edge cases you missed and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock technical round, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Coding problems", covers: "Arrays, strings, hash maps, two pointers, recursion and trees: the patterns behind most fresher coding tests." },
        { skill: "Explaining as you code", covers: "Say your approach before you type, catch edge cases, and work out how fast it runs (Big O) without guessing." },
        { skill: "CS basics", covers: "The OOP, DBMS, SQL, operating system and networking questions technical rounds ask freshers." },
        { skill: "Your projects", covers: "Explain what you built, why you built it that way, and what you'd change now." },
        { skill: "The HR round", covers: "\u201cTell me about yourself\u201d, \u201cwhy this company?\u201d, and good questions to ask back." },
      ],
      months: [
        {
          month: 1,
          title: "Pass the coding test",
          weeks: ["Coding out loud", "Arrays, strings and hash maps", "Debugging and edge cases", "Your projects and a full mock"],
          sample: "Find the first letter in a word that doesn't repeat. Tell me your approach before you write any code.",
        },
        {
          month: 2,
          title: "The technical round",
          weeks: ["Recursion, trees and graphs", "OOP and DBMS questions", "SQL and APIs", "Service and product company rounds"],
          sample: "Your college fest's sign-up page takes 8 seconds to load. Walk me through how you'd find out why.",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Timed rounds", "Simple system design", "Coding with AI tools, and when not to trust them", "The final interviews"],
          sample: "How would you design a short-link service, like the ones in a WhatsApp forward? Start small.",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want to be a product manager at a tech company instead? You can practise for that now."
      : `Want to be a product manager at a tech company instead? PM practice opens ${PM_OPENS}.`,
  },
};
