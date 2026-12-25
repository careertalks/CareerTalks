import type { Sector } from "./types";

// Fashion has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "fashion-design").
// Every question tests what an assistant designer, merchandiser or buying assistant, or apparel quality executive is asked.
export const FASHION_SECTOR: Sector = {
  slug: "fashion-design",
  title: "Fashion",
  metaDescription:
    "See fashion industry news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what fashion courses in India charge.",
  newsTitle: "Fashion news worth talking about",
  quiz: [
    [
      {
        id: "sell-through",
        question: "A brand made 1,000 kurtas and sold 400 at full price in the first month. What's its sell-through?",
        options: ["4%", "40%", "60%"],
        best: 1,
        why: "400 \u00f7 1,000 = 40%. Sell-through shows merchandisers which styles to reorder and which to mark down.",
        skill: "Sell-through",
        tip: "Learn sell-through, markdowns and margin, the numbers merchandisers live by.",
      },
      {
        id: "brief",
        question: "You're asked to design a summer range for a mid-price brand. What do you do first?",
        options: ["Sketch what you like", "Understand the customer, the price points, last season's best and worst sellers, and the trends that fit the brand", "Copy a luxury brand's runway looks"],
        best: 1,
        why: "Designs must sell to the brand's own customer at its price. Last season's sales and the customer come before personal taste.",
        skill: "Designing to a brief",
        tip: "Prepare how you'd research a brand's customer before designing.",
      },
      {
        id: "costing",
        question: "Your design needs a fabric that pushes the cost above the brand's price limit. What do you do?",
        options: ["Keep it, quality matters most", "Look for a similar fabric, simplify details, or change trims to bring cost down without losing the look", "Raise the selling price"],
        best: 1,
        why: "Designers work within a cost. Changing fabric, trims or construction keeps the look while meeting the price the customer will pay.",
        skill: "Costing a garment",
        tip: "Learn what goes into a garment's cost: fabric, trims, labour, overheads.",
      },
      {
        id: "fit",
        question: "Customers keep returning one style of jeans, saying they don't fit. What should the team check?",
        options: ["Nothing, customers are fussy", "The size chart, the fit sample, and whether the factory's measurements match the spec", "Change the photos"],
        best: 1,
        why: "Returns for fit usually come from a wrong size chart or measurements that drifted in production. Checking the spec finds it.",
        skill: "Fit and quality",
        tip: "Learn what a tech pack and a measurement spec sheet contain.",
      },
      {
        id: "lead-time",
        question: "A factory needs 90 days to make a range. When should orders go in for a Diwali launch?",
        options: ["A week before Diwali", "At least three months before, plus time for shipping, checks and stores", "On Diwali"],
        best: 1,
        why: "Fashion works months ahead. Missing the lead time means missing the season, so planners work back from the launch date.",
        skill: "Planning to a season",
        tip: "Practise working backwards from a launch date to when designs and orders are due.",
      },
    ],
    [
      {
        id: "sustainable",
        question: "A brand wants to call a range \u201csustainable\u201d. What should it be able to show?",
        options: ["A green label is enough", "Real facts, like the fabric source, certifications, or less water and waste, that it can prove", "That it's popular"],
        best: 1,
        why: "Claims without proof are greenwashing, and customers and regulators are checking. Specific, provable facts protect the brand.",
        skill: "Honest sustainability",
        tip: "Know a few real fabric certifications and what they prove.",
      },
      {
        id: "fabric",
        question: "Why is cotton often chosen for Indian summer wear?",
        options: ["It's the cheapest fabric", "It breathes and absorbs sweat, so it's comfortable in heat", "It never wrinkles"],
        best: 1,
        why: "Fabric choice follows how a garment will be worn. Knowing fibres and their behaviour is basic for designers and merchandisers.",
        skill: "Fabric knowledge",
        tip: "Learn the main fibres: cotton, linen, polyester, viscose and blends, and when each is used.",
      },
      {
        id: "trend",
        question: "A trend is everywhere on social media. Should your brand jump on it?",
        options: ["Yes, always", "Check if it suits your customer, price and timing, and test it small before a big order", "Never follow trends"],
        best: 1,
        why: "Not every trend fits every brand, and some fade before stock arrives. A small test order limits the risk.",
        skill: "Judging trends",
        tip: "Prepare how you'd decide whether a trend fits a brand.",
      },
      {
        id: "portfolio",
        question: "What makes a strong fashion portfolio for a first job?",
        options: ["Only finished photos of garments", "A few projects showing research, sketches, fabric choices, the finished piece, and who it's for", "As many designs as possible"],
        best: 1,
        why: "Employers want to see how you think, not just what you made. Showing the process from brief to garment does that.",
        skill: "Building a portfolio",
        tip: "Pick your three best projects and show the journey of each.",
      },
      {
        id: "why-fashion",
        question: "\u201cWhy fashion?\u201d Which answer works best?",
        options: ["I've always loved clothes", "A project or job, like designing for a college show or working at a store, and what you learned about customers", "Fashion is glamorous"],
        best: 1,
        why: "Loving clothes is common. A real project that shows you understand customers and the work stands out.",
        skill: "Answering \u201cWhy fashion?\u201d",
        tip: "Prepare one true story from a project, internship or shop job.",
      },
    ],
  ],
  interview: {
    question: "A brand's new summer range sold only 25% of its stock at full price in six weeks. How would you find out why, and what would you do?",
    checks: [
      "Find which styles, sizes and stores did badly",
      "Check price, fit, timing and how it was shown",
      "Say what you'd do now and for next season",
    ],
    weak: "I'd put the whole range on 50% off and design something more trendy next time.",
    strong:
      "First I'd break the sales down by style, colour, size and store, since a few styles often drag the whole range down. Then I'd check why those didn't sell: price compared with similar brands, fit and returns, whether stock reached stores on time, and how it was shown online and in store. If, say, two styles had high fit returns, I'd fix the spec for future orders, mark down only the slow styles, and track sell-through weekly.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: NIFT continuing education (this year's admissions closed); Pearl buying and merchandising
    // (fee not in its fee table); Vskills (a short online test, not training); Fibre2Fashion-style aggregators.
    checked: "25 December 2026",
    list: [
      {
        provider: "YMCA Institute for Fashion Technology, New Delhi",
        programme: "Fashion Marketing and Merchandising (6 months)",
        fee: "\u20b946,305",
        detail: "Including tax, plus \u20b9600 registration. In person in Delhi, open after Class 12. Check the next batch date with them.",
        url: "https://www.newdelhiymca.in/ift/programme/fashion-marketing-and-merchandising",
      },
      {
        provider: "ATDC (Apparel Training & Design Centre)",
        programme: "Certificate in Apparel Merchandiser, or QC Executive",
        fee: "\u20b947,500",
        detail: "One payment, GST not stated. 6 months in person at ATDC centres. Merchandiser needs a degree; QC Executive needs Class 12. Sessions start January 2027.",
        url: "https://atdcindia.co.in/certificate-programmes/",
      },
      {
        provider: "ATDC (Apparel Training & Design Centre)",
        programme: "Fashion Design Technology Diploma (1 year)",
        fee: "\u20b995,000",
        detail: "In two instalments, plus \u20b91,500 registration; GST not stated. 1,040 hours in person with internships. Open after Class 12.",
        url: "https://atdcindia.co.in/about-avi-diploma-programmes/",
      },
      {
        provider: "Pearl Academy",
        programme: "Professional Certificate in Fashion Design for Women's Wear (6 months)",
        fee: "\u20b94,44,778",
        detail: "Including GST. On campus, age 17 and over. Next intake July 2027.",
        url: "https://pearlacademy.com/admissions/fee-structure",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Fashion",
    summary:
      "We're building Prepare Me for fashion jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Assistant fashion designer", "Merchandiser or buying assistant", "Apparel quality executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like what sell-through tells a merchandiser, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or design problem. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your thinking about customers, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Designing to a brief", covers: "Design for a real customer and price, from research to range." },
        { skill: "Fabric and fit", covers: "Fibres, tech packs, size charts and why garments fail fit checks." },
        { skill: "Merchandising numbers", covers: "Sell-through, markdowns, margins and costing a garment." },
        { skill: "Planning and sourcing", covers: "Seasons, lead times, factories, and honest sustainability claims." },
        { skill: "Portfolio and your story", covers: "Present your work, \u201cwhy fashion?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Designing to a brief", "Fabrics and fit", "Costing a garment", "Your portfolio and a full mock"],
          sample: "Walk me through one project in your portfolio: who it was for and why you chose that fabric.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Merchandising numbers", "Seasons and lead times", "Returns and quality problems", "Full case questions"],
          sample: "A style of jeans keeps getting returned for fit. What would you check?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Trends and sustainability", "AI tools in design and buying", "Your applications", "The final interviews"],
          sample: "A trend is everywhere on social media. Should your brand follow it? How would you decide?",
        },
      ],
    },
  },
};
