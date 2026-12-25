import type { Sector } from "./types";

// Hospitality has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "hospitality-management").
// Every question tests what a hotel management trainee, front office or guest relations executive, or event coordinator is asked.
export const HOSPITALITY_SECTOR: Sector = {
  slug: "hospitality-management",
  title: "Hospitality",
  metaDescription:
    "See hotel and travel news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what hospitality courses in India charge.",
  newsTitle: "Hospitality news worth talking about",
  quiz: [
    [
      {
        id: "overbooked",
        question: "A guest with a confirmed booking arrives, but the hotel is full because of overbooking. What do you do?",
        options: ["Tell them to try another hotel", "Apologise, arrange a similar room at a nearby hotel at your cost, with transport, and follow up", "Ask them to wait in the lobby until something frees up"],
        best: 1,
        why: "This is called walking a guest. Handled well, with the cost covered and real care, the guest often comes back.",
        skill: "Handling overbooking",
        tip: "Learn why hotels overbook, and how good ones handle it when it goes wrong.",
      },
      {
        id: "occupancy",
        question: "A 100-room hotel sold 75 rooms last night. What was its occupancy?",
        options: ["25%", "75%", "100%"],
        best: 1,
        why: "75 \u00f7 100 = 75%. Occupancy, average room rate and revenue per available room are the numbers every hotel manager watches.",
        skill: "Hotel numbers",
        tip: "Learn occupancy, ADR (average daily rate) and RevPAR, and how they connect.",
      },
      {
        id: "complaint",
        question: "A guest complains loudly at the front desk that their room is dirty. What do you do first?",
        options: ["Explain that housekeeping is short-staffed", "Listen, apologise, and move them or get the room cleaned straight away", "Ask them to fill a complaint form"],
        best: 1,
        why: "Guests want to feel heard and see the problem fixed fast. Excuses make it worse. Find the cause later, privately.",
        skill: "Handling complaints",
        tip: "Practise a simple method: listen, apologise, act, follow up.",
      },
      {
        id: "revpar",
        question: "Hotel A: 90% full at \u20b93,000 a room. Hotel B: 60% full at \u20b95,000. Which earns more per available room?",
        options: ["Hotel A, it's fuller", "Hotel B: \u20b93,000 against Hotel A's \u20b92,700", "They're the same"],
        best: 1,
        why: "RevPAR is occupancy times rate: A is 0.9 \u00d7 3,000 = \u20b92,700, and B is 0.6 \u00d7 5,000 = \u20b93,000. Full isn't always best.",
        skill: "RevPAR",
        tip: "Practise RevPAR sums with different prices and occupancy.",
      },
      {
        id: "allergy",
        question: "A guest tells the waiter they have a nut allergy. What must happen?",
        options: ["Tell them to avoid nut dishes", "Tell the kitchen clearly, check every ingredient, and keep their food separate from nuts", "Nothing, most dishes are fine"],
        best: 1,
        why: "Allergies can be life-threatening. Clear communication with the kitchen and careful preparation are non-negotiable.",
        skill: "Guest safety",
        tip: "Know how food safety and allergy information is handled in a hotel kitchen.",
      },
    ],
    [
      {
        id: "event",
        question: "Two hours before a wedding reception, the caterer says one main dish can't be made. What do you do?",
        options: ["Tell the family at the end", "Agree a good replacement with the caterer, then tell the family calmly with the option", "Hope nobody notices"],
        best: 1,
        why: "Problems happen at every event. Coming to the client with a solution, not just bad news, keeps their trust.",
        skill: "Solving event problems",
        tip: "Prepare a story of fixing something that went wrong at the last minute.",
      },
      {
        id: "reviews",
        question: "A hotel's online rating dropped from 4.3 to 3.8 in three months. What do you check?",
        options: ["Ignore online reviews", "What guests are complaining about most, and whether something changed, like staff, prices or a renovation", "Ask staff to post good reviews"],
        best: 1,
        why: "Reviews point to real problems. Finding the common complaint and what changed is how managers fix the rating honestly. Fake reviews break platform rules.",
        skill: "Using guest feedback",
        tip: "Practise sorting reviews into themes to find the main problem.",
      },
      {
        id: "upsell",
        question: "At check-in, a guest mentions it's their anniversary. What's a good move?",
        options: ["Nothing, just give the key", "Congratulate them, and offer an upgrade or a small touch like a cake if possible", "Push the most expensive suite"],
        best: 1,
        why: "Noticing moments like this builds loyalty. A small gesture or a fair upgrade offer can delight guests and earn the hotel more.",
        skill: "Thoughtful service",
        tip: "Prepare an example of going a little beyond for a customer.",
      },
      {
        id: "staff",
        question: "Your front desk team is short two people on a busy weekend. What do you do?",
        options: ["Let guests wait", "Rearrange shifts, pull in help from other teams, speed up check-in, and pitch in yourself", "Close the front desk early"],
        best: 1,
        why: "Hotels run around the clock, and managers are expected to solve staffing gaps and work alongside the team.",
        skill: "Managing a shift",
        tip: "Prepare how you'd handle a rush with too few people.",
      },
      {
        id: "why-hosp",
        question: "\u201cWhy hospitality?\u201d Which answer works best?",
        options: ["I like travelling", "A time you looked after people, like an internship at a hotel or organising an event, and what you enjoyed", "Hotels are glamorous"],
        best: 1,
        why: "Hospitality is hard, long-hours work centred on people. A real example of serving others shows you understand that.",
        skill: "Answering \u201cWhy hospitality?\u201d",
        tip: "Prepare one true story from an industrial training or event.",
      },
    ],
  ],
  interview: {
    question: "A city hotel's rooms are 85% full on weekdays but only 40% on weekends. What would you do?",
    checks: [
      "Find out who stays on weekdays and why weekends are empty",
      "Suggest ideas aimed at weekend guests",
      "Say how you'd measure whether it worked",
    ],
    weak: "I'd cut weekend room prices by half and post more ads.",
    strong:
      "First I'd check who stays on weekdays. It's probably business travellers, who leave on Friday. Then I'd ask who could come at weekends: families from nearby cities, wedding guests, or people attending events in the city. I'd try weekend packages for them, like a room with breakfast and late checkout, and sell them where those guests book. Then I'd track weekend occupancy and RevPAR against the same weekends last year, so cheaper rooms don't hide lost revenue.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: IITTM short courses (no fee shown); ASAP Kerala front office course (closes 1 Jan 2027, age limit);
    // SIHM Dharamshala (session started); event management courses (fees only on other sites or countdown offers); IHM Pusa and NCHMCT (no current fee page).
    checked: "25 December 2026",
    list: [
      {
        provider: "IGNOU",
        programme: "Certificate in Front Office Operations",
        fee: "\u20b93,200",
        detail: "For the full programme, plus registration and development fees. 6 months distance learning, open after Class 12.",
        url: "https://ignouadmission.samarth.edu.in/index.php/site/programme-detail?id=b9d6e1021280bc09587536f69e5dc62f0f2e867c9b0bf88b56d8b42613bd7a0c1362",
      },
      {
        provider: "IHM Ranchi (under NCHMCT)",
        programme: "Diploma in Front Office",
        fee: "\u20b963,800",
        detail: "For the year, in two terms; GST not stated. 1 year on campus plus 24 weeks of industrial training. Open after Class 12. Fees may change.",
        url: "https://www.ihmranchi.in/page-diploma-in-front-office",
      },
      {
        provider: "eCornell (Cornell University)",
        programme: "Hospitality Management Certificate",
        fee: "US$3,750",
        detail: "3 months online at 3 to 5 hours a week, with rolling start dates. No entry requirements. No placement service.",
        url: "https://ecornell.cornell.edu/certificates/hospitality-and-foodservice-management/hospitality-management/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Hospitality",
    summary:
      "We're building Prepare Me for hospitality jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Hotel management trainee", "Front office or guest relations executive", "Event coordinator"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like how to handle a guest when the hotel is overbooked, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or role-play. Say your answer out loud, as you would to a real guest or manager." },
        { title: "See what to fix", text: "Honest feedback on what you did, how you spoke and how you'd fix it, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Guest service", covers: "Handle complaints, special requests and difficult moments with care." },
        { skill: "Hotel numbers", covers: "Occupancy, ADR and RevPAR, and how hotels decide prices." },
        { skill: "Running the shift", covers: "Front office, rooms and food service, staffing and safety." },
        { skill: "Events", covers: "Plan an event, work with suppliers, and fix problems on the day." },
        { skill: "Your story", covers: "Your industrial training stories, \u201cwhy hospitality?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Guest service", "Handling complaints", "Hotel numbers", "Your stories and a full mock"],
          sample: "A guest says their room is dirty. Show me what you'd say and do.",
        },
        {
          month: 2,
          title: "Real work",
          weeks: ["Front office and rooms", "Food service and safety", "Events", "Role-plays, start to finish"],
          sample: "Two hours before a reception, a main dish can't be made. What do you do?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["Pricing and online reviews", "AI and booking tools in hotels", "Your applications", "The final interviews"],
          sample: "A hotel is 85% full on weekdays but 40% on weekends. What would you do?",
        },
      ],
    },
  },
};
