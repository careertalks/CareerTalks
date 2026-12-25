import type { Sector } from "./types";

// Healthcare management has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "healthcare-management").
// Every question tests what an entry hospital administration, operations or billing executive is asked. No clinical questions.
export const HEALTHCARE_SECTOR: Sector = {
  slug: "healthcare-management",
  title: "Healthcare management",
  metaDescription:
    "See healthcare news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what hospital management courses in India charge.",
  newsTitle: "Healthcare news worth talking about",
  quiz: [
    [
      {
        id: "opd-wait",
        question: "Patients wait two hours in the outpatient department (OPD) on Mondays. What do you check first?",
        options: ["Hire more doctors", "Where the wait happens: registration, seeing the doctor, tests or billing", "Ask patients to come on other days"],
        best: 1,
        why: "A long visit is made of several waits. Timing each step shows where the queue really is. It's often registration or billing, not the doctor.",
        skill: "Finding where delays happen",
        tip: "Follow a patient's visit step by step, and time each step.",
      },
      {
        id: "beds",
        question: "Your hospital's beds are 98% full every day. Is that good news?",
        options: ["Yes, full beds earn the most money", "Not entirely: emergency patients may find no bed, and discharges may be slow", "No, beds should be half empty"],
        best: 1,
        why: "Busy is good, but almost no free beds means an emergency can be turned away, and patients may be staying longer than they need to.",
        skill: "Reading bed numbers",
        tip: "Know what bed occupancy and average length of stay mean, and why very high isn't always good.",
      },
      {
        id: "claim",
        question: "At discharge, a patient's cashless insurance claim is turned down. What do you do first?",
        options: [
          "Ask the family to pay and leave",
          "Find out the reason from the insurer, check what papers are missing, and explain the options to the family",
          "Let them leave without paying",
        ],
        best: 1,
        why: "Claims are often turned down for a missing paper or a policy rule. Finding the reason first can save the claim, and the family needs to know clearly what happens next.",
        skill: "Handling insurance claims",
        tip: "Learn how cashless and reimbursement claims work, and the common reasons they're turned down.",
      },
      {
        id: "bill",
        question: "A family complains loudly at the front desk that the bill is much higher than the estimate. What do you do?",
        options: ["Tell them the bill is final", "Take them somewhere quiet, go through the bill line by line, and explain what changed", "Call security"],
        best: 1,
        why: "Families are often worried and tired. A calm, clear explanation of each charge settles most complaints, and shows if the hospital made a mistake.",
        skill: "Handling an upset family",
        tip: "Practise explaining a hospital bill line by line, in plain words.",
      },
      {
        id: "roster",
        question: "Two nurses call in sick for tonight's ward shift. What do you do?",
        options: [
          "Run the ward with fewer staff",
          "Use the backup plan: call on-call staff or move staff from a quieter ward, and tell the ward in-charge",
          "Close the ward for the night",
        ],
        best: 1,
        why: "Too few staff on a ward puts patients at risk. Hospitals plan for absences with on-call staff, and the job is to use that plan quickly.",
        skill: "Staffing a shift",
        tip: "Learn how hospitals plan shift rosters and backups for absences.",
      },
    ],
    [
      {
        id: "records",
        question: "A relative asks the front desk for a patient's test reports. What do you do?",
        options: ["Hand them over, they're family", "Check that the patient has allowed it, as the hospital's rules require", "Refuse every time"],
        best: 1,
        why: "Medical records are private. Hospitals share them only with the patient's consent or as the law allows, so check before handing anything over.",
        skill: "Keeping patient information private",
        tip: "Know who may see a patient's records, and how consent works.",
      },
      {
        id: "nabh",
        question: "What is NABH accreditation?",
        options: ["A licence needed to open a hospital", "A quality standard hospitals in India can earn, covering patient safety and how things are done", "A ranking based on patient reviews"],
        best: 1,
        why: "NABH checks things like infection control, patient safety and record-keeping. Many hospitals work towards it, and admin teams do much of the paperwork.",
        skill: "Quality standards",
        tip: "Know a few things NABH checks, such as infection control and patient safety.",
      },
      {
        id: "readmissions",
        question: "More patients come back within 30 days of going home than last year. What does it suggest?",
        options: ["Patients like the hospital more", "Something in their care or discharge advice may be going wrong. Split it by department to find out", "Nothing, it happens"],
        best: 1,
        why: "Coming back soon after discharge can mean patients went home too early or didn't understand their advice. Splitting by department shows where to look.",
        skill: "Reading quality numbers",
        tip: "Split any quality number by department and month before guessing a cause.",
      },
      {
        id: "pharmacy",
        question: "The hospital pharmacy keeps running out of one common medicine. What do you look at?",
        options: ["Order double every time", "How much is used each week, how long orders take to arrive, and when you reorder", "Ask doctors to prescribe it less"],
        best: 1,
        why: "Running out usually means reordering too late for how long delivery takes. Ordering double instead ties up money and risks medicines expiring.",
        skill: "Managing stock",
        tip: "Know what reorder level and lead time mean.",
      },
      {
        id: "why-healthcare",
        question: "“Why healthcare management?” Which answer works best?",
        options: ["Hospitals pay well", "A hospital visit you saw up close, what went well or badly for the family, and what you'd improve", "I couldn't get into medicine"],
        best: 1,
        why: "A real visit you remember shows you understand what patients and families go through, which is what this job is about.",
        skill: "Answering “Why healthcare?”",
        tip: "Prepare one short, true story about a hospital visit you saw up close.",
      },
    ],
  ],
  interview: {
    question: "Patients in your hospital's outpatient department (OPD) wait two hours on average, and complaints are rising. How would you find out why?",
    checks: [
      "Time each step of a patient's visit",
      "Split the waits by day, time and department",
      "Say what you'd change, and how you'd know it worked",
    ],
    weak: "I'd hire more doctors and put more chairs in the waiting area.",
    strong:
      "First I'd follow a few patients and time each step: registration, waiting for the doctor, tests, billing and the pharmacy. Then I'd split the waits by day, time and department, since Monday mornings or one busy department are often the cause. If most of the wait is at registration, I'd try booking ahead online, or open another counter at peak hours, then check whether the average wait falls over the next month.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about running
    // hospitals, health insurance or medical billing (not clinical), with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: IGNOU PGDHHM and IIHMR's online certificate (work experience needed); TISS MHA
    // (2 years' work needed, applications closed); medical coding certificates whose rupee fee was only on other sites.
    list: [
      {
        provider: "Insurance Institute of India",
        programme: "Advanced Certificate Course in Health Insurance",
        fee: "\u20b910,000",
        detail: "Plus GST. 4 months of live online classes at weekends, then an exam and a project. Open to freshers. Fits health insurance and billing jobs.",
        url: "https://www.insuranceinstituteofindia.com/certificate",
      },
      {
        provider: "ASAP Kerala (Kerala government skills agency)",
        programme: "Certificate Programme in Medical Coding & Medical Billing",
        fee: "\u20b927,000",
        detail: "10% off if you pay in full. 256 hours of live online evening classes. For graduates with 50% or more. Placement preparation, no job promised.",
        url: "https://asapkerala.gov.in/course/certificate-program-in-medical-coding-medical-billing/",
      },
      {
        provider: "Symbiosis School for Online and Digital Learning",
        programme: "Diploma in Hospital and Healthcare Management",
        fee: "\u20b944,500",
        detail: "Plus a \u20b9750 registration fee. 1 year, distance learning. Open to any graduate. No placement service mentioned.",
        url: "https://ssodl.edu.in/healthcare-course-india",
      },
      {
        provider: "IIHMR Delhi",
        programme: "PGDM (Hospital & Health Management)",
        fee: "\u20b99,50,000",
        detail: "For both years, hostel not included. 2 years full time in Delhi. Final-year students and fresh graduates can apply.",
        url: "https://www.iihmrdelhi.edu.in/admission/admission-process-pgdm-hospital-health-management/fee-structure",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Healthcare",
    summary:
      "We're building Prepare Me for hospital and healthcare management jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Hospital administration executive", "Healthcare operations executive", "Medical billing and insurance executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why a full hospital isn't always a good sign, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or hospital case. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your judgement and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Hospital operations", covers: "How patients move through a hospital, waiting times, beds and shift rosters." },
        { skill: "Billing and insurance", covers: "Cashless and reimbursement claims, insurers and TPAs, and why claims get turned down." },
        { skill: "Quality and safety", covers: "NABH standards, patient privacy, and reading numbers like readmissions." },
        { skill: "Patients and families", covers: "Explain bills and delays calmly, and handle complaints well." },
        { skill: "Numbers and your story", covers: "Bed occupancy, length of stay and stock levels, and your answer to “why healthcare?”" },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How a hospital runs", "Patient flow and waiting times", "Billing and insurance claims", "Your stories and a full mock"],
          sample: "A family says the final bill is far higher than the estimate they were given. What do you say to them?",
        },
        {
          month: 2,
          title: "Real cases",
          weeks: ["Quality and NABH", "Staff and shift planning", "Pharmacy and stock", "Hospital cases, start to finish"],
          sample: "Two nurses call in sick for tonight's ward shift. What do you do in the next hour?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Hospital numbers and reports", "Digital health records and AI tools", "Your applications", "The final interviews"],
          sample: "More patients come back within 30 days of going home than last year. How would you find out why?",
        },
      ],
    },
  },
};
