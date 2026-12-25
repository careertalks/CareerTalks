// A sector page: news, quiz, interview, courses, and the Prepare Me box below them. Each sector supplies its own file;
// the page (components/sector/SectorPage.tsx) is the same for all.

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  /** Index of the best option. */
  best: number;
  /** Shown straight after answering, right or wrong. */
  why: string;
  /** The skill it touches, in plain words, for the result. */
  skill: string;
  /** The day of the plan that works on this skill (careers with a Prepare Me). */
  day?: number;
  /** What to work on, in one line (careers still on the waitlist, which have no plan yet). */
  tip?: string;
};

export type Course = {
  provider: string;
  programme: string;
  /** As the provider shows it, e.g. "₹39,999" or "Free". */
  fee: string;
  /** GST, length, or anything else that changes what the fee means. */
  detail?: string;
  url: string;
};

export type Sector = {
  slug: string;
  title: string;
  /** For search engines and link previews. */
  metaDescription: string;
  /** The News tab's heading, e.g. "Product news worth talking about". */
  newsTitle: string;
  /** Rounds of questions. Taking the quiz again moves to the next round. */
  quiz: QuizQuestion[][];
  interview: {
    question: string;
    checks: string[];
    /** Where the practice interview opens (careers with a Prepare Me). */
    href?: string;
    /** Careers on the waitlist show a weak and a strong answer instead. */
    weak?: string;
    strong?: string;
  };
  courses: { checked: string; list: Course[] };
  /** Careers whose Prepare Me is open. The rest have a waitlist instead. */
  product?: {
    name: string;
    summary: string;
    /** Only companies that Prepare Me really has questions on. */
    companies: { from: string; names: string[] }[];
    cost: string[];
    /** Tab 1: what a day looks like, as steps. */
    how: { title: string; text: string }[];
    /** Tab 2: the skills, each with what it covers. */
    learn: { skill: string; covers: string }[];
    /** Tab 3: the months. Month 1 also shows its days, from weeks. */
    months: { month: number; title: string; when: string; weeks: string[] }[];
    /** Tab 4: how the app works, before they tap. */
    start: string[];
    about: string;
    cta: string;
    href: string;
    /** The one-line version, for the end of articles. */
    price: string;
  };
  /** Careers whose Prepare Me isn't built yet: a box to save a place, tagged with the career. */
  waitlist?: {
    /** e.g. "Prepare Me for Fintech" */
    name: string;
    summary: string;
    /** The entry jobs it will cover first. */
    jobs: string[];
    /** Optional pointer to PM practice, for careers with product jobs (fintech, software, AI). Keep it modest. */
    pm?: string;
    /** What it will be, in the same tabs as PM's box. Planned, so no dates and no company names. */
    plan?: {
      how: { title: string; text: string }[];
      learn: { skill: string; covers: string }[];
      /** sample: one real question from that month, so readers can judge the level. */
      months: { month: number; title: string; weeks: string[]; sample: string }[];
    };
  };
  weeks?: { week: number; title: string; days: { day: number; title: string }[] }[];
  /** Must be the person's exact words, checked against a news report or recording. */
  quote?: { words: string; who: string; where: string };
};

export type SectorNews = { title: string; url: string; source: string; date: string; why: string; ask: string };
