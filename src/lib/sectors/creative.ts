import type { Sector } from "./types";

// Creative arts has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "creative-arts").
// Every question tests what a graphic designer, illustrator or motion designer, or content designer is asked.
// UX design has its own page, so this one stays on visual and brand design.
export const CREATIVE_SECTOR: Sector = {
  slug: "creative-arts",
  title: "Creative arts and design",
  metaDescription:
    "See design and advertising news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what design courses in India charge.",
  newsTitle: "Design and advertising news worth talking about",
  quiz: [
    [
      {
        id: "brief",
        question: "A client asks for a poster for their caf\u00e9's new menu. What do you ask before designing?",
        options: ["Their favourite colour", "Who it's for, where it will be seen, what one thing people should do, and the brand's style", "Nothing, just start"],
        best: 1,
        why: "A good brief tells you the audience, the place and the goal. Without it, you'll redo the work.",
        skill: "Understanding a brief",
        tip: "Prepare a short list of questions you'd ask any client before starting.",
      },
      {
        id: "hierarchy",
        question: "Your poster has a headline, five offers, a logo, an address and a QR code. What should stand out most?",
        options: ["Everything equally", "The one message people must notice first, usually the headline or main offer", "The logo, always"],
        best: 1,
        why: "People glance at posters for a second or two. Visual hierarchy decides what they see first, second and third.",
        skill: "Visual hierarchy",
        tip: "Squint at any design: what you still see is what stands out.",
      },
      {
        id: "feedback",
        question: "The client says \u201cmake it pop\u201d. What do you do?",
        options: ["Make everything brighter", "Ask what they feel is missing: is it hard to notice, too plain, or not exciting enough? Then show options", "Ignore it"],
        best: 1,
        why: "Vague feedback hides a real worry. Asking turns it into something you can design for.",
        skill: "Handling client feedback",
        tip: "Practise turning vague feedback into a clear question.",
      },
      {
        id: "brand",
        question: "Why do brands have guidelines for logos, colours and fonts?",
        options: ["To restrict designers", "So everything they make looks like it comes from the same brand, which builds recognition and trust", "Because printers need them"],
        best: 1,
        why: "Consistency makes a brand recognisable at a glance. Junior designers spend a lot of time working within guidelines.",
        skill: "Brand guidelines",
        tip: "Look at one brand you like and note the rules it follows.",
      },
      {
        id: "copyright",
        question: "You find a perfect photo on Google Images for a client's ad. Can you use it?",
        options: ["Yes, it's online", "Only if you have the right licence, for example from a stock site, or permission from the owner", "Yes, if you change it a little"],
        best: 1,
        why: "Most images online are protected by copyright. Using them without a licence can mean legal trouble for you and the client.",
        skill: "Copyright and licences",
        tip: "Learn what stock licences and Creative Commons allow.",
      },
    ],
    [
      {
        id: "formats",
        question: "The same ad is needed for a hoarding, an Instagram post and a story. What's the best approach?",
        options: ["Stretch one design to fit each", "Keep the core idea and redesign the layout for each size and how people see it", "Make three different ideas"],
        best: 1,
        why: "Each format is seen differently: from far away, in a feed, or full-screen. One idea adapted well keeps the campaign together.",
        skill: "Adapting to formats",
        tip: "Practise adapting one design into a square, a tall story and a wide banner.",
      },
      {
        id: "deadline",
        question: "Two clients need work by Friday and you can only finish one properly. What do you do?",
        options: ["Rush both and hope", "Tell your lead early, agree which comes first, and ask for help or a new date for the other", "Do the more fun one"],
        best: 1,
        why: "Studios run on deadlines. Raising a clash early lets your lead fix it before a client is let down.",
        skill: "Managing deadlines",
        tip: "Prepare an example of handling too much work at once.",
      },
      {
        id: "ai-tools",
        question: "Should a designer use AI image tools for client work?",
        options: ["Never", "They can help with ideas and quick drafts, but check the licence terms, the client's rules, and do the final craft yourself", "Yes, for everything, it's faster"],
        best: 1,
        why: "Many studios use them for early ideas. Licences, client rules and quality still matter, and your judgement is what gets hired.",
        skill: "Using AI tools well",
        tip: "Be ready to say how you'd use, and not use, AI tools in your work.",
      },
      {
        id: "portfolio",
        question: "What makes a strong portfolio for a first design job?",
        options: ["Every piece you've ever made", "A few strong projects, each showing the brief, your idea, the process and the final work", "Only your most colourful pieces"],
        best: 1,
        why: "Reviewers spend minutes, not hours. A few projects that show your thinking beat many that don't.",
        skill: "Building a portfolio",
        tip: "Cut your portfolio to your five strongest projects and explain each one.",
      },
      {
        id: "why-design",
        question: "\u201cWhy design?\u201d Which answer works best?",
        options: ["I've always been creative", "A project where your design solved a real problem, like more people coming to a college event, and how you know", "Design is fun"],
        best: 1,
        why: "Design is creativity with a purpose. A project with a result shows you understand that.",
        skill: "Answering \u201cWhy design?\u201d",
        tip: "Prepare one true story where your design made a difference.",
      },
    ],
  ],
  interview: {
    question: "A small bakery's Instagram posts get very few likes or visits to the shop. They ask you to redesign their posts. How do you approach it?",
    checks: [
      "Understand the customer and what the posts are for",
      "Explain your design choices, not just how it looks",
      "Say how you'd know the new posts worked",
    ],
    weak: "I'd make the posts more colourful and modern, with trendy fonts.",
    strong:
      "First I'd ask who their customers are and what they want people to do: visit the shop, order online, or come for a new item. Then I'd look at their current posts and a few bakeries that do well. I'd focus on clear, appetising photos of the food, one simple message per post, and a consistent look with their colours and logo so people recognise them. Then I'd track saves, messages and visits that mention Instagram over a month, and compare with before.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: Pearl graphics certificate (fee not shown on the page); NID short courses (closed or sold out);
    // Arena Animation, MAAC and JD Institute (no fee on their pages); AND Academy motion graphics (batch date out of date).
    // We found no well-run graphic design course under ₹60,000 with its fee on its own page.
    checked: "25 December 2026",
    list: [
      {
        provider: "AND Academy (IIAD's online school)",
        programme: "Certificate in Graphic Design",
        fee: "\u20b963,000",
        detail: "Plus GST. 5 months part-time, live online evening classes. No design background needed. Placement support.",
        url: "https://www.andacademy.com/graphic-design-courses/certificate-in-graphic-design/",
      },
      {
        provider: "MICA Ahmedabad",
        programme: "PG Certificate in Crafting Creative Communications",
        fee: "\u20b914.5 lakh",
        detail: "Including tuition and living on campus; may change. 1 year residential. For graduates with 50%, entry through MICAT. For art director and copywriter jobs.",
        url: "https://www.mica.ac.in/school-of-applied-creativity/pgcm-in-crafting-creative-communications/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Design",
    summary:
      "We're building Prepare Me for graphic and visual design jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Graphic designer", "Illustrator or motion designer", "Content designer"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like what to ask a client before you design, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or design problem. Talk it through out loud, as you would in a studio interview." },
        { title: "See what to fix", text: "Honest feedback on your thinking, your design reasons and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Briefs and ideas", covers: "Understand a brief, find an idea, and explain why it works." },
        { skill: "Design basics", covers: "Hierarchy, type, colour, layout and working within brand guidelines." },
        { skill: "Working with clients", covers: "Handle vague feedback, deadlines and changes calmly." },
        { skill: "Formats and rights", covers: "Adapt work across print and social, and use images and AI tools legally." },
        { skill: "Portfolio and your story", covers: "Present your work, \u201cwhy design?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Understanding a brief", "Hierarchy and layout", "Type and colour", "Your portfolio and a full mock"],
          sample: "Walk me through one project in your portfolio: the brief, your idea, and what you'd change.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Brands and guidelines", "Client feedback", "Adapting to formats", "Design problems, start to finish"],
          sample: "The client says \u201cmake it pop\u201d. What do you ask, and what do you change?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Copyright and licences", "AI tools in design, used well", "Your applications", "The final interviews"],
          sample: "A bakery's Instagram posts get few visits. How would you redesign them?",
        },
      ],
    },
  },
};
