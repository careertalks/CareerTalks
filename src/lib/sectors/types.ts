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
  /** The day of the plan that works on this skill. */
  day: number;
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

/** One answer, marked. The scores and feedback must be real output from Prepare Me's scoring, never written by hand. */
export type MarkedAnswer = {
  question: string;
  /** Split around the words that cost the most marks. */
  answer: { before: string; weakSpot: string; after: string };
  score: number;
  good: string;
  fix: string;
  stronger: string;
  strongerScore: number;
};

export type Sector = {
  slug: string;
  title: string;
  /** For search engines and link previews. */
  metaDescription: string;
  /** Rounds of questions. Taking the quiz again moves to the next round. */
  quiz: QuizQuestion[][];
  interview: { question: string; checks: string[]; href: string };
  courses: { checked: string; list: Course[] };
  product: { name: string; summary: string; cta: string; href: string; price: string };
  weeks: { week: number; title: string; days: { day: number; title: string }[] }[];
  sample?: MarkedAnswer;
  /** One line at the foot of the page for complete beginners. */
  beginner: { ask: string; link: string; href: string };
};

export type SectorNews = { title: string; url: string; source: string; date: string; why: string; ask: string };
