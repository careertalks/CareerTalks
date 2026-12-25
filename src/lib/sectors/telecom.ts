import type { Sector } from "./types";

// Telecom has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "telecommunications").
// Every question tests what a network or NOC engineer, RF or site engineer, or telecom field engineer is asked.
export const TELECOM_SECTOR: Sector = {
  slug: "telecommunications",
  title: "Telecom",
  metaDescription:
    "See telecom news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what telecom courses in India charge.",
  newsTitle: "Telecom news worth talking about",
  quiz: [
    [
      {
        id: "slow-area",
        question: "Customers in one neighbourhood complain that mobile data is slow every evening, but fine in the morning. What's the likely cause?",
        options: ["Their phones are old", "Too many people using the same tower at once in the evening", "The tower switches off at night"],
        best: 1,
        why: "Evening congestion is common: the tower's capacity is shared, so speeds drop when everyone is online. The fix is more capacity, not new phones.",
        skill: "Network congestion",
        tip: "Know the difference between coverage (can you connect?) and capacity (how fast when busy?).",
      },
      {
        id: "outage-first",
        question: "In the network operations centre, an alarm shows 30 towers in one city went down at once. What do you check first?",
        options: ["Send engineers to all 30 towers", "What they share: the same fibre link, power source or core equipment", "Wait to see if they come back"],
        best: 1,
        why: "Many sites failing together usually means one shared cause upstream. Finding it is faster than visiting each site.",
        skill: "Finding the cause of an outage",
        tip: "Practise working out what many failures have in common.",
      },
      {
        id: "frequency",
        question: "Why do lower-frequency bands, like 700 MHz, give better indoor coverage?",
        options: ["They're newer", "Lower-frequency signals travel further and pass through walls better", "They carry more data"],
        best: 1,
        why: "Lower frequencies reach further and penetrate buildings. Higher frequencies carry more data but cover less, which is why 5G uses both.",
        skill: "Radio basics",
        tip: "Be able to explain the trade-off between coverage and speed across frequency bands.",
      },
      {
        id: "osi",
        question: "A user can reach websites by their IP address, but not by name. Where's the problem most likely?",
        options: ["The cable", "DNS, the service that turns names into addresses", "The screen"],
        best: 1,
        why: "If addresses work but names don't, the network is up and name lookup is failing. Narrowing it to one layer is the core of troubleshooting.",
        skill: "Network troubleshooting",
        tip: "Learn to troubleshoot from the bottom up: cable, connection, address, name, application.",
      },
      {
        id: "tower-safety",
        question: "A technician wants to climb a tower without a harness because the job takes five minutes. What do you do?",
        options: ["Allow it, it's quick", "Stop them until they use the proper harness and safety checks", "Tell them to be careful"],
        best: 1,
        why: "Falls from towers are a serious risk, however short the job. Field engineers are expected to enforce safety every time.",
        skill: "Field safety",
        tip: "Prepare one example of putting safety before speed.",
      },
    ],
    [
      {
        id: "latency",
        question: "A gaming customer complains about lag even though their speed test shows 100 Mbps. What should you look at?",
        options: ["Nothing, 100 Mbps is fast", "Latency and how stable it is, not just download speed", "Their game settings only"],
        best: 1,
        why: "Speed is how much data moves; latency is how long it takes. Games and video calls suffer from high or jumpy latency even on fast connections.",
        skill: "Speed versus latency",
        tip: "Know what bandwidth, latency, jitter and packet loss each mean.",
      },
      {
        id: "fibre",
        question: "Why are telecom companies laying fibre to their towers?",
        options: ["Fibre is cheaper than air", "Towers need fast, reliable links back to the core network to carry 4G and 5G traffic", "The government gives fibre free"],
        best: 1,
        why: "A tower is only as fast as its link back to the network, called backhaul. Fibre carries far more data than microwave links.",
        skill: "Backhaul",
        tip: "Learn how a call or data session travels from a phone to the internet and back.",
      },
      {
        id: "priority",
        question: "Two alarms at once: one tower serving a hospital is down, and ten towers have minor warnings. Which do you handle first?",
        options: ["The ten towers, they're more", "The hospital tower, since the impact is bigger", "Whichever came first"],
        best: 1,
        why: "Operations teams sort problems by impact, not count. A full outage at a critical site comes before minor warnings.",
        skill: "Prioritising incidents",
        tip: "Practise ranking problems by how many people they affect and how badly.",
      },
      {
        id: "drop-calls",
        question: "Calls keep dropping when people drive along one highway. What might be wrong?",
        options: ["Their phones are faulty", "Gaps in coverage between towers, or calls not handing over smoothly from one tower to the next", "Drivers talk too much"],
        best: 1,
        why: "Moving phones hand over from tower to tower. Gaps or bad handover settings drop calls. Drive tests find exactly where.",
        skill: "Coverage and handover",
        tip: "Learn what a drive test is and what it measures.",
      },
      {
        id: "why-telecom",
        question: "\u201cWhy telecom?\u201d Which answer works best?",
        options: ["It's a stable industry", "Something you built or fixed, like a home network or a college networking project, and what you learned", "I like phones"],
        best: 1,
        why: "A hands-on example shows real interest and basic skill. \u201cStable\u201d says why you want a job, not why this one.",
        skill: "Answering \u201cWhy telecom?\u201d",
        tip: "Prepare one true story of setting up or fixing a network.",
      },
    ],
  ],
  interview: {
    question: "Customers in a busy market area say their mobile data is very slow every evening. How would you find out why, and what would you suggest?",
    checks: [
      "Check whether it's coverage, capacity or a fault",
      "Use data from the network, not guesses",
      "Suggest a fix, and say how you'd know it worked",
    ],
    weak: "I'd tell customers to restart their phones and try again later.",
    strong:
      "First I'd check the network data for the towers serving that area: how many users are connected in the evening, how busy each tower is, and whether there are alarms or faults. If it's fine in the morning and slow only when busy, it's capacity, not coverage. I'd suggest adding capacity there, such as another frequency band, more sectors or a small cell, then compare evening speeds and complaints before and after.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about this career.
    // Read 25 Dec 2026. Left out: Telecom Sector Skill Council (fees set by training partners); NIELIT (only old batch fees);
    // ALTTC Ghaziabad (only past dates); BSNL optical fibre technician course (only a past batch).
    checked: "25 December 2026",
    list: [
      {
        provider: "BSNL RTTC Thiruvananthapuram",
        programme: "Online Industrial Training: Mobile Technology and RF Engineering",
        fee: "\u20b91,180",
        detail: "Including tax. 1 week online, 15 hours. Open to students of all branches. Fibre and networking modules cost the same. Start date says only \u201cstarting soon\u201d.",
        url: "https://rttctvm.bsnl.co.in/index_it_online.html",
      },
      {
        provider: "BSNL BRBRAITT Jabalpur",
        programme: "BSNL Certified Vocational Training",
        fee: "\u20b97,080",
        detail: "Including 18% GST, for 4 weeks in person (\u20b92,360 for 2 weeks online). Covers mobile, transmission, broadband and networking. For B.E., B.Tech, polytechnic and management students.",
        url: "https://brbraitt.bsnl.co.in/pages/trainings/national/vt.html",
      },
      {
        provider: "Cisco",
        programme: "CCNA certification exam",
        fee: "US$300",
        detail: "The exam only, no course included. 120 minutes at a test centre or online through Pearson VUE. No entry requirements. Widely asked for in network jobs.",
        url: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Telecom",
    summary:
      "We're building Prepare Me for telecom jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Network or NOC engineer", "RF or site engineer", "Telecom field engineer"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like the difference between coverage and capacity, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One technical or situation question. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your basics, your troubleshooting and how clearly you explained, with a score out of 10." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Networking basics", covers: "IP addresses, DNS, routing and the layers of a network, explained simply." },
        { skill: "Mobile networks", covers: "Towers, frequency bands, 4G and 5G, coverage, capacity and handover." },
        { skill: "Troubleshooting", covers: "Find the cause of slow speeds, dropped calls and outages, step by step." },
        { skill: "Operations and safety", covers: "Ranking incidents, working in a NOC, and safety on towers and sites." },
        { skill: "Your story", covers: "Your projects and internships, \u201cwhy telecom?\u201d, and good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["How networks work", "How mobile networks work", "Safety on site", "Your stories and a full mock"],
          sample: "Explain what happens, step by step, when you open a website on your phone.",
        },
        {
          month: 2,
          title: "Real problems",
          weeks: ["Slow speeds and congestion", "Dropped calls and coverage", "Outages in the NOC", "Technical rounds, start to finish"],
          sample: "Thirty towers in one city went down at once. What do you check first?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["5G and fibre", "Automation and AI in networks", "Your applications", "The final interviews"],
          sample: "Why are companies laying fibre to their towers? Explain it to someone non-technical.",
        },
      ],
    },
  },
};
