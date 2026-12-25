import type { Sector } from "./types";

// Education and social work has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged
// "education-social-work"). Every question tests what a school teacher, NGO programme associate or edtech academic
// associate is asked.
export const EDUCATION_SECTOR: Sector = {
  slug: "education-social-work",
  title: "Education and social work",
  metaDescription:
    "See education and social sector news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what courses in India charge.",
  newsTitle: "Education and social sector news worth talking about",
  quiz: [
    [
      {
        id: "mixed-class",
        question: "In your class of 40, some students are far ahead and some are behind. What do you do?",
        options: ["Teach to the top students", "Plan tasks at different levels, group students, and give extra help to those behind", "Teach to the middle and hope for the best"],
        best: 1,
        why: "Mixed levels are normal. Differentiated tasks and grouping keep everyone learning, which is what schools look for.",
        skill: "Teaching mixed levels",
        tip: "Prepare one example of a lesson with tasks at two or three levels.",
      },
      {
        id: "check-learning",
        question: "How do you know students understood today's lesson, before the test?",
        options: ["Ask \u201cDid everyone understand?\u201d", "Ask a few quick questions, have them explain or try a problem, and watch who struggles", "Wait for the exam"],
        best: 1,
        why: "Students rarely admit they're lost. Quick checks during the lesson, called formative assessment, show who needs help now.",
        skill: "Checking understanding",
        tip: "Learn three quick ways to check understanding in class.",
      },
      {
        id: "behaviour",
        question: "One student keeps disrupting class. What's the best first step?",
        options: ["Send them out every time", "Talk to them privately to find out what's going on, and set clear, fair expectations", "Shout so the class sees you're in charge"],
        best: 1,
        why: "Disruption often has a reason: boredom, trouble at home, or a learning difficulty. A private talk works better than public punishment.",
        skill: "Managing behaviour",
        tip: "Prepare how you'd handle a disruptive student calmly.",
      },
      {
        id: "safeguarding",
        question: "A child tells you something that suggests they may be being harmed at home. What do you do?",
        options: ["Promise to keep it secret", "Listen calmly, don't promise secrecy, and report it to the right person under the school's child protection policy", "Call the parents to ask"],
        best: 1,
        why: "Child protection rules exist to keep children safe. You must report concerns to the designated person, not investigate alone or keep secrets.",
        skill: "Child protection",
        tip: "Learn what a child protection policy says and who you'd report to.",
      },
      {
        id: "programme",
        question: "Your NGO's after-school reading programme has 200 children enrolled, but only 80 attend regularly. What do you check?",
        options: ["Enrol more children", "Why the others stop coming: timing, distance, safety, or whether parents see the value", "Nothing, 80 is good"],
        best: 1,
        why: "Low attendance tells you something about the programme or the families' lives. Asking them is the fastest way to fix it.",
        skill: "Running a programme",
        tip: "Prepare questions you'd ask families to understand why children stop coming.",
      },
    ],
    [
      {
        id: "outcome",
        question: "A donor asks how you know your programme works. What's the best answer?",
        options: ["We've reached 5,000 children", "Show what changed, like reading levels before and after, compared with similar children not in the programme", "The children love it"],
        best: 1,
        why: "Reach isn't impact. Measuring change, ideally against a comparison group, shows whether the programme really helped.",
        skill: "Measuring impact",
        tip: "Learn the difference between outputs (what you did) and outcomes (what changed).",
      },
      {
        id: "parent",
        question: "A parent is upset that their child got low marks and blames you. What do you do?",
        options: ["Defend yourself firmly", "Listen, show the child's work, explain where they struggle, and agree a plan together", "Tell them to speak to the principal"],
        best: 1,
        why: "Parents care. Showing evidence and agreeing a plan turns a complaint into teamwork for the child.",
        skill: "Working with parents",
        tip: "Prepare how you'd explain a child's progress to a worried parent.",
      },
      {
        id: "lesson-plan",
        question: "What should a good lesson plan start with?",
        options: ["The textbook page numbers", "What students should be able to do by the end of the lesson", "A fun game"],
        best: 1,
        why: "A clear learning goal shapes the activities and how you check learning. Demo lessons in interviews are judged on this.",
        skill: "Planning a lesson",
        tip: "Write one lesson plan that starts with \u201cBy the end, students will be able to\u2026\u201d",
      },
      {
        id: "community",
        question: "Your NGO wants to start a health awareness drive in a village. What do you do first?",
        options: ["Put up posters you designed in the city", "Meet community leaders and families to learn what they know, need and trust", "Hold a big event straight away"],
        best: 1,
        why: "Programmes that ignore the community often fail. Listening first shapes a message people will trust and act on.",
        skill: "Working with communities",
        tip: "Prepare an example of learning from people before acting.",
      },
      {
        id: "why-edu",
        question: "\u201cWhy teaching or social work?\u201d Which answer works best?",
        options: ["It's a secure job", "A time you taught or helped someone, like tutoring or volunteering, what changed for them, and what you learned", "I love children"],
        best: 1,
        why: "A real example shows you understand the patience the work needs. Security and love of children are common but say little.",
        skill: "Answering \u201cWhy this work?\u201d",
        tip: "Prepare one true story of teaching or helping someone, with what changed.",
      },
    ],
  ],
  interview: {
    question: "Half the students in your Class 8 maths section failed the mid-term. What would you do?",
    checks: [
      "Find out where and why they struggled",
      "Change how you teach, not just add more tests",
      "Say how you'd know it worked before the final exam",
    ],
    weak: "I'd give them extra homework and more practice tests.",
    strong:
      "First I'd look at the answer sheets to see which topics and question types most students got wrong, and whether it's the maths or reading the questions. Then I'd talk to a few students to hear where they got lost. If, say, most struggled with fractions from earlier classes, I'd reteach that with hands-on examples, group students by need, and use quick checks every week to see who's catching up before the final exam.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026 in IGNOU's July 2026 prospectus. Each also has a ₹400 development fee and a one-time registration fee.
    // Left out: CELTA (fee not on a page we could open); Cambridge TKT (price set by each centre); TISS and Azim Premji courses
    // (closed, or need work experience). The January 2027 IGNOU cycle closes 15 February 2027.
    checked: "25 December 2026",
    list: [
      {
        provider: "IGNOU",
        programme: "Certificate Programme in NGO Management",
        fee: "\u20b92,300",
        detail: "Plus registration and development fees. 6 months distance learning, open after Class 12. For NGO programme jobs.",
        url: "https://www.ignou.ac.in/viewFile/services/common_prospectus/common-prospectus-july-2026-V-L-1-1.pdf",
      },
      {
        provider: "IGNOU",
        programme: "Certificate in Guidance",
        fee: "\u20b92,500",
        detail: "Plus registration and development fees. 6 months distance learning, run with NCERT. For school guidance and counselling support.",
        url: "https://www.ignou.ac.in/viewFile/services/common_prospectus/common-prospectus-july-2026-V-L-1-1.pdf",
      },
      {
        provider: "IGNOU",
        programme: "Certificate in Teaching of English as a Second Language",
        fee: "\u20b92,900",
        detail: "Plus registration and development fees. 6 months distance learning. Open to graduates. Useful for teaching and edtech jobs.",
        url: "https://www.ignou.ac.in/viewFile/services/common_prospectus/common-prospectus-july-2026-V-L-1-1.pdf",
      },
      {
        provider: "IGNOU",
        programme: "Certificate in Early Childhood Special Education (Intellectual Disability)",
        fee: "\u20b97,800",
        detail: "Plus registration and development fees. 1 year distance learning, open after Class 12. Approved by the Rehabilitation Council of India. Seats are limited.",
        url: "https://www.ignou.ac.in/viewFile/services/common_prospectus/common-prospectus-july-2026-V-L-1-1.pdf",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Education and Social Work",
    summary:
      "We're building Prepare Me for teaching and social sector jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["School teacher", "NGO programme associate", "Edtech academic associate"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to check students understood before the test, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question, demo task or situation. Say your answer out loud, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your thinking, your care for the people involved and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Teaching", covers: "Plan a lesson, teach mixed levels, and check understanding as you go." },
        { skill: "Classrooms and safety", covers: "Behaviour, working with parents, and child protection rules." },
        { skill: "Programmes", covers: "Run a social programme, work with communities, and fix low attendance." },
        { skill: "Measuring impact", covers: "Outputs versus outcomes, and how to show a programme works." },
        { skill: "Your story", covers: "Your teaching or volunteering stories, \u201cwhy this work?\u201d, and a demo lesson." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Planning a lesson", "Checking understanding", "Behaviour and safety", "Your stories and a full mock"],
          sample: "Plan the first five minutes of a lesson on fractions for Class 6.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Mixed-level classes", "Parents and families", "Running a programme", "Demo lessons and cases"],
          sample: "Only 80 of 200 enrolled children attend your programme. What would you do?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Measuring impact", "AI tools in teaching, used well", "Your applications", "The final interviews"],
          sample: "A donor asks how you know your programme works. What do you show them?",
        },
      ],
    },
  },
};
