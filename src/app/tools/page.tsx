import Link from "next/link";
import { HandUnderline, HandNote } from "@/components/HandDrawn";

type Category = "assessment" | "explorer" | "game" | "calculator";

interface Tool {
  name: string;
  text: string;
  minutes: number;
  href: string;
  category: Category;
}

const tools: Tool[] = [
  {
    name: "Career Assessment",
    text: "Answer questions about how you like to work and see which careers suit your personality and interests.",
    minutes: 5,
    href: "/assessment",
    category: "assessment",
  },
  {
    name: "Career Quiz",
    text: "Seven quick questions that point you to one career to start with.",
    minutes: 3,
    href: "/quiz",
    category: "assessment",
  },
  {
    name: "Skill Match",
    text: "Rate the skills you have today and find the careers that use them.",
    minutes: 3,
    href: "/skill-match",
    category: "assessment",
  },
  {
    name: "Career Explorer",
    text: "Filter careers by pay, growth and skills, and compare them side by side.",
    minutes: 5,
    href: "/career-explorer",
    category: "explorer",
  },
  {
    name: "Career Pathways",
    text: "Map your school stream to the jobs it can lead to over ten years.",
    minutes: 5,
    href: "/duels",
    category: "explorer",
  },
  {
    name: "Career Navigator",
    text: "Make a series of career decisions and see where each choice takes you.",
    minutes: 5,
    href: "/career-navigator",
    category: "explorer",
  },
  {
    name: "Day in the Life",
    text: "Walk through a typical working day in a career before you commit to it.",
    minutes: 5,
    href: "/day-in-life",
    category: "game",
  },
  {
    name: "Career Compatibility",
    text: "Answer the same questions as a friend and compare which careers suit you both.",
    minutes: 3,
    href: "/compatibility",
    category: "game",
  },
  {
    name: "Career Roulette",
    text: "Spin for a random career and learn something you might not have considered.",
    minutes: 1,
    href: "/roulette",
    category: "game",
  },
  {
    name: "Zodiac Career Match",
    text: "A light-hearted match between your star sign and a career. For fun, not for decisions.",
    minutes: 2,
    href: "/zodiac",
    category: "game",
  },
  {
    name: "Salary Calculator",
    text: "See how earnings in a career can grow over ten years.",
    minutes: 3,
    href: "/salary-calculator",
    category: "calculator",
  },
];

const groups: { id: Category; title: string; text: string }[] = [
  { id: "assessment", title: "Find what suits you", text: "Start here if you are not sure where to look." },
  { id: "explorer", title: "Compare careers", text: "For when you have a few options and want to weigh them." },
  { id: "game", title: "Try a career on", text: "Shorter, lighter ways to get a feel for the work." },
  { id: "calculator", title: "Plan the money", text: "Rough numbers to help you think ahead." },
];

export default function ToolsPage() {
  return (
    <div className="bg-paper">
      <header className="border-b border-sage">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-14">
          <h1 className="font-display text-[2.75rem] sm:text-[3.5rem] leading-[1.05] text-forest-deep">
            Tools
          </h1>
          <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
          <HandNote className="mt-3 block text-forest">new here? <Link href="/quiz" className="underline decoration-marigold underline-offset-4">start with the 3-minute quiz</Link></HandNote>
          <p className="mt-5 text-lg text-ink-soft max-w-2xl leading-[1.7]">
            Eleven short, free tools to test your interests against real careers. Most take
            under five minutes, and none need a sign-up.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
        {groups.map((group) => (
          <section key={group.id} className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-12">
            <div>
              <h2 className="font-display text-[1.9rem] leading-tight text-forest-deep">{group.title}</h2>
              <p className="mt-2 text-ink-soft">{group.text}</p>
            </div>
            <ul className="border-t border-sage">
              {tools
                .filter((t) => t.category === group.id)
                .map((tool) => (
                  <li key={tool.href} className="border-b border-sage">
                    <Link href={tool.href} className="group grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1 py-5">
                      <span className="text-lg font-semibold text-ink group-hover:text-forest-deep">
                        <span className="ink-link">{tool.name}</span>
                      </span>
                      <span className="text-sm text-ink-soft sm:text-right sm:row-span-2 sm:self-center whitespace-nowrap">
                        About {tool.minutes} {tool.minutes === 1 ? "minute" : "minutes"}
                      </span>
                      <span className="text-ink-soft leading-relaxed">{tool.text}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}

        <p className="text-ink-soft">
          Finish tools to collect badges.{" "}
          <Link href="/badges" className="ink-link font-semibold text-forest">
            See your badges
          </Link>
        </p>
      </div>
    </div>
  );
}
