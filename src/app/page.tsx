import Link from "next/link";
import Image from "next/image";
import { careerArt } from "@/lib/career-art";
import { HandArrow, HandCircle, HandNote, HandUnderline } from "@/components/HandDrawn";
import {
  clusterConfigs,
  careerConfigs,
  getCareersByCluster,
  type Cluster,
  type CareerSlug,
} from "@/lib/career-config";
import { getLatestArticles, type ArticleMeta } from "@/lib/articles";
import { PM_OPEN, PM_OPENS, PM_SAVE } from "@/lib/prepare-me";

const clusterOrder: Cluster[] = ["tech", "business", "science", "creative"];

const PM_CHECK_URL = "https://prepare-me-pink.vercel.app/pm";

const tools = [
  {
    name: "Career Assessment",
    href: "/assessment",
    time: "5 minutes",
    text: "Answer questions about how you like to work and see which careers suit you.",
  },
  {
    name: "Day in the Life",
    href: "/day-in-life",
    time: "5 minutes",
    text: "Walk through a typical working day in a career before you commit to it.",
  },
  {
    name: "Skill Match",
    href: "/skill-match",
    time: "3 minutes",
    text: "Rate the skills you have today and find the careers that use them.",
  },
  {
    name: "Career Explorer",
    href: "/career-explorer",
    time: "5 minutes",
    text: "Filter careers by pay, growth and skills, and compare them side by side.",
  },
  {
    name: "Salary Calculator",
    href: "/salary-calculator",
    time: "3 minutes",
    text: "See how earnings in a career can grow over ten years.",
  },
  {
    name: "Career Quiz",
    href: "/quiz",
    time: "3 minutes",
    text: "Seven quick questions that point you to one career to start with.",
  },
];

const faqs = [
  "What if I’m completely confused about my future career?",
  "Is everything really free? What’s the catch?",
  "How do I choose between so many career paths?",
];

function articleHref(a: ArticleMeta) {
  return a.category === "blog" ? `/blog/${a.slug}` : `/careers/${a.category}/${a.slug}`;
}

function articleSection(a: ArticleMeta) {
  if (a.category === "blog") return "Blog";
  return careerConfigs[a.category as CareerSlug]?.shortTitle ?? "Article";
}

export default function Home() {
  const latestArticles = getLatestArticles(5);
  const [lead, ...rest] = latestArticles;

  return (
    <div className="bg-paper text-ink">
      {/* ===== HERO: headline + the index of 25 careers ===== */}
      <section className="border-b border-sage">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-20">
          <div className="max-w-xl">
            <h1 className="font-display text-[2.75rem] sm:text-[3.6rem] leading-[1.05] tracking-[-0.015em] text-forest-deep">
              Find the work that{" "}
              <span className="relative inline-block">
                fits you
                <HandUnderline draw className="absolute left-0 bottom-[0.02em] h-[0.18em] w-full text-marigold" />
              </span>
              , then get ready for it.
            </h1>
            <p className="mt-7 text-lg leading-[1.7] text-ink-soft">
              Plain-spoken guides to 25 careers: what the work is really like, what it
              pays, and how people get in. Written for students, and for anyone
              thinking about a change.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
              <Link
                href="#careers"
                className="inline-flex justify-center whitespace-nowrap px-6 py-3.5 rounded-md bg-forest text-paper font-semibold hover:bg-forest-deep transition-colors"
              >
                Browse the 25 careers
              </Link>
              <Link href="/quiz" className="ink-link font-semibold text-forest sm:whitespace-nowrap">
                Not sure yet? Take the 3-minute quiz
              </Link>
            </div>
            <div className="mt-3 hidden sm:flex items-start gap-1 pl-[13.5rem] text-forest" aria-hidden>
              <HandArrow className="h-10 w-10 -scale-x-100 rotate-180 text-marigold" />
              <HandNote className="pt-5 whitespace-nowrap">you&rsquo;ll get one career and a 7-day plan</HandNote>
            </div>
            <p className="mt-6 sm:mt-2 text-sm text-ink-soft">
              Everything here is free to read, with no sign-up.
            </p>
          </div>

          {/* The index: the one memorable element on the page */}
          <div id="careers" className="scroll-mt-24">
            <div className="flex items-end justify-between gap-4 pb-4 border-b-2 border-forest-deep">
              <h2 className="font-display text-2xl text-forest-deep">The 25 careers</h2>
              <HandNote className="text-ink-soft whitespace-nowrap text-[1.25rem] -mb-0.5">pick one, read for 10 min</HandNote>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-10">
              {clusterOrder.map((id) => (
                <div key={id} className="pt-6">
                  <h3 className="text-sm font-semibold text-forest mb-2 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-marigold" aria-hidden />
                    {clusterConfigs[id].title}
                  </h3>
                  <ul>
                    {getCareersByCluster(id).map((career) => (
                      <li key={career.slug} className="border-b border-sage last:border-b-0">
                        <Link
                          href={`/careers/${career.slug}`}
                          className="group flex items-center gap-2.5 py-1.5 text-[0.98rem] text-ink hover:text-forest-deep"
                        >
                          {careerArt[career.slug] && (
                            <Image
                              src={careerArt[career.slug]!.src}
                              alt=""
                              width={1200}
                              height={900}
                              sizes="44px"
                              className="h-[33px] w-11 shrink-0 lg:hidden xl:block rounded-sm border border-sage object-cover transition-opacity group-hover:opacity-85"
                            />
                          )}
                          <span className="ink-link">
                            {career.shortTitle}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREPARE mE: PM interview practice ===== */}
      <section className="bg-forest-deep text-paper">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="max-w-xl">
            <p className="text-marigold font-semibold">Prepare Me, from CareerTalks</p>
            <h2 className="mt-3 font-display text-4xl sm:text-[2.75rem] leading-[1.1]">
              Could you pass a product manager interview today?
            </h2>
            <p className="mt-6 text-lg leading-[1.7] text-sage">
              Get a case about an app you already use and answer five questions out
              loud. You&rsquo;ll get a score out of 10 and the one thing to fix first.
              It takes about six minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={PM_CHECK_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex justify-center whitespace-nowrap px-6 py-3.5 rounded-md bg-marigold text-forest-deep font-semibold hover:bg-marigold-soft transition-colors"
              >
                {PM_OPEN ? "Take the free PM check" : PM_SAVE}
              </a>
              <span className="text-sm text-sage/80">
                {PM_OPEN ? "" : `Opens ${PM_OPENS}. `}Week 1 is free. After that, ₹299 a month. For ages 18 and over.
              </span>
            </div>
          </div>

          {/* An example of what you get, labelled as an example */}
          <figure className="bg-paper text-ink rounded-lg p-7 sm:p-8 max-w-md lg:justify-self-end w-full">
            <figcaption className="text-sm text-ink-soft">Example result</figcaption>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="relative font-display text-6xl text-forest-deep leading-none px-2">
                6.5
                <HandCircle className="absolute -inset-x-3 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-marigold" />
              </span>
              <span className="text-ink-soft">out of 10</span>
            </div>
            <div className="mt-6 pt-5 border-t border-sage">
              <HandNote className="text-forest block">fix this first</HandNote>
              <p className="mt-1.5 leading-relaxed">
                You jumped to features. Start by saying which user you are solving for,
                and why them.
              </p>
            </div>
          </figure>
        </div>
      </section>

      {/* ===== TOOLS ===== */}
      <section className="border-b border-sage">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl text-forest-deep">Try before you choose</h2>
              <p className="mt-3 text-ink-soft leading-relaxed">
                Short, free tools to test your interests against real careers.
              </p>
            </div>
            <Link href="/tools" className="ink-link text-forest font-semibold">
              See all 11 tools
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 border-t border-sage">
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group py-6 border-b border-sage">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-ink group-hover:text-forest">
                    <span className="ink-link">{tool.name}</span>
                  </h3>
                  <span className="text-sm text-ink-soft whitespace-nowrap">{tool.time}</span>
                </div>
                <p className="mt-2 text-ink-soft leading-relaxed">{tool.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LATEST ARTICLES ===== */}
      {lead && (
        <section className="border-b border-sage">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
            <div className="flex items-end justify-between gap-4 mb-10">
              <h2 className="font-display text-4xl text-forest-deep">Recent reading</h2>
              <Link href="/blog" className="ink-link text-forest font-semibold">
                All articles
              </Link>
            </div>
            <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16">
              <Link href={articleHref(lead)} className="group block">
                <p className="text-sm font-semibold text-forest">{articleSection(lead)}</p>
                <h3 className="mt-3 font-display text-3xl sm:text-[2.2rem] leading-[1.15] text-ink group-hover:text-forest-deep">
                  <span className="ink-link">{lead.title}</span>
                </h3>
                <p className="mt-4 text-lg text-ink-soft leading-[1.7]">{lead.description}</p>
                <p className="mt-4 text-sm text-ink-soft">{lead.readTime}</p>
              </Link>
              <ul className="border-t border-sage">
                {rest.map((a) => (
                  <li key={a.slug} className="border-b border-sage">
                    <Link href={articleHref(a)} className="group block py-5">
                      <p className="text-sm text-forest font-semibold">{articleSection(a)}</p>
                      <h3 className="mt-1.5 text-lg leading-snug font-semibold text-ink group-hover:text-forest-deep">
                        <span className="ink-link">{a.title}</span>
                      </h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ===== FAQ ===== */}
      <section>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl text-forest-deep mb-6">Common questions</h2>
            <ul className="border-t border-sage">
              {faqs.map((q) => (
                <li key={q} className="border-b border-sage">
                  <Link href="/faq" className="group block py-4 text-ink hover:text-forest-deep">
                    <span className="ink-link">{q}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/faq" className="inline-block mt-6 ink-link text-forest font-semibold">
              Read all the answers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
