import type { CareerSlug } from "@/lib/career-config";

export interface QuizOption {
  label: string;
  /** Careers this answer points to, best fit first. */
  careers: CareerSlug[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What kind of problems do you enjoy solving?",
    options: [
      { label: "Technical puzzles and building things with code or data", careers: ["software-development", "ai-data-science", "telecommunications", "core-engineering"] },
      { label: "Strategic challenges involving money, markets, or people", careers: ["consulting", "business-entrepreneurship", "fintech", "retail-logistics", "real-estate", "finance-accounting", "sales-business-development"] },
      { label: "Scientific mysteries and understanding how things work", careers: ["core-engineering", "automotive", "biotech-pharma", "clean-tech"] },
      { label: "Creative challenges that involve design, expression, or human connection", careers: ["creative-arts", "ux-design", "architecture-planning", "fashion-design", "human-resources"] },
    ],
  },
  {
    id: 2,
    question: "What does your ideal work day look like?",
    options: [
      { label: "Coding, analysing data, or experimenting with new technology", careers: ["ai-data-science", "software-development", "telecommunications", "fintech", "finance-accounting"] },
      { label: "Leading meetings, closing deals, or planning strategy", careers: ["sales-business-development", "product-management", "consulting", "business-entrepreneurship", "real-estate", "law-legal"] },
      { label: "Running experiments, doing research, or working in a lab or the field", careers: ["clean-tech", "biotech-pharma", "healthcare-management", "core-engineering"] },
      { label: "Designing, writing, working with creative teams, or helping people", careers: ["ux-design", "digital-marketing", "creative-arts", "education-social-work", "hospitality-management"] },
    ],
  },
  {
    id: 3,
    question: "Which school subject do you enjoy the most?",
    options: [
      { label: "Mathematics, Computer Science, or Statistics", careers: ["ai-data-science", "software-development", "fintech", "finance-accounting", "core-engineering"] },
      { label: "Economics, Business Studies, or Accounting", careers: ["finance-accounting", "fintech", "business-entrepreneurship", "retail-logistics", "real-estate", "consulting", "sales-business-development"] },
      { label: "Biology, Chemistry, Physics, or Environmental Science", careers: ["healthcare-management", "core-engineering", "biotech-pharma", "clean-tech", "automotive"] },
      { label: "Art, Literature, Psychology, or Social Studies", careers: ["law-legal", "ux-design", "human-resources", "creative-arts", "education-social-work"] },
    ],
  },
  {
    id: 4,
    question: "What matters most to you in a career?",
    options: [
      { label: "High salary and being at the front of new technology", careers: ["product-management", "ai-data-science", "software-development", "ux-design"] },
      { label: "Building wealth, independence, and influence", careers: ["real-estate", "finance-accounting", "business-entrepreneurship", "law-legal", "sales-business-development", "consulting"] },
      { label: "Making a real difference to health, the environment, or society", careers: ["healthcare-management", "clean-tech", "biotech-pharma", "core-engineering"] },
      { label: "Creative fulfilment, helping people, or expressing ideas", careers: ["education-social-work", "creative-arts", "fashion-design", "hospitality-management", "ux-design"] },
    ],
  },
  {
    id: 5,
    question: "How do you prefer to work?",
    options: [
      { label: "On my own, deep in focus with few interruptions", careers: ["software-development", "ai-data-science", "biotech-pharma", "finance-accounting"] },
      { label: "In a fast-paced team with lots of collaboration and networking", careers: ["hospitality-management", "consulting", "business-entrepreneurship", "product-management", "digital-marketing", "sales-business-development"] },
      { label: "A mix of fieldwork, research, and hands-on problem solving", careers: ["telecommunications", "core-engineering", "clean-tech", "automotive", "architecture-planning", "ux-design"] },
      { label: "Around people, with lots of variety in the day", careers: ["human-resources", "sales-business-development", "hospitality-management", "education-social-work", "healthcare-management"] },
    ],
  },
  {
    id: 6,
    question: "What would you do with a free weekend?",
    options: [
      { label: "Build a side project, learn a programming language, or try new apps", careers: ["software-development", "ai-data-science", "product-management", "ux-design", "core-engineering"] },
      { label: "Read about startups, visit a market, or work on a business idea", careers: ["retail-logistics", "sales-business-development", "business-entrepreneurship", "digital-marketing", "consulting", "finance-accounting"] },
      { label: "Go hiking, visit a science museum, or watch a nature documentary", careers: ["clean-tech", "biotech-pharma", "core-engineering"] },
      { label: "Draw, write, redesign your room, or volunteer at a community event", careers: ["fashion-design", "ux-design", "creative-arts", "architecture-planning", "education-social-work"] },
    ],
  },
  {
    id: 7,
    question: "Which headline would you click first?",
    options: [
      { label: "“New model breaks records in scientific discovery”", careers: ["ai-data-science", "software-development", "core-engineering"] },
      { label: "“25-year-old founder raises funding for her startup”", careers: ["business-entrepreneurship", "fintech", "product-management", "consulting", "finance-accounting", "sales-business-development"] },
      { label: "“Breakthrough gene therapy treats a disease once thought untreatable”", careers: ["biotech-pharma", "healthcare-management"] },
      { label: "“Design studio wins award for sustainable architecture”", careers: ["architecture-planning", "creative-arts", "clean-tech", "ux-design"] },
    ],
  },
];

export interface CareerNote {
  /** Finishes the sentence "Worth a closer look if ...". */
  suits: string;
  /** What a normal working day involves, in one or two plain sentences. */
  day: string;
  /** The honest downside people discover after a year or two. */
  hard: string;
  /** Something a student can do this week, offline or online, at no cost. */
  tryThis: string;
}

export const careerNotes: Record<CareerSlug, CareerNote> = {
  "finance-accounting": {
    suits: "you are careful with numbers and like things to add up exactly",
    day: "Checking accounts and records, preparing tax and audit work, and explaining what the numbers say about a business.",
    hard: "Busy seasons around year-end and tax deadlines mean long hours, and small mistakes matter.",
    tryThis: "Download one listed company's annual report and find its sales, its profit and how much cash it has.",
  },
  "sales-business-development": {
    suits: "you enjoy talking to new people and don't mind hearing no",
    day: "Finding possible customers, calling and meeting them, understanding what they need, and following up until they decide.",
    hard: "Most calls end in no, and pay often depends on targets, so some months are stressful.",
    tryThis: "Pick a product you like and explain to a friend, in two minutes, why they should buy it. Ask them what nearly made them say no.",
  },
  consulting: {
    suits: "you like breaking big, messy problems into smaller ones and presenting a clear answer",
    day: "Gathering facts and numbers, building slides and spreadsheets, and talking to clients about what to do next.",
    hard: "Deadlines are tight, travel can be frequent, and getting in usually means passing several case interviews.",
    tryThis: "Ask yourself why a shop near you is busier than the one next to it, and list three things you'd check to find out.",
  },
  "core-engineering": {
    suits: "you like knowing how machines, circuits or buildings work, and why they fail",
    day: "Designing and checking parts or plans, solving problems on a factory floor or site, and making sure work is safe and on time.",
    hard: "Sites and plants can be far from cities, and the job asks you to keep your engineering basics sharp years after college.",
    tryThis: "Take apart something broken at home, like an old fan or charger, and write down what each part does.",
  },
  "ux-design": {
    suits: "you notice when an app is confusing and want to know why",
    day: "Talking to users, sketching and testing screens, and agreeing with product managers and developers on what to build.",
    hard: "You'll need a portfolio to get hired, and your work is judged by how real people use it, not by how it looks.",
    tryThis: "Watch a family member use an app they find hard, without helping. Note every place they get stuck.",
  },
  "ai-data-science": {
    suits: "you like working out why something happened, and you don't mind checking the same numbers twice",
    day: "Cleaning messy data, testing whether a pattern is real, and explaining the result to people who just want a yes or no.",
    hard: "Most of the time goes on preparing data, not building clever models. Entry roles now expect solid statistics, not just a course certificate.",
    tryThis: "Download a free public dataset (India's data.gov.in has hundreds) and answer one question about it in a spreadsheet.",
  },
  "software-development": {
    suits: "you enjoy fixing things that don't work, and can stay with one problem for a long time",
    day: "Writing and reviewing code, fixing what broke, and agreeing with teammates on how a feature should work.",
    hard: "The work changes every few years, so you keep learning for the whole career. Long stretches of debugging are normal.",
    tryThis: "Build one tiny thing you would actually use, like a page that tracks your study hours, and finish it.",
  },
  fintech: {
    suits: "you are careful with details and curious about how money moves",
    day: "Building or checking the systems that move money: payments, lending, fraud checks, and the rules around them.",
    hard: "Mistakes cost real money and regulators watch closely, so there is a lot of process and checking.",
    tryThis: "Pick one payment app you use and write down every step a ₹100 payment goes through. Then look up what UPI does at each step.",
  },
  "business-entrepreneurship": {
    suits: "you like selling an idea, and can keep going when the first try fails",
    day: "Talking to customers, working out what to sell and at what price, and keeping the numbers honest.",
    hard: "Results are uncertain for a long time and most early ideas fail. You need to be comfortable with no clear answer.",
    tryThis: "Sell something small to five people this month, even notes or snacks, and write down what made them say yes or no.",
  },
  "clean-tech": {
    suits: "you care about the environment and like measuring whether something really works",
    day: "Planning, measuring and improving energy or environmental projects, often split between site visits and analysis.",
    hard: "Projects depend on government policy and funding, so timelines move. Field roles can mean travel and heat.",
    tryThis: "Look at your home's electricity bill and work out which two appliances use the most. That is the core of an energy audit.",
  },
  telecommunications: {
    suits: "you like knowing how things connect, and stay calm when something breaks",
    day: "Keeping networks running: setting up equipment, watching for faults and fixing them, sometimes at odd hours.",
    hard: "On-call shifts and outages are part of the job. The work is critical but rarely visible.",
    tryThis: "Run a speed test at three spots at home and work out why they differ. Then read how Wi-Fi signals weaken through walls.",
  },
  "biotech-pharma": {
    suits: "you are patient, precise and happy to repeat a test until you trust the result",
    day: "Running careful experiments, recording every step, and repeating tests until the results can be trusted.",
    hard: "Experiments fail often and progress is slow. Research roles usually need a master's or PhD.",
    tryThis: "Read about one medicine you or your family has taken: how it was tested and how many years it took to approve.",
  },
  automotive: {
    suits: "you like taking machines apart to see how they work",
    day: "Designing, testing or building parts and systems for vehicles, increasingly electric ones, with a lot of testing and paperwork.",
    hard: "Safety rules make changes slow, and factory roles can mean shifts and noise.",
    tryThis: "Visit a two-wheeler service centre and ask a mechanic what goes wrong most often, and why.",
  },
  "retail-logistics": {
    suits: "you like organising things and solving problems quickly when plans change",
    day: "Making sure the right stock is in the right place at the right time, and fixing it fast when it isn't.",
    hard: "Busy seasons are intense, and problems rarely wait for office hours.",
    tryThis: "Track one online order from 'ordered' to 'delivered' and list every hand it might have passed through.",
  },
  "digital-marketing": {
    suits: "you like writing or making things, and also want to know whether they worked",
    day: "Writing, planning and testing campaigns, then reading the numbers to see what actually worked.",
    hard: "Results are measured weekly and platforms change their rules often. Creativity alone is not enough; you need to like numbers.",
    tryThis: "Pick a brand you follow and compare its last ten posts. Work out which got the most response and guess why.",
  },
  "product-management": {
    suits: "you notice what annoys people about an app, and like getting a group to agree on a fix",
    day: "Deciding what a team should build next and why, then helping designers and engineers ship it.",
    hard: "You are responsible for results but cannot order anyone to do anything. Most first jobs need prior experience in another role.",
    tryThis: "Pick an app you use daily, write down one problem with it, and sketch how you would fix it in three steps.",
  },
  "real-estate": {
    suits: "you like meeting people, negotiating, and comparing places and prices",
    day: "Finding, valuing and negotiating property deals, with a lot of site visits, paperwork and phone calls.",
    hard: "Income can be uneven, especially early on, and deals depend on the market.",
    tryThis: "Compare rents for the same flat size in two nearby areas online and write down three reasons for the gap.",
  },
  "law-legal": {
    suits: "you read closely, enjoy a fair argument, and care about exact wording",
    day: "Reading closely, drafting documents, researching past cases and advising people on what they can and cannot do.",
    hard: "Early years mean long hours and modest pay in many firms. The reading load is heavy.",
    tryThis: "Read the terms of service of an app you use and write a one-paragraph summary a friend would understand.",
  },
  "fashion-design": {
    suits: "you notice how clothes are made as well as how they look",
    day: "Sketching and sourcing, working with fabric and factories, and adjusting designs to cost and season.",
    hard: "Deadlines follow the seasons and pay starts low. Taste matters, but so does knowing costs.",
    tryThis: "Take one piece of clothing you own and find out what it is made of, where, and roughly what it cost to make.",
  },
  "human-resources": {
    suits: "people tell you their problems, and you can listen to both sides",
    day: "Hiring, settling problems between people, and keeping policies fair and legal.",
    hard: "You often deliver bad news and handle conflict. You serve both the company and the employee, which can pull both ways.",
    tryThis: "Ask a working adult you know what made them join or leave their last job, and note the reasons.",
  },
  "architecture-planning": {
    suits: "you like drawing and think about how a space is used",
    day: "Drawing and revising plans, meeting clients and engineers, and visiting sites to check work.",
    hard: "The degree is long (five years in India) and early pay is modest. Revisions are endless.",
    tryThis: "Draw a floor plan of your home to scale on squared paper, then redesign one room to work better.",
  },
  "healthcare-management": {
    suits: "you stay organised under pressure and want your work to help patients",
    day: "Keeping hospitals and clinics running: staff, patients, records and budgets, often all at once.",
    hard: "It is high-pressure and sometimes emotional. Clinical roles add night shifts.",
    tryThis: "On your next clinic visit, notice every step from arriving to leaving. Where do people wait, and why?",
  },
  "hospitality-management": {
    suits: "you like looking after people and can think on your feet",
    day: "Looking after guests and teams in hotels, restaurants or events, solving problems on the spot.",
    hard: "Weekends, holidays and late nights are your busiest times. Starting roles are hands-on.",
    tryThis: "Help plan one family event end to end, budget included, and note what went wrong.",
  },
  "education-social-work": {
    suits: "you enjoy explaining things and are patient when progress is slow",
    day: "Teaching or supporting people, planning sessions and following up with individuals who need more help.",
    hard: "Pay is modest for the effort, and progress with people is slow and uneven.",
    tryThis: "Teach a younger student one topic you know well, then ask what was still confusing.",
  },
  "creative-arts": {
    suits: "you make things for fun already, and can take feedback on them",
    day: "Making and revising work to a brief, getting feedback, and presenting ideas to clients or teams.",
    hard: "Your work is judged in public and taste is subjective. Early income can be irregular.",
    tryThis: "Redesign one poster or app screen you think is bad, and show the before and after to three people.",
  },
};

/** Compare pages exist for every pair, in config order. */
export function compareSlug(a: CareerSlug, b: CareerSlug, order: CareerSlug[]): string {
  return order.indexOf(a) < order.indexOf(b) ? `${a}-vs-${b}` : `${b}-vs-${a}`;
}
