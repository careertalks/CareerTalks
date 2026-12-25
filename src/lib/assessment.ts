import { careerConfigs, clusterConfigs } from "@/lib/career-config";
import type { CareerSlug, Cluster } from "@/lib/career-config";

/*
 * The Career Assessment: 18 questions in three parts.
 * Interest and values answers point to career groups; personality answers place the
 * person on four work-style scales. Careers are matched on both, so two careers in the
 * same group get different, explainable scores.
 */

/** Work-style scales. Positive is the first pole, negative the second. */
export type Axis = "structure" | "solo" | "analysis" | "depth";

export const axes: { id: Axis; left: string; right: string }[] = [
  { id: "structure", left: "Clear structure", right: "Freedom to improvise" },
  { id: "solo", left: "Quiet focus on your own", right: "Working with people" },
  { id: "analysis", left: "Evidence and analysis", right: "Ideas and imagination" },
  { id: "depth", left: "Going deep in one skill", right: "Leading and coordinating" },
];

type Pull = Partial<Record<Axis, 1 | -1>>;

export interface AQuestion {
  part: 1 | 2 | 3;
  question: string;
  options: { label: string; clusters?: Cluster[]; pull?: Pull }[];
}

export const partNames: Record<1 | 2 | 3, string> = {
  1: "what you enjoy",
  2: "how you like to work",
  3: "what matters to you",
};

export const assessmentQuestions: AQuestion[] = [
  // Part 1: interests
  { part: 1, question: "Which weekend project sounds most fun?", options: [
    { label: "Building an app or a website", clusters: ["tech"] },
    { label: "Starting a small business or selling something", clusters: ["business"] },
    { label: "Doing a science experiment", clusters: ["science"] },
    { label: "Making art, writing, or designing something", clusters: ["creative"] },
  ] },
  { part: 1, question: "You open YouTube. What do you watch first?", options: [
    { label: "Tech reviews or coding tutorials", clusters: ["tech"] },
    { label: "Business stories or money tips", clusters: ["business"] },
    { label: "Science documentaries or medical breakthroughs", clusters: ["science"] },
    { label: "Design ideas or how creators make their work", clusters: ["creative"] },
  ] },
  { part: 1, question: "A friend asks for help. What is it most likely to be?", options: [
    { label: "Fixing their phone or laptop", clusters: ["tech"] },
    { label: "Planning a budget or a side-hustle idea", clusters: ["business"] },
    { label: "Explaining a science or health question", clusters: ["science"] },
    { label: "Designing a poster or editing a video", clusters: ["creative"] },
  ] },
  { part: 1, question: "Which subject makes you lose track of time?", options: [
    { label: "Computer Science or Maths", clusters: ["tech"] },
    { label: "Economics or Accountancy", clusters: ["business"] },
    { label: "Biology, Chemistry or Physics", clusters: ["science"] },
    { label: "Art, Literature or Social Studies", clusters: ["creative"] },
  ] },
  { part: 1, question: "Which headline would you click?", options: [
    { label: "“New software changes how hospitals work”", clusters: ["tech"] },
    { label: "“Two friends build a ₹10 crore company by 25”", clusters: ["business"] },
    { label: "“Scientists find a cheaper way to store solar power”", clusters: ["science"] },
    { label: "“Architect redesigns a crowded city street”", clusters: ["creative"] },
  ] },
  { part: 1, question: "If you had to teach one class, what would it be?", options: [
    { label: "How technology works behind the scenes", clusters: ["tech"] },
    { label: "How money and markets work", clusters: ["business"] },
    { label: "How the body or nature works", clusters: ["science"] },
    { label: "How to express ideas through art or words", clusters: ["creative"] },
  ] },

  // Part 2: work style
  { part: 2, question: "How do you usually solve a problem?", options: [
    { label: "Break it into logical steps", pull: { analysis: 1, structure: 1 } },
    { label: "Brainstorm lots of possible ideas", pull: { analysis: -1, structure: -1 } },
    { label: "Look up the facts and data first", pull: { analysis: 1, solo: 1 } },
    { label: "Talk it through with other people", pull: { solo: -1, analysis: -1 } },
  ] },
  { part: 2, question: "In a group project, you naturally…", options: [
    { label: "Take charge and share out the tasks", pull: { depth: -1, structure: 1 } },
    { label: "Come up with the ideas", pull: { analysis: -1, structure: -1 } },
    { label: "Do the detailed research", pull: { analysis: 1, depth: 1 } },
    { label: "Keep everyone working well together", pull: { solo: -1, depth: -1 } },
  ] },
  { part: 2, question: "Where do you work best?", options: [
    { label: "A quiet place where I can focus for hours", pull: { solo: 1, structure: 1 } },
    { label: "A lively studio where every day is different", pull: { analysis: -1, structure: -1 } },
    { label: "An office buzzing with team energy", pull: { solo: -1, structure: -1 } },
    { label: "A tidy, well-organised space", pull: { analysis: 1, structure: 1 } },
  ] },
  { part: 2, question: "When you make a decision, you…", options: [
    { label: "Weigh up all the facts first", pull: { analysis: 1, structure: 1 } },
    { label: "Go with your gut", pull: { analysis: -1, structure: -1 } },
    { label: "Think about how it affects other people", pull: { solo: -1, depth: -1 } },
    { label: "Check what experts recommend", pull: { analysis: 1, depth: 1 } },
  ] },
  { part: 2, question: "What stresses you out most?", options: [
    { label: "Having no clear plan", pull: { structure: 1 } },
    { label: "Doing the same thing every day", pull: { structure: -1 } },
    { label: "Working alone for too long", pull: { solo: -1 } },
    { label: "Never getting time to focus", pull: { solo: 1 } },
  ] },
  { part: 2, question: "What makes you proudest?", options: [
    { label: "Cracking a hard problem", pull: { analysis: 1, solo: 1 } },
    { label: "Making something new or beautiful", pull: { analysis: -1, structure: -1 } },
    { label: "Leading a team to a win", pull: { depth: -1, solo: -1 } },
    { label: "Getting really good at a skill", pull: { depth: 1, structure: 1 } },
  ] },

  // Part 3: values
  { part: 3, question: "What matters most in your future job?", options: [
    { label: "Good pay and security", clusters: ["business", "tech"] },
    { label: "Doing good for people or the planet", clusters: ["science", "creative"] },
    { label: "Always learning something new", clusters: ["tech", "science"] },
    { label: "Freedom to express myself", clusters: ["creative", "business"] },
  ] },
  { part: 3, question: "Where do you see yourself in 10 years?", options: [
    { label: "Running a team or a business", clusters: ["business"], pull: { depth: -1 } },
    { label: "Being a top expert in my field", clusters: ["tech", "science"], pull: { depth: 1 } },
    { label: "Working on new inventions", clusters: ["tech", "science"] },
    { label: "Making a difference in people’s lives", clusters: ["creative", "science"], pull: { solo: -1 } },
  ] },
  { part: 3, question: "Which kind of challenge do you enjoy?", options: [
    { label: "Technical problems with a right answer", clusters: ["tech", "science"] },
    { label: "People problems and negotiating", clusters: ["business", "creative"] },
    { label: "Questions that need investigating", clusters: ["science", "tech"] },
    { label: "Open design problems with many answers", clusters: ["creative"] },
  ] },
  { part: 3, question: "Pick a workplace.", options: [
    { label: "A fast-moving startup", clusters: ["tech", "business"] },
    { label: "An organisation with a mission", clusters: ["science", "creative"] },
    { label: "A large company with a clear career ladder", clusters: ["business"], pull: { structure: 1 } },
    { label: "A small creative team with lots of freedom", clusters: ["creative"], pull: { structure: -1 } },
  ] },
  { part: 3, question: "If money didn’t matter, how would you spend your days?", options: [
    { label: "Building and experimenting with technology", clusters: ["tech"] },
    { label: "Growing businesses and helping others grow theirs", clusters: ["business"] },
    { label: "Researching and discovering things", clusters: ["science"] },
    { label: "Creating, designing and sharing ideas", clusters: ["creative"] },
  ] },
  { part: 3, question: "What’s your superpower?", options: [
    { label: "I can work out how anything works", clusters: ["tech"] },
    { label: "I can persuade people", clusters: ["business"] },
    { label: "I can focus for hours on a hard problem", clusters: ["science"] },
    { label: "I see beauty and possibility everywhere", clusters: ["creative"] },
  ] },
];

/** Where each career sits on the four scales (+1 is the first pole). */
const careerStyle: Record<CareerSlug, Record<Axis, number>> = {
  "finance-accounting": { structure: 0.8, solo: 0.2, analysis: 0.8, depth: 0.4 },
  "sales-business-development": { structure: -0.4, solo: -0.9, analysis: -0.3, depth: -0.6 },
  consulting: { structure: 0.0, solo: -0.6, analysis: 0.7, depth: -0.5 },
  "core-engineering": { structure: 0.6, solo: 0.3, analysis: 0.6, depth: 0.8 },
  "ux-design": { structure: -0.3, solo: -0.1, analysis: 0.1, depth: 0.3 },
  "ai-data-science": { structure: 0.3, solo: 0.6, analysis: 0.9, depth: 0.7 },
  "software-development": { structure: 0.3, solo: 0.6, analysis: 0.6, depth: 0.6 },
  fintech: { structure: 0.6, solo: 0.1, analysis: 0.7, depth: 0.3 },
  telecommunications: { structure: 0.7, solo: 0.3, analysis: 0.5, depth: 0.6 },
  "product-management": { structure: -0.1, solo: -0.8, analysis: 0.2, depth: -0.7 },
  "business-entrepreneurship": { structure: -0.7, solo: -0.6, analysis: -0.1, depth: -0.8 },
  "retail-logistics": { structure: 0.7, solo: -0.5, analysis: 0.4, depth: -0.4 },
  "digital-marketing": { structure: -0.3, solo: -0.3, analysis: -0.1, depth: 0.1 },
  "real-estate": { structure: -0.2, solo: -0.7, analysis: 0.1, depth: -0.4 },
  "hospitality-management": { structure: 0.2, solo: -0.9, analysis: -0.3, depth: -0.6 },
  "clean-tech": { structure: 0.3, solo: -0.1, analysis: 0.5, depth: 0.4 },
  "biotech-pharma": { structure: 0.8, solo: 0.5, analysis: 0.8, depth: 0.9 },
  automotive: { structure: 0.6, solo: 0.1, analysis: 0.5, depth: 0.5 },
  "healthcare-management": { structure: 0.6, solo: -0.8, analysis: 0.2, depth: -0.5 },
  "law-legal": { structure: 0.7, solo: 0.2, analysis: 0.7, depth: 0.5 },
  "fashion-design": { structure: -0.6, solo: 0.0, analysis: -0.9, depth: 0.2 },
  "human-resources": { structure: 0.4, solo: -0.9, analysis: -0.1, depth: -0.4 },
  "architecture-planning": { structure: 0.2, solo: 0.2, analysis: -0.4, depth: 0.5 },
  "education-social-work": { structure: 0.2, solo: -0.9, analysis: -0.3, depth: -0.3 },
  "creative-arts": { structure: -0.7, solo: 0.3, analysis: -0.9, depth: 0.4 },
};

export type Style = Record<Axis, number>;

export interface Match {
  slug: CareerSlug;
  score: number; // 0 to 100
  interest: number; // 0 to 1
  agree: Axis[]; // scales where person and career lean the same way, strongest first
  clash: Axis | null; // the scale where they differ most, if it matters
}

export interface AssessmentResult {
  style: Style;
  interests: Record<Cluster, number>; // 0 to 1
  interestAnswers: Record<Cluster, number[]>; // question indexes pointing to each group
  matches: Match[];
  name: string;
}

export function scoreAssessment(answers: number[]): AssessmentResult {
  const raw: Record<Axis, { pos: number; neg: number }> = {
    structure: { pos: 0, neg: 0 },
    solo: { pos: 0, neg: 0 },
    analysis: { pos: 0, neg: 0 },
    depth: { pos: 0, neg: 0 },
  };
  const got: Record<Cluster, number> = { tech: 0, business: 0, science: 0, creative: 0 };
  const max: Record<Cluster, number> = { tech: 0, business: 0, science: 0, creative: 0 };
  const interestAnswers: Record<Cluster, number[]> = { tech: [], business: [], science: [], creative: [] };

  assessmentQuestions.forEach((q, qi) => {
    // Highest score possible for each group: one point per question that offers it.
    const offered = new Set(q.options.flatMap((o) => o.clusters ?? []));
    offered.forEach((c) => (max[c] += 1));
    const chosen = q.options[answers[qi]];
    if (!chosen) return;
    chosen.clusters?.forEach((c) => {
      got[c] += 1;
      interestAnswers[c].push(qi);
    });
    Object.entries(chosen.pull ?? {}).forEach(([axis, dir]) => {
      if (dir === 1) raw[axis as Axis].pos += 1;
      else raw[axis as Axis].neg += 1;
    });
  });

  // The +1 keeps one stray answer from looking like a strong preference.
  const style = Object.fromEntries(
    (Object.keys(raw) as Axis[]).map((a) => [a, (raw[a].pos - raw[a].neg) / (raw[a].pos + raw[a].neg + 1)])
  ) as Style;

  const interests = Object.fromEntries(
    (Object.keys(got) as Cluster[]).map((c) => [c, max[c] ? got[c] / max[c] : 0])
  ) as Record<Cluster, number>;

  const matches: Match[] = (Object.keys(careerStyle) as CareerSlug[])
    .map((slug) => {
      const cs = careerStyle[slug];
      const interest = interests[careerConfigs[slug].cluster];
      const diffs = axes.map((a) => ({ a: a.id, d: Math.abs(style[a.id] - cs[a.id]) }));
      const styleFit = 1 - diffs.reduce((s, x) => s + x.d, 0) / (2 * axes.length);
      const agree = axes
        .map((a) => a.id)
        .filter((a) => Math.abs(style[a]) >= 0.25 && Math.sign(style[a]) === Math.sign(cs[a]) && Math.abs(cs[a]) >= 0.3)
        .sort((x, y) => Math.abs(style[y] * cs[y]) - Math.abs(style[x] * cs[x]));
      const worst = diffs.sort((x, y) => y.d - x.d)[0];
      const clash = worst.d >= 0.8 ? worst.a : null;
      const exact = (0.6 * interest + 0.4 * styleFit) * 100;
      const score = Math.round(Math.min(97, Math.max(5, exact)));
      return { slug, score, exact, interest, agree, clash };
    })
    .sort((a, b) => b.exact - a.exact)
    .map(({ exact: _exact, ...m }) => m);

  // When interests are split, make sure the second interest gets a career in the top three.
  const byInterest = (Object.keys(interests) as Cluster[]).sort((a, b) => interests[b] - interests[a]);
  const top = matches.slice(0, 3);
  if (interests[byInterest[0]] - interests[byInterest[1]] < 0.2 && top.every((m) => careerConfigs[m.slug].cluster !== byInterest[1])) {
    const alt = matches.find((m) => careerConfigs[m.slug].cluster === byInterest[1]);
    if (alt) {
      const rest = matches.filter((m) => m !== alt);
      matches.splice(0, matches.length, ...rest.slice(0, 2), alt, ...rest.slice(2));
    }
  }

  return { style, interests, interestAnswers, matches, name: profileName(style) };
}

/* ---------- Words ---------- */

const adjective: Record<string, string> = {
  "structure+": "Steady",
  "structure-": "Free-spirited",
  "solo+": "Quiet",
  "solo-": "Social",
  "analysis+": "Clear-eyed",
  "analysis-": "Inventive",
  "depth+": "Deep-diving",
  "depth-": "Natural",
};
const noun: Record<string, string> = {
  "structure+": "Planner",
  "structure-": "Explorer",
  "solo+": "Thinker",
  "solo-": "Connector",
  "analysis+": "Analyst",
  "analysis-": "Maker",
  "depth+": "Specialist",
  "depth-": "Leader",
};

const pole = (s: Style, a: Axis) => `${a}${s[a] >= 0 ? "+" : "-"}`;

function profileName(s: Style): string {
  const ranked = axes.map((a) => a.id).sort((x, y) => Math.abs(s[y]) - Math.abs(s[x]));
  if (Math.abs(s[ranked[0]]) < 0.2) return "The All-Rounder";
  return `The ${adjective[pole(s, ranked[1])]} ${noun[pole(s, ranked[0])]}`;
}

const scaleSentence: Record<string, { strong: string; mild: string }> = {
  "structure+": {
    strong: "You do your best work with a clear plan, firm deadlines and a clear idea of what good looks like.",
    mild: "You like a plan, but you can cope when it changes.",
  },
  "structure-": {
    strong: "You need room to do things your own way. Tight rules and the same task every day wear you down.",
    mild: "You like some say in how you work, and a bit of variety in the week.",
  },
  "solo+": {
    strong: "You think best on your own, with long stretches of quiet focus.",
    mild: "You like time to think alone before you share.",
  },
  "solo-": {
    strong: "People give you energy. You think best by talking ideas through and working side by side.",
    mild: "You like having people around, even when the work is yours.",
  },
  "analysis+": {
    strong: "You trust evidence. You want to see the numbers or the reasons before you decide.",
    mild: "You like to check the facts, though you also trust your gut.",
  },
  "analysis-": {
    strong: "You think in possibilities. You would rather invent a new way than polish an old one.",
    mild: "You enjoy fresh ideas, and you will still check whether they work.",
  },
  "depth+": {
    strong: "You want to become really good at one thing, the person others come to for answers.",
    mild: "You enjoy getting better at a craft over time.",
  },
  "depth-": {
    strong: "You naturally take charge: setting direction, sharing out work and keeping people moving.",
    mild: "You are happy to step up and coordinate when it is needed.",
  },
};

export function scaleText(s: Style, a: Axis): string {
  const v = s[a];
  if (Math.abs(v) < 0.2) {
    const ax = axes.find((x) => x.id === a)!;
    return `You sit in the middle here: comfortable with ${ax.left.toLowerCase()} and with ${ax.right.toLowerCase()}. That flexibility is useful in mixed roles.`;
  }
  const t = scaleSentence[pole(s, a)];
  return Math.abs(v) >= 0.5 ? t.strong : t.mild;
}

/** One sentence naming a tension in the profile, when there is one. */
export function tension(s: Style): string | null {
  const on = (a: Axis, dir: 1 | -1) => s[a] * dir >= 0.25;
  if (on("structure", 1) && on("analysis", -1))
    return "You like a clear plan, but your ideas tend to run ahead of it. Work that gives you a firm brief and creative freedom inside it, such as design, architecture or product roles, suits that mix.";
  if (on("structure", -1) && on("analysis", 1))
    return "You want freedom, yet you still trust the numbers. Research, consulting and early-stage startups reward that pairing.";
  if (on("solo", 1) && on("depth", -1))
    return "You like to think alone and then lead with the answer. People tend to trust quiet leaders who have done the homework.";
  if (on("solo", -1) && on("depth", 1))
    return "You enjoy people, but you also want real expertise. Advisory work, where people come to you for specialist help, combines the two.";
  if (on("structure", -1) && on("solo", 1))
    return "You want independence in both how and where you work. Freelance and studio-style work may suit you better than a big office.";
  return null;
}

const agreeReason: Record<string, (c: string) => string> = {
  "structure+": (c) => `${c} runs on clear processes and standards, which suits how you like to work.`,
  "structure-": (c) => `In ${c}, no two weeks look the same, and you get room to work your own way.`,
  "solo+": (c) => `Much of ${c} is focused, independent work, the kind you do best.`,
  "solo-": (c) => `In ${c} you spend your days working with and for people, which gives you energy.`,
  "analysis+": (c) => `${c} decisions are made on evidence, and you trust evidence.`,
  "analysis-": (c) => `${c} rewards new ideas, which is how your mind works.`,
  "depth+": (c) => `People in ${c} build deep expertise over years, which is what you want.`,
  "depth-": (c) => `${c} rewards people who take charge and coordinate others, as you naturally do.`,
};

const clashWarning: Record<string, string> = {
  "structure+": "The work is fairly structured and rule-bound, and you like freedom. Check whether that would feel limiting.",
  "structure-": "The work is often unpredictable, and you like a clear plan. Ask people in the job how they cope with that.",
  "solo+": "A lot of it is quiet, independent work, and you like people around you.",
  "solo-": "You would spend most of the day with people, and you prefer quiet focus. That can be tiring.",
  "analysis+": "It is detail- and evidence-heavy, and you are more of an ideas person.",
  "analysis-": "It values creativity over analysis, and you like firm answers.",
  "depth+": "It expects years of deep specialist study.",
  "depth-": "Progress usually means managing people, and you would rather go deep in a craft.",
};

export function whyItFits(m: Match, r: AssessmentResult, showInterest = true): string[] {
  const career = careerConfigs[m.slug];
  const reasons: string[] = [];
  const cl = clusterConfigs[career.cluster].title;
  const n = r.interestAnswers[career.cluster].length;
  if (showInterest && n > 0)
    reasons.push(`${n === 12 ? "All 12" : `${n} of your 12`} answers about interests and values point to ${cl}, the group ${career.shortTitle} belongs to.`);
  m.agree.slice(0, 2).forEach((a) => {
    const p = `${a}${careerStyle[m.slug][a] >= 0 ? "+" : "-"}`;
    reasons.push(agreeReason[p](career.shortTitle));
  });
  if (reasons.length === 0) reasons.push(`Your interests point this way, and its day-to-day work has no big clash with your style.`);
  return reasons;
}

export function watchOut(m: Match): string | null {
  if (!m.clash) return null;
  const p = `${m.clash}${careerStyle[m.slug][m.clash] >= 0 ? "+" : "-"}`;
  return clashWarning[p];
}

export function fitLabel(score: number): string {
  if (score >= 75) return "Strong fit";
  if (score >= 60) return "Good fit";
  return "Worth a look";
}

const clusterPhrase: Record<Cluster, string> = {
  tech: "building things with technology",
  business: "money, markets and making things happen",
  science: "how the body and the natural world work",
  creative: "people, ideas and making things others see",
};

const meaning: Record<string, string> = {
  "structure+": "Look for work with clear standards and a plan, where doing things properly is valued.",
  "structure-": "Jobs that are the same every day will probably bore you; project work, where each piece is new, suits you better.",
  "solo+": "Roles with long stretches of focused work will feel like home; meeting-heavy jobs may drain you.",
  "solo-": "You will do your best work in teams or with clients, not alone at a desk all day.",
  "analysis+": "Careers where decisions rest on data, rules or evidence play to your strengths.",
  "analysis-": "Careers that reward original ideas will keep you interested far longer than ones that only reward accuracy.",
  "depth+": "Aim to become the specialist people come to; that path will satisfy you more than managing others early on.",
  "depth-": "You are likely to enjoy running things: projects, teams, eventually a business.",
};

const lower = (t: string) => t.charAt(0).toLowerCase() + t.slice(1).replace(/^\u201c|\u201d$/g, "");

/** The opening of the result, written to the person from their own answers. */
export function portrait(r: AssessmentResult, answers: number[]): string[] {
  const ranked = (Object.keys(r.interests) as Cluster[]).sort((a, b) => r.interests[b] - r.interests[a]);
  const [first, second] = ranked;
  const lines: string[] = [];
  const n1 = r.interestAnswers[first].length;
  if (r.interests[first] - r.interests[second] >= 0.2) {
    lines.push(`Your answers keep coming back to ${clusterPhrase[first]}: ${n1 === 12 ? "all 12" : `${n1} of the 12`} answers about interests and values point there.`);
  } else {
    lines.push(`Your interests are split between ${clusterPhrase[first]} and ${clusterPhrase[second]}. That is common, and useful: many good careers sit where two interests meet.`);
  }
  // Their own words: superpower (last question) and what stresses them (question 11).
  const power = assessmentQuestions[17].options[answers[17]]?.label;
  const stress = assessmentQuestions[10].options[answers[10]]?.label;
  if (power && stress) lines.push(`You picked \u201c${power}\u201d as your superpower, and \u201c${lower(stress)}\u201d as what stresses you most.`);
  const strongest = axes
    .map((a) => a.id)
    .filter((a) => Math.abs(r.style[a]) >= 0.25)
    .sort((x, y) => Math.abs(r.style[y]) - Math.abs(r.style[x]))
    .slice(0, 2);
  strongest.forEach((a) => lines.push(meaning[pole(r.style, a)]));
  const t = tension(r.style);
  if (t) lines.push(t);
  return lines;
}
