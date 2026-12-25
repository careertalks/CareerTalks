import type { Sector } from "./types";

// Law has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "law-legal").
// Every question tests what a junior associate, in-house contracts executive or legal researcher is asked.
export const LAW_SECTOR: Sector = {
  slug: "law-legal",
  title: "Law",
  metaDescription:
    "See legal news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what practical law courses in India charge.",
  newsTitle: "Legal news worth talking about",
  quiz: [
    [
      {
        id: "research",
        question: "A partner asks whether a clause is enforceable, and needs the answer by evening. Where do you start?",
        options: [
          "A quick web search",
          "The law that applies and the latest Supreme Court or High Court judgments on it, checking they haven't been overruled",
          "Ask a batchmate",
        ],
        best: 1,
        why: "An answer is only as good as its sources. Starting from the law and recent judgments, and checking they still stand, is what partners expect.",
        skill: "Legal research",
        tip: "Always check a judgment is still good law before you rely on it.",
      },
      {
        id: "memo",
        question: "How should a research memo to a partner begin?",
        options: ["Everything you searched, in order", "Your short answer, then the reasons and the judgments behind it", "The facts of the case"],
        best: 1,
        why: "Partners are busy and read the top first. A clear answer in two lines, followed by the support, makes the memo useful straight away.",
        skill: "Writing a memo",
        tip: "Put your answer in the first two lines of every memo.",
      },
      {
        id: "delay-clause",
        question: "A client's supply contract says nothing about what happens if the supplier delivers late. What do you suggest?",
        options: [
          "Nothing, the law will cover it",
          "Add a clause on delivery dates, an agreed payment for delay, and the right to end the contract",
          "Remove the delivery dates",
        ],
        best: 1,
        why: "Without a clause, the client must prove its losses in a slow dispute. An agreed payment for delay (liquidated damages) and a right to end the contract make the remedy clear.",
        skill: "Drafting contracts",
        tip: "Know the common clauses: indemnity, termination, limitation of liability and force majeure.",
      },
      {
        id: "confidential",
        question: "A friend asks you about a big deal your firm is working on. What do you tell them?",
        options: ["Just a little, they're a friend", "Nothing about the client's matter", "Only what you think is harmless"],
        best: 1,
        why: "Keeping client matters confidential is a lawyer's duty. A careless comment can cost the firm a client and you your job.",
        skill: "Client confidentiality",
        tip: "Never discuss client work outside the team, even casually.",
      },
      {
        id: "mistake",
        question: "You spot a mistake in a document that has already gone to the client. What do you do?",
        options: ["Say nothing and hope nobody notices", "Tell your senior straight away, with a fix ready", "Quietly correct it in the next version"],
        best: 1,
        why: "Mistakes found early are easy to fix. Hiding one damages trust far more than the mistake itself.",
        skill: "Owning a mistake",
        tip: "Flag mistakes early, and bring a fix with you.",
      },
    ],
    [
      {
        id: "indemnity",
        question: "In simple words, what does an indemnity clause do?",
        options: ["It ends the contract", "One side promises to cover the other's losses from certain events", "It sets the price"],
        best: 1,
        why: "Clients rarely read legal language. Being able to say what a clause does in one plain sentence is a skill interviewers test often.",
        skill: "Explaining clauses simply",
        tip: "Practise explaining five common clauses to someone who isn't a lawyer.",
      },
      {
        id: "data",
        question: "A company collects customers' phone numbers and addresses. Which Indian law sets rules on how it handles that data?",
        options: ["Only the IT Act", "The Digital Personal Data Protection Act, 2023", "The Consumer Protection Act"],
        best: 1,
        why: "The DPDP Act sets rules on consent, use and protection of personal data. In-house legal and compliance teams deal with it more and more.",
        skill: "Data protection basics",
        tip: "Know what consent and a data breach mean under the DPDP Act.",
      },
      {
        id: "limitation",
        question: "A client wants to sue for money owed to them for four years. What do you check first?",
        options: ["How much is owed", "Whether the time limit to sue has passed", "How rich the other side is"],
        best: 1,
        why: "Under the Limitation Act, most claims for money must be brought within three years. If time has run out, a strong case can still fail.",
        skill: "Checking time limits",
        tip: "Check the time limit first for any new dispute.",
      },
      {
        id: "markup",
        question: "The other side's lawyer sends a draft with a clause that is very unfair to your client. What do you do?",
        options: ["Accept it to keep the deal moving", "Mark up the clause, explain why, and offer a fair alternative", "Reject the whole draft"],
        best: 1,
        why: "Deals close when both sides can live with the terms. Offering a fair alternative protects your client and keeps the talks going.",
        skill: "Negotiating a draft",
        tip: "When you push back on a clause, suggest a fix, not just a no.",
      },
      {
        id: "why-firm",
        question: "“Why do you want to join our firm?” Which answer works best?",
        options: ["It's a top firm", "Work the firm does that links to your internships or moots, and what you want to learn", "The pay is good"],
        best: 1,
        why: "Every candidate says the firm is top. Linking its real work to what you've already done shows you've done your homework and will fit in.",
        skill: "Answering “Why this firm?”",
        tip: "Read about two recent matters the firm worked on, and link them to your own experience.",
      },
    ],
  ],
  interview: {
    question: "A supplier delivered goods three weeks late, and your company lost orders because of it. Your manager asks what the company can do. How would you answer?",
    checks: [
      "Read the contract before giving advice",
      "Check the remedies it gives, and any notice or time limits",
      "Suggest a practical next step, not only court",
    ],
    weak: "We should take the supplier to court for all our losses straight away.",
    strong:
      "First I'd read the contract: the delivery date, any clause on delays such as an agreed payment for each day late, and whether the supplier can claim force majeure. I'd also check what notice the contract requires and by when. If it gives us a payment for delay, I'd send a formal notice claiming it, keep records of the lost orders, and try to settle with the supplier before thinking about arbitration or court, which are slower and cost more.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only practical courses for these
    // jobs (not degrees), with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: NLSIU PACE (only year-long PG diplomas); NLU Delhi M&A course (batch already started);
    // Asian School of Cyber Laws (fee only on other sites). LawSikho's prices rise on 1 January 2027, noted below.
    list: [
      {
        provider: "Enhelion",
        programme: "Diploma in Contract Drafting",
        fee: "\u20b93,599",
        detail: "Offer price, usually \u20b98,998, all charges included. Self-paced online, recorded lectures, an online exam and assignments. Open to students.",
        url: "https://www.enhelion.com/courses/diploma-in-contract-drafting/",
      },
      {
        provider: "NLU Delhi (with mentblue)",
        programme: "Contract Drafting, Negotiation and Strategy",
        fee: "\u20b915,000",
        detail: "Includes GST. 20 live online sessions at weekends, January to March 2027, taught by law firm partners. For law students and young lawyers. NLU Delhi certificate.",
        url: "https://mentblue.com/learning/courses/contract-commercial-drafting-ps16",
      },
      {
        provider: "LawSikho",
        programme: "Certificate Course in Technology Contracts",
        fee: "\u20b921,000",
        detail: "All charges included, rising to \u20b926,250 from 1 January 2027. 3 months online, live evening and weekend classes. Software and SaaS contracts.",
        url: "https://lawsikho.com/course/certificate-course-in-technology-contracts",
      },
      {
        provider: "LawSikho",
        programme: "Diploma in Advanced Contract Drafting, Negotiation and Dispute Resolution",
        fee: "\u20b953,000",
        detail: "All charges included, rising to \u20b966,250 from 1 January 2027. 1 year online, 8 to 10 hours a week, 50 live classes.",
        url: "https://lawsikho.com/course/diploma-advanced-contract-drafting-negotiation-dispute-resolution",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Law",
    summary:
      "We're building Prepare Me for legal jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Junior associate at a law firm", "In-house legal and contracts executive", "Legal researcher"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to read an indemnity clause, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or legal problem. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your reasoning, your structure and how clearly you explained it, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Legal research", covers: "Find the right law and judgments, check they still stand, and write a short memo." },
        { skill: "Contracts", covers: "Read and draft common clauses: indemnity, termination, limitation of liability and force majeure." },
        { skill: "Corporate and compliance", covers: "Company law basics, data protection, and what in-house teams check every day." },
        { skill: "Disputes", covers: "Time limits, legal notices, arbitration, and when going to court is worth it." },
        { skill: "Working well and your story", covers: "Confidentiality, owning mistakes, and your answer to “why this firm?”" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Legal research and memos", "Reading contracts", "Drafting common clauses", "Your stories and a full mock"],
          sample: "A partner needs to know by evening whether a non-compete clause in an employment contract can be enforced in India. How do you start?",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Company law and compliance", "Data protection", "Disputes and arbitration", "Legal problems, start to finish"],
          sample: "The other side sends a draft with a liability clause that's unfair to your client. How do you mark it up?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Negotiation and client calls", "Legal tech and AI tools, and checking their work", "Your applications", "The final interviews"],
          sample: "An AI tool gives you a judgment to cite. How do you check it's real, and still good law?",
        },
      ],
    },
  },
};
