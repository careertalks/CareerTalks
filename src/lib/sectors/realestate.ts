import type { Sector } from "./types";

// Real estate has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "real-estate").
// Every question tests what a sales or leasing executive, property or facility executive, or research and valuation
// analyst is asked. About how the work is done, never personal property-buying advice.
export const REALESTATE_SECTOR: Sector = {
  slug: "real-estate",
  title: "Real estate",
  metaDescription:
    "See real estate news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what real estate courses in India charge.",
  newsTitle: "Real estate news worth talking about",
  quiz: [
    [
      {
        id: "carpet",
        question: "A buyer asks why the flat is advertised as 1,200 sq ft but feels smaller inside. What's the honest answer?",
        options: ["They're imagining it", "Explain carpet area (the usable floor inside the walls) versus larger measures that include walls and shared spaces", "Say all flats feel small"],
        best: 1,
        why: "Under RERA, flats in India must be sold on carpet area. Explaining the difference clearly builds trust and avoids disputes.",
        skill: "Area measures",
        tip: "Learn carpet area, built-up area and super built-up area, and which one RERA uses.",
      },
      {
        id: "rera",
        question: "What is RERA mainly for?",
        options: ["Setting property prices", "Registering projects and protecting buyers, for example on delivery dates and how buyers' money is used", "Collecting property tax"],
        best: 1,
        why: "RERA, the Real Estate (Regulation and Development) Act, makes developers register projects and share key details, and gives buyers a place to complain.",
        skill: "RERA basics",
        tip: "Know what a RERA registration shows and why buyers check it.",
      },
      {
        id: "yield",
        question: "A shop costs \u20b950 lakh and rents for \u20b925,000 a month. What's the yearly rental yield?",
        options: ["About 2%", "About 6%", "About 25%"],
        best: 1,
        why: "\u20b925,000 \u00d7 12 = \u20b93 lakh a year, and \u20b93 lakh \u00f7 \u20b950 lakh = 6%. Yield is the first number investors and analysts check.",
        skill: "Rental yield",
        tip: "Practise rental yield with lakh and crore figures until it's quick.",
      },
      {
        id: "objection",
        question: "A buyer likes the flat but says the project is too far from the city. What do you do?",
        options: ["Say it's not far", "Ask where they travel often, and share honest travel times and what's coming nearby", "Offer a discount straight away"],
        best: 1,
        why: "Understanding their real worry lets you answer it honestly. Pretending distance doesn't matter loses trust quickly.",
        skill: "Handling buyer worries",
        tip: "Practise answers to common worries: distance, price, delivery date, builder trust.",
      },
      {
        id: "vacancy",
        question: "An office building you manage has 30% of its space empty. What do you look at?",
        options: ["Wait for the market", "How rent, size, facilities and location compare with nearby buildings that are full", "Cut rent by half straight away"],
        best: 1,
        why: "Comparing with buildings that are full shows why tenants choose them. The answer may be price, but it may be parking, lifts or flexible spaces.",
        skill: "Leasing and vacancy",
        tip: "Learn what tenants compare when choosing an office.",
      },
    ],
    [
      {
        id: "comps",
        question: "How would you estimate the value of a flat for sale?",
        options: ["Ask the owner what they want", "Look at recent sale prices of similar flats nearby, then adjust for size, floor, age and condition", "Use the price from five years ago"],
        best: 1,
        why: "Comparing with similar recent sales is the most common way to value homes. Adjustments make the comparison fair.",
        skill: "Valuation basics",
        tip: "Learn the comparable sales method, and when the income method is used instead.",
      },
      {
        id: "maintenance",
        question: "Residents complain the lifts in a society keep breaking down. As the facility executive, what do you do?",
        options: ["Put up a sorry note", "Check the maintenance records and contract, get the lift company to find the cause, and keep residents updated", "Tell them to use the stairs"],
        best: 1,
        why: "Repeated breakdowns point to missed maintenance or a worn part. Records and the service contract show who must fix it, and updates keep residents calm.",
        skill: "Facility management",
        tip: "Know what a service contract and a maintenance schedule cover.",
      },
      {
        id: "honest",
        question: "A buyer asks if the project will be delivered on time. You know it's already six months behind. What do you say?",
        options: ["Promise it will be on time", "Tell them the truth and show the RERA date and current progress", "Change the subject"],
        best: 1,
        why: "Buyers check RERA updates and talk to each other. Honesty keeps your name good, and false promises can bring legal trouble.",
        skill: "Selling honestly",
        tip: "Prepare how you'd share bad news with a customer without losing them.",
      },
      {
        id: "demand",
        question: "A developer asks whether to build 1BHK or 3BHK flats on a site near a new IT park. How do you decide?",
        options: ["Build whatever sold last year", "Study who will live there, what they earn, what nearby projects sold fastest, and rents in the area", "Build the biggest flats for most profit"],
        best: 1,
        why: "Research on buyers and nearby sales shows what will sell quickly. Young IT workers may want smaller flats or rentals.",
        skill: "Market research",
        tip: "Practise sizing up demand for a site from who lives and works nearby.",
      },
      {
        id: "why-re",
        question: "\u201cWhy real estate?\u201d Which answer works best?",
        options: ["You can earn big commissions", "Something real, like helping family rent or buy, or a project you studied, and what interested you", "Everyone needs a house"],
        best: 1,
        why: "A real example shows you understand the work and the people. Commission talk can sound like you'd push people into bad deals.",
        skill: "Answering \u201cWhy real estate?\u201d",
        tip: "Prepare one true story about property, buildings or a city you know well.",
      },
    ],
  ],
  interview: {
    question: "A new residential project has sold only 20% of its flats in six months, while a nearby project sold 60%. How would you find out why?",
    checks: [
      "Compare the two projects fairly",
      "Talk to buyers who visited but didn't buy",
      "Suggest a change, and say how you'd know it worked",
    ],
    weak: "I'd suggest more advertising and a festival discount.",
    strong:
      "First I'd compare the two projects: price per square foot of carpet area, flat sizes, amenities, the developer's track record and delivery date. Then I'd look at site visits and talk to people who visited but didn't buy, to hear the real reason. If, say, our 3BHKs are too big and pricey for buyers in the area, I'd suggest changing the mix or payment plan for the next phase, and track bookings per site visit each month.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: valuation courses (need a prior qualification and work experience); CEPT real estate programme
    // (no 2027 batch yet); RICS's own UK certificate (priced in pounds, page wouldn't load); Vskills and IISDT (offer prices).
    checked: "25 December 2026",
    list: [
      {
        provider: "Rustomjee Academy for Global Careers",
        programme: "MahaRERA Real Estate Agents Training and Certificate Exam",
        fee: "\u20b95,900",
        detail: "Including GST. 20 hours live online. Required for real estate agents and sales executives in Maharashtra. Next batch 4 to 8 January 2027. No placement service.",
        url: "https://ragc.in/real-estate-agents-training-program/",
      },
      {
        provider: "RICS School of Built Environment, Amity University (Mumbai)",
        programme: "Certificate Program in Real Estate Management",
        fee: "\u20b91,00,000",
        detail: "For each semester, GST not stated. Open after Class 12 or a diploma with 55%. 2027 dates not announced yet.",
        url: "https://www.ricssbe.org/ug-program/certificate-program-in-real-estate-management-mumbai",
      },
      {
        provider: "RICS School of Built Environment, Amity University (Noida)",
        programme: "PG Diploma in Facilities Management",
        fee: "\u20b92,20,500",
        detail: "For each of two semesters, GST not stated, plus a \u20b91,500 application fee. For graduates with 50%, with a summer internship and placement help. 2027 dates not announced yet.",
        url: "https://www.ricssbe.org/pg-program/post-graduate-diploma-in-facilities-management-noida",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Real Estate",
    summary:
      "We're building Prepare Me for real estate jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Real estate sales or leasing executive", "Property or facility executive", "Research or valuation analyst"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like carpet area versus built-up area, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question, sum or role-play. Say your answer out loud, as you would to a real buyer or manager." },
        { title: "See what to fix", text: "Honest feedback on your facts, your reasoning and how clearly you spoke, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Property basics", covers: "Area measures, RERA, approvals and the steps in buying or renting." },
        { skill: "Numbers", covers: "Rental yield, price per square foot and simple valuation." },
        { skill: "Selling and leasing", covers: "Understand buyers and tenants, answer their worries honestly, and close." },
        { skill: "Managing property", covers: "Maintenance, tenants, vacancies and service contracts." },
        { skill: "Your story", covers: "\u201cWhy real estate?\u201d, your internship stories, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How property is measured and sold", "RERA and approvals", "Rental yield and prices", "Your stories and a full mock"],
          sample: "A buyer asks why a 1,200 sq ft flat feels smaller inside. Explain it honestly.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Selling to buyers", "Leasing to businesses", "Managing a property", "Role-plays, start to finish"],
          sample: "An office building has 30% of its space empty. What would you look at?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Valuation and market research", "Data and AI tools in property", "Your applications", "The final interviews"],
          sample: "Should a developer build 1BHK or 3BHK flats near a new IT park? How would you decide?",
        },
      ],
    },
  },
};
