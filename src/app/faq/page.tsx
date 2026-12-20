"use client";

import { useState } from "react";
import NewsletterCTA from "@/components/NewsletterCTA";

import { FAQPageJsonLd } from "@/components/JsonLd";
import { HandUnderline } from "@/components/HandDrawn";

const faqs = [
  {
    question: "What if I'm completely confused about my future career?",
    answer:
      "That's completely normal and honestly the best place to start! Most people don't have their career figured out in school or even in their first job. CareerTalks helps you explore 20 different career paths across tech, business, science, and creative industries. Start by browsing the career clusters, read a few articles that interest you, and you'll naturally start narrowing down your options. There's no pressure to decide everything today.",
  },
  {
    question: "Is everything really free? What's the catch?",
    answer:
      "Yes, everything on CareerTalks is free: no hidden costs and no content behind paywalls. We believe career guidance is a right, not a privilege. We may ask for your email so we can send you weekly insights, but that's completely optional and never required to access any content. You can read every article, take the career quiz, and explore all 20 career paths without signing up for anything. Prepare mE, our interview practice app, is a separate product: Day 1 is free, and the full plan is paid. We always say which part is paid before you start.",
  },
  {
    question: "How do I choose between 20 different career paths?",
    answer:
      "You don't have to choose just one! Start by looking at our four career clusters (Tech & Data, Business & Commerce, Science & Health, People & Creative) and see which cluster resonates with you. Within each cluster, read the overview pages to understand what each career path involves. You can also take our Career Quiz for personalized suggestions. Remember, many skills transfer between careers, so exploring broadly is actually a good strategy.",
  },
  {
    question: "Who is CareerTalks for?",
    answer:
      "CareerTalks is designed for students (from grade 9 onwards) and early-career professionals (0-5 years of experience). Whether you're choosing subjects in school, picking a college major, looking for your first internship, or considering a career change early in your professional life, our content is written for you. Parents and educators also find our resources valuable for guiding young people.",
  },
  {
    question: "How often is new content published?",
    answer:
      "We publish new articles and guides regularly across all 20 career paths. Subscribe to our newsletter to get the latest content delivered to your inbox. We also update existing articles when industry trends, salary data, or job market conditions change significantly.",
  },
  {
    question: "Can I save or bookmark articles to read later?",
    answer:
      "Yes! You can create a free profile with just your email address to save bookmarks across visits. No passwords required. Your saved articles will be available whenever you return to CareerTalks.",
  },
  {
    question: "How accurate are the salary and growth rate figures?",
    answer:
      "Our salary and growth rate data is sourced from industry reports, government labor statistics, and verified job market platforms. We update these figures regularly. Keep in mind that salaries vary significantly by location, experience level, company size, and specialization. The figures we show represent general averages for the field.",
  },
  {
    question: "What makes CareerTalks different from other career guidance sites?",
    answer:
      "Three things set us apart: First, everything is genuinely free with no content gating or email walls. Second, we focus specifically on students and early-career professionals rather than trying to serve everyone. Third, we provide practical, actionable guidance — not just generic career descriptions, but actual skill roadmaps, industry insights, and real stories from people working in these fields.",
  },
  {
    question: "Is CareerTalks connected to other educational platforms?",
    answer:
      "Yes! CareerTalks is part of an educational ecosystem alongside AI Think Tank (www.aithinktank.space) which makes AI accessible for everyone, and The Practise Ground (www.thepractiseground.in) which offers hands-on skill building through quizzes and practice exercises. Together, these platforms provide a comprehensive learning experience.",
  },
  {
    question: "How can I suggest a career path or topic to cover?",
    answer:
      "We'd love to hear from you! You can reach out to us through our newsletter or social media channels. We're always looking to expand our coverage and improve our content based on what readers actually want to learn about.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-sage">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="group w-full flex items-start justify-between gap-6 py-5 text-left"
      >
        <span className="text-lg font-semibold text-ink group-hover:text-forest-deep">{question}</span>
        <span
          aria-hidden
          className={`mt-0.5 text-2xl leading-none text-forest transition-transform duration-200 ${
            isOpen ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>
      {isOpen && <p className="pb-6 -mt-1 text-ink-soft leading-[1.75] max-w-[640px]">{answer}</p>}
    </div>
  );
}

export default function FAQPage() {
  return (
    <>
      <FAQPageJsonLd faqs={faqs} />

      <div className="bg-paper">
        <header className="border-b border-sage">
          <div className="max-w-[760px] mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20">
            <h1 className="font-display text-[2.75rem] sm:text-[3.5rem] leading-[1.05] text-forest-deep">
              Common questions
            </h1>
            <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
            <p className="mt-5 text-xl text-ink-soft leading-[1.6]">
              How CareerTalks works, what&apos;s free, and where to start if you feel stuck.
            </p>
          </div>
        </header>

        <section className="max-w-[760px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="border-t border-sage">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          <p className="mt-10 text-ink-soft">
            Still have a question? Write to us at{" "}
            <a href="mailto:hello@careertalks.space" className="ink-link font-semibold text-forest">
              hello@careertalks.space
            </a>
            .
          </p>
        </section>
      </div>

      {/* Newsletter */}
      <section className="py-14 bg-paper border-t border-sage">
        <div className="max-w-[760px] mx-auto px-5 sm:px-8">
          <NewsletterCTA />
        </div>
      </section>
    </>
  );
}
