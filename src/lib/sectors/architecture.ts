import type { Sector } from "./types";

// Architecture has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "architecture-planning").
// Every question tests what a junior architect, BIM or architectural designer, or planning assistant is asked.
export const ARCHITECTURE_SECTOR: Sector = {
  slug: "architecture-planning",
  title: "Architecture and planning",
  metaDescription:
    "See architecture and city news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what courses in India charge.",
  newsTitle: "Architecture and city news worth talking about",
  quiz: [
    [
      {
        id: "brief",
        question: "A client wants a three-bedroom home on a small plot. What do you do before sketching?",
        options: ["Start drawing your favourite style", "Understand how the family lives, the budget, the plot, and the local building rules", "Copy a design from the internet"],
        best: 1,
        why: "A good design starts with the people, the money, the site and the rules. Skipping this leads to redesigns later.",
        skill: "Understanding the brief",
        tip: "Prepare a list of questions you'd ask any client before designing.",
      },
      {
        id: "far",
        question: "A plot is 200 sq m and the allowed FAR (floor area ratio) is 1.5. How much floor area can be built in total?",
        options: ["150 sq m", "300 sq m", "200 sq m"],
        best: 1,
        why: "200 \u00d7 1.5 = 300 sq m across all floors. FAR, also called FSI, sets how much can be built on a plot and shapes every design.",
        skill: "Building rules",
        tip: "Learn FAR, setbacks, ground coverage and height limits.",
      },
      {
        id: "climate",
        question: "Designing a home in a hot, humid city, what helps keep it cool without much air conditioning?",
        options: ["Large west-facing glass walls", "Cross ventilation, shading on windows, and careful orientation", "A dark roof"],
        best: 1,
        why: "Air flow, shade and facing the building well cut heat a lot. Climate-responsive design saves energy and money for years.",
        skill: "Designing for climate",
        tip: "Know a few ways traditional Indian buildings stay cool.",
      },
      {
        id: "clash",
        question: "On site, a beam blocks the path of a large air-conditioning duct. What do you do?",
        options: ["Cut a hole in the beam", "Raise it with the structural and services engineers and agree a safe change", "Ignore it, the contractor will manage"],
        best: 1,
        why: "Cutting structure can make a building unsafe. Clashes are solved together with engineers, and BIM models help catch them before building.",
        skill: "Working with engineers",
        tip: "Learn what a clash check in BIM is and why it saves money.",
      },
      {
        id: "accessible",
        question: "Why should a public building have ramps, wide doors and lifts?",
        options: ["They look modern", "So people using wheelchairs, older people and parents with prams can use it, and rules often require it", "Only for big buildings"],
        best: 1,
        why: "Accessible design lets everyone use a building. India's harmonised guidelines and building codes set requirements for public buildings.",
        skill: "Accessible design",
        tip: "Learn the basics: ramp slopes, door widths, accessible toilets.",
      },
    ],
    [
      {
        id: "budget",
        question: "The client's budget is 20% lower than your design costs. What do you do?",
        options: ["Tell them to find more money", "Find where cost can come down, like materials, spans or finishes, while keeping what they value most", "Cut the design in half"],
        best: 1,
        why: "Value engineering keeps what matters to the client and trims the rest. Asking what they value most guides where to cut.",
        skill: "Designing to a budget",
        tip: "Prepare an example of changing a design to save cost.",
      },
      {
        id: "planning",
        question: "A city's new metro station opens next year. What should a planner think about around it?",
        options: ["Only parking", "Walking routes, homes and offices nearby, buses linking to it, and safe crossings", "Nothing, the metro is enough"],
        best: 1,
        why: "Stations work best when people can walk and connect easily. Planning around transit, called transit-oriented development, shapes how a city grows.",
        skill: "Planning around transport",
        tip: "Learn what transit-oriented development means with one example.",
      },
      {
        id: "software",
        question: "Why do many firms now use BIM tools like Revit instead of only 2D drawings?",
        options: ["They look nicer", "One shared 3D model holds the design, quantities and services, so changes and clashes show up early", "They're required by law everywhere"],
        best: 1,
        why: "BIM keeps drawings, quantities and coordination in one model. Many firms expect juniors to know it.",
        skill: "BIM",
        tip: "Know what BIM does beyond drawing in 3D.",
      },
      {
        id: "feedback",
        question: "Your senior architect says your design idea doesn't work. What do you do?",
        options: ["Defend it until they agree", "Ask what doesn't work and why, then rework it or explain your reasoning with evidence", "Drop it and say nothing"],
        best: 1,
        why: "Design is built through critique. Listening, then improving or explaining calmly, is what studios want from juniors.",
        skill: "Taking critique",
        tip: "Prepare a story of changing a design after feedback.",
      },
      {
        id: "why-arch",
        question: "\u201cWhy architecture?\u201d Which answer works best?",
        options: ["I've always liked drawing buildings", "A project, like your thesis or an internship site, what problem it solved for people, and what you learned", "Architects are respected"],
        best: 1,
        why: "Architecture is about people and places, not just drawing. A real project shows you understand that.",
        skill: "Answering \u201cWhy architecture?\u201d",
        tip: "Prepare a 2-minute story about your thesis or best project.",
      },
    ],
  ],
  interview: {
    question: "A school wants its classrooms cooler and brighter without adding air conditioning. How would you approach the redesign?",
    checks: [
      "Find out what's wrong now, and when",
      "Use climate-friendly design ideas that fit the budget",
      "Say how you'd check the change worked",
    ],
    weak: "I'd add bigger windows and paint the walls white.",
    strong:
      "First I'd visit at different times of day, note which rooms get hottest, where sun comes in and how air moves, and ask teachers when it's worst. Bigger windows alone could add heat. I'd look at shading on sun-facing windows, openings on both sides for cross ventilation, a reflective or insulated roof, and light shelves to bring in daylight without glare. I'd suggest trying it in one or two rooms first, then compare temperatures and teachers' feedback.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: CEPT digital twins course (applications closed 25 Dec 2026); CEPT GIS course (no 2027 batch);
    // CEPT and IIT Kharagpur city courses (for officials); NPTEL and ISRO GIS courses (free).
    checked: "25 December 2026",
    list: [
      {
        provider: "IGBC (Indian Green Building Council, CII)",
        programme: "IGBC AP-Associate Online Course and Exam",
        fee: "\u20b97,500",
        detail: "Including GST. Online course, then an exam held twice a month. For students and people with under 2 years' work. Covers green building rating basics.",
        url: "https://igbc.in/ap-associate-students",
      },
      {
        provider: "ASAP Kerala",
        programme: "Autodesk BIM Online Course for Architecture and Design",
        fee: "\u20b99,500",
        detail: "Including GST. Graduates also pay a \u20b95,000 software licence fee. 45 hours live online, with an Autodesk certificate. For B.Arch, civil and interior design students. Next intake date not shown.",
        url: "https://asapkerala.gov.in/course/autodesk-bim-for-architecture-design-development/",
      },
      {
        provider: "Takshashila Institution",
        programme: "Introduction to Geospatial Science and Technology",
        fee: "\u20b912,000",
        detail: "Plus 18% GST, not refundable. 4 weeks online, 3 to 24 July 2027, about 6 hours a week. Open to graduates and final-year students. Useful for planning and GIS jobs.",
        url: "https://takshashila.org.in/pages/policy-school/ecc-geospatial.html",
      },
      {
        provider: "CEPT University",
        programme: "BIM to Digital Project Delivery",
        fee: "\u20b975,000",
        detail: "Plus GST. 12 weekends, online and on campus in Ahmedabad, 23 January to 10 April 2027. Aimed at architects and engineers; check with CEPT if you're a fresh graduate.",
        url: "https://cpp.cept.ac.in/program/details/bim-to-digital-project-delivery",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Architecture",
    summary:
      "We're building Prepare Me for architecture and planning jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Junior architect", "Architectural or BIM designer", "Planning assistant"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how FAR limits what you can build on a plot, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or design problem. Talk it through out loud, as you would in a studio interview." },
        { title: "See what to fix", text: "Honest feedback on your design thinking, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Design thinking", covers: "Understand the brief, the site and the people, and explain your choices." },
        { skill: "Rules and codes", covers: "FAR, setbacks, accessibility and fire basics, and how they shape design." },
        { skill: "Building it", covers: "Materials, working with engineers, BIM and solving problems on site." },
        { skill: "Climate and cities", covers: "Design for heat and rain, and plan around transport and public space." },
        { skill: "Portfolio and your story", covers: "Present your thesis, take critique, and answer \u201cwhy architecture?\u201d" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Understanding the brief", "Building rules", "Designing for climate", "Your portfolio and a full mock"],
          sample: "Walk me through your thesis in two minutes: the problem, your idea, and what you'd change.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Designing to a budget", "Working with engineers", "BIM and drawings", "Design problems, start to finish"],
          sample: "The client's budget is 20% below your design's cost. What do you do?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Planning and public space", "AI and digital tools in design", "Your applications", "The final interviews"],
          sample: "A new metro station opens next year. What should planners think about around it?",
        },
      ],
    },
  },
};
