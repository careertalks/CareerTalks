import type { Sector } from "./types";

// Biotech and pharma has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "biotech-pharma").
// Every question tests what a research associate, clinical research coordinator or regulatory / QA executive is asked.
// About how the industry works, never medical advice.
export const BIOTECH_SECTOR: Sector = {
  slug: "biotech-pharma",
  title: "Biotech and pharma",
  metaDescription:
    "See biotech and pharma news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what courses in India charge.",
  newsTitle: "Biotech and pharma news worth talking about",
  quiz: [
    [
      {
        id: "control",
        question: "Your experiment shows a new compound slows cell growth. What should you have run alongside it?",
        options: ["Nothing, the result is clear", "A control: the same cells without the compound, under the same conditions", "A bigger dose"],
        best: 1,
        why: "Without a control, you can't tell if the compound did it or something else did. Controls are the first thing an interviewer asks about.",
        skill: "Experiment design",
        tip: "For any experiment, be able to name the control and what it rules out.",
      },
      {
        id: "notebook",
        question: "You made a mistake in your lab notebook. What do you do?",
        options: ["Tear out the page", "Strike it through with one line, write the correction, date and sign it", "Use correction fluid"],
        best: 1,
        why: "Records must show what really happened, including mistakes. This is part of good documentation practice, which regulators check.",
        skill: "Good documentation",
        tip: "Learn the basic rules of good documentation practice.",
      },
      {
        id: "phases",
        question: "What is a Phase 1 clinical trial mainly for?",
        options: ["Proving the medicine works better than others", "Checking safety and dose in a small group of people", "Selling the medicine"],
        best: 1,
        why: "Phase 1 tests safety and dose. Phase 2 looks at whether it works, and Phase 3 confirms it in many more people.",
        skill: "Clinical trial phases",
        tip: "Be able to say what each trial phase is for, in one line each.",
      },
      {
        id: "consent",
        question: "A trial participant seems unsure what they signed up for. As the coordinator, what do you do?",
        options: ["Carry on, they signed the form", "Explain the trial again in plain words, answer their questions, and make sure consent is real and voluntary", "Tell them it's too late"],
        best: 1,
        why: "Informed consent means the person truly understands and agrees, and can leave at any time. A signature alone isn't enough.",
        skill: "Informed consent",
        tip: "Know what informed consent requires and why it matters.",
      },
      {
        id: "deviation",
        question: "On a production line, a batch was mixed for 25 minutes instead of 30. What happens next?",
        options: ["Ship it, it's close enough", "Record it as a deviation, find the cause, and assess the batch before release", "Mix it for 5 more minutes and say nothing"],
        best: 1,
        why: "Any change from the approved process is a deviation. It must be recorded, investigated and judged, so patients get medicine made exactly as approved.",
        skill: "Quality and deviations",
        tip: "Learn what a deviation and a CAPA (corrective and preventive action) are.",
      },
    ],
    [
      {
        id: "repeat",
        question: "Your result is exciting, but you've only seen it once. What do you do?",
        options: ["Present it at the next meeting as a finding", "Repeat it, ideally with someone else, before calling it a result", "Publish it quickly before others do"],
        best: 1,
        why: "Results that can't be repeated aren't results. Replicating first protects you, your lab and the people who'd rely on it.",
        skill: "Reproducible results",
        tip: "Prepare one example of checking a surprising result before trusting it.",
      },
      {
        id: "gmp",
        question: "What does GMP stand for in pharma, and why does it matter?",
        options: ["General Medical Policy, for hospitals", "Good Manufacturing Practice, rules that make sure medicines are made safely and consistently", "Global Market Price, for selling"],
        best: 1,
        why: "GMP covers how medicines are made, checked and recorded. Factories are inspected against it, and failures can stop exports.",
        skill: "GMP basics",
        tip: "Know a few GMP basics: clean areas, records, training and change control.",
      },
      {
        id: "data-missing",
        question: "A trial site's data has several missing entries just before a deadline. What do you do?",
        options: ["Fill in likely values", "Raise queries with the site to get the real data, and note what's still missing", "Delete those patients from the data"],
        best: 1,
        why: "Trial data must be real and traceable. Filling gaps or dropping patients can hide problems and break the rules.",
        skill: "Clinical data quality",
        tip: "Learn what a data query is and how clinical data is checked.",
      },
      {
        id: "regulatory",
        question: "Before a medicine is sold in India, which body approves it?",
        options: ["The company's own board", "The Central Drugs Standard Control Organisation (CDSCO), headed by the Drugs Controller General of India", "Any state hospital"],
        best: 1,
        why: "CDSCO approves new drugs and trials in India. Regulatory affairs teams prepare and manage these submissions.",
        skill: "Regulators",
        tip: "Know who approves medicines in India, the US and Europe.",
      },
      {
        id: "why-bio",
        question: "\u201cWhy biotech or pharma?\u201d Which answer works best?",
        options: ["I want to cure diseases", "A lab project or internship you did, what you found hard, and what made you want more", "There are many jobs"],
        best: 1,
        why: "A real project shows you understand the slow, careful work behind the big goal. Everyone says they want to cure diseases.",
        skill: "Answering \u201cWhy biotech?\u201d",
        tip: "Prepare one true story from a lab or project, with what went wrong.",
      },
    ],
  ],
  interview: {
    question: "You're a QA executive. A customer complains that some tablets from one batch break apart in the strip. How would you handle it?",
    checks: [
      "Record it and find out how widespread it is",
      "Look for the cause in the process and records",
      "Say what you'd do about the batch and how to stop it happening again",
    ],
    weak: "I'd send the customer a replacement and tell production to be more careful.",
    strong:
      "First I'd log the complaint and check retained samples and other complaints from the same batch, to see how widespread it is. Then I'd review that batch's records: the raw material lot, mixing and compression settings, hardness test results, and any deviations. If, say, hardness was at the low limit after a new material lot, I'd assess whether the batch needs to be held or recalled, and agree a corrective action such as tighter checks on that material, then track complaints from later batches.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: Jamia Hamdard regulatory diploma (admissions closed); Pharmacopoeia Commission pharmacovigilance
    // programme (no 2027 batch yet); LPU drug safety course (registration closes 31 Dec 2026); private clinical research institutes
    // whose placement claims we couldn't check; IGMPI (fee only on other sites).
    checked: "25 December 2026",
    list: [
      {
        provider: "Biocon Academy (with Ramaiah)",
        programme: "Syngene Ramaiah Certificate Program in Quality Control Analytical",
        fee: "\u20b940,000",
        detail: "Plus 18% GST. 8 weeks full-time in Bengaluru. For M.Sc. chemistry or biochemistry graduates. No batch date shown.",
        url: "https://www.bioconacademy.com/syngene-ramaiah-certificate-program-in-quality-control-analytical/",
      },
      {
        provider: "Biocon Academy (with JSS AHER)",
        programme: "Syngene JSS AHER Certificate Program in Global Regulatory Affairs",
        fee: "\u20b91,00,000",
        detail: "Plus 18% GST, after the scholarship. 16 weeks in Bengaluru with site training. For B.Pharm, M.Pharm or life science M.Sc. graduates with 65% or more. Interviews arranged, no job promised.",
        url: "https://www.bioconacademy.com/syngene-jss-aher-certificate-program-in-global-regulatory-affairs/",
      },
      {
        provider: "Biocon Academy (with KGI)",
        programme: "Biocon KGI Certificate Program in Biosciences",
        fee: "\u20b92,50,000",
        detail: "Plus 18% GST, with merit scholarships of 60% to 75% of the full fee. 18 weeks full-time in Bengaluru. For biotech or life science M.Sc., B.Tech or B.Pharm graduates with 71% or more.",
        url: "https://bioconacademy.com/biocon-kgi-certificate-program-in-biosciences/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Biotech and Pharma",
    summary:
      "We're building Prepare Me for biotech and pharma jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Research associate", "Clinical research coordinator", "Quality or regulatory executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why every experiment needs a control, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One technical or situation question. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your science, your reasoning and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Lab basics", covers: "Experiment design, controls, repeating results and keeping proper records." },
        { skill: "Clinical research", covers: "Trial phases, informed consent, and how trial data is checked." },
        { skill: "Quality and GMP", covers: "How medicines are made and checked, deviations and corrective actions." },
        { skill: "Regulation", covers: "Who approves medicines and trials, and what regulatory teams do." },
        { skill: "Your story", covers: "Your lab project or internship, \u201cwhy biotech?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Experiments and controls", "Lab records", "How a medicine is developed", "Your project and a full mock"],
          sample: "Explain your final-year lab project in two minutes, including one thing that went wrong.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Clinical trials", "Quality and GMP", "Deviations and complaints", "Technical rounds, start to finish"],
          sample: "A batch was mixed for 25 minutes instead of 30. What happens next?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Regulators and submissions", "AI and data in drug research", "Your applications", "The final interviews"],
          sample: "A trial participant seems unsure what they agreed to. What do you do?",
        },
      ],
    },
  },
};
