import type { Metadata } from "next";
import { shareCard } from "@/lib/share";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  openGraph: shareCard("/privacy", "Privacy Policy", "CareerTalks privacy policy — how we handle your data, what we collect, and your rights as a user of our free career guidance platform."),
  title: "Privacy Policy",
  description:
    "CareerTalks privacy policy — how we handle your data, what we collect, and your rights as a user of our free career guidance platform.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-display text-[2.6rem] leading-tight font-normal text-forest-deep mb-8">
        Privacy Policy
      </h1>
      <p className="text-sm text-ink-soft mb-8">
        Last updated: December 2026
      </p>

      <div className="prose prose-gray max-w-none space-y-6 text-ink-soft leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            Who We Are
          </h2>
          <p>
            CareerTalks (careertalks.space) is a free career guidance platform
            for students and young professionals. We are committed to protecting
            your privacy and being transparent about how we use data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            What We Collect
          </h2>
          <p>
            <strong>Analytics data:</strong> We use Google Analytics (GA4) to
            understand how visitors use the site. This includes anonymized data
            such as pages visited, time on site, device type, and approximate
            geographic location. No personally identifiable information is
            collected through analytics.
          </p>
          <p>
            <strong>Waitlists:</strong> On career pages where Prepare Me isn&apos;t
            open yet, you can leave a WhatsApp number or an email address to hear
            when it opens. We save what you leave, with the career you picked, and
            use it only to tell you when that career opens. Email{" "}
            <a href="mailto:hello@careertalks.space" className="ink-link">hello@careertalks.space</a>{" "}
            and we&apos;ll delete it. If you joined our old email list before,
            you can unsubscribe through the link in any of those emails.
          </p>
          <p>
            <strong>Local storage:</strong> Some interactive tools (quizzes,
            badges) store progress locally in your browser. This data never
            leaves your device.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            What We Don&apos;t Collect
          </h2>
          <p>
            We do not collect passwords, payment information, social security
            numbers, or any sensitive personal data. We do not require account
            creation to access any content or tools on the site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            How We Use Your Data
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>To improve site content and user experience</li>
            <li>To understand which career paths and tools are most popular</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            Third-Party Services
          </h2>
          <p>
            We use Google Analytics for website analytics. Google&apos;s privacy
            policy applies to the data they collect. We do not sell, rent, or
            share your personal data with any third parties for marketing
            purposes.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            Cookies
          </h2>
          <p>
            We use essential cookies for site functionality and analytics cookies
            (via Google Analytics) to understand site usage. You can disable
            cookies in your browser settings at any time.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            Your Rights
          </h2>
          <p>
            You have the right to request access to, correction of, or deletion
            of any personal data we hold about you. Since we collect minimal
            data, this mostly applies to anyone who joined our old email list.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-ink mt-8 mb-3">
            Contact
          </h2>
          <p>
            If you have questions about this privacy policy, email us at{" "}
            <a href="mailto:hello@careertalks.space" className="ink-link">hello@careertalks.space</a>.
          </p>
        </section>
      </div>

      <div className="mt-12 pt-8 border-t border-sage">
        <Link
          href="/"
          className="text-sm font-semibold text-indigo-600 hover:text-violet-600 transition-colors"
        >
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
