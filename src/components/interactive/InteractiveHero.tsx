import React from "react";
import { HandNote, HandUnderline } from "@/components/HandDrawn";

interface InteractiveHeroProps {
  badge: string;
  title: string;
  highlightedText?: string;
  subtitle: string;
  accentColor?: string;
}

// Quiet page header for the interactive tools: label, serif title, one line of help.
// `highlightedText` and `accentColor` are kept so existing pages still compile;
// the title is shown as one plain line.
const InteractiveHero: React.FC<InteractiveHeroProps> = ({ badge, title, subtitle }) => {
  return (
    <header className="bg-paper border-b border-sage">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 pb-12 sm:pt-16 sm:pb-14">
        <HandNote className="text-forest block">{badge.toLowerCase()}</HandNote>
        <h1 className="mt-3 font-display text-[2.5rem] sm:text-[3.25rem] leading-[1.08] tracking-[-0.01em] text-forest-deep max-w-3xl">
          {title}
        </h1>
        <HandUnderline draw className="mt-2 h-3 w-40 text-marigold" />
        <p className="mt-5 text-lg text-ink-soft leading-[1.7] max-w-2xl">{subtitle}</p>
      </div>
    </header>
  );
};

export default InteractiveHero;
