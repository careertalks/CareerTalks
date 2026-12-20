"use client";

import { useState } from "react";
import { careerConfigs } from "@/lib/career-config";
import type { CareerSlug } from "@/lib/career-config";

interface NewsletterCTAProps {
  careerSlug?: CareerSlug;
}

export default function NewsletterCTA({ careerSlug }: NewsletterCTAProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const careerName = careerSlug ? careerConfigs[careerSlug]?.shortTitle : null;

  const headline = careerName
    ? `${careerName} career notes, by email`
    : "Career notes, by email";

  const description = careerName
    ? `New ${careerName} guides and what\u2019s changing in hiring, sent to your inbox.`
    : "New career guides and what\u2019s changing in hiring, sent to your inbox.";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, tag: careerSlug || undefined }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else if (res.status === 409) {
        // Already subscribed — treat as success
        setStatus("success");
        setMessage(data.error);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="rounded-lg border border-sage bg-sage-light p-7 sm:p-9 text-ink">
      <h3 className="font-display text-3xl text-forest-deep leading-tight">{headline}</h3>
      <p className="mt-3 text-ink-soft leading-relaxed">{description}</p>

      {status === "success" ? (
        <div className="mt-6 border-l-2 border-marigold pl-4">
          <p className="font-semibold text-forest-deep">{message || "You\u2019re subscribed."}</p>
          {!message && (
            <p className="text-sm text-ink-soft mt-1">Check your inbox to confirm your email.</p>
          )}
        </div>
      ) : (
        <>
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              disabled={status === "loading"}
              className="flex-1 min-w-0 px-4 py-3 rounded-md text-ink bg-white border border-sage placeholder:text-ink-soft/70 focus:outline-none focus:border-forest disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="px-6 py-3 font-semibold text-paper bg-forest hover:bg-forest-deep rounded-md transition-colors whitespace-nowrap disabled:opacity-60"
            >
              {status === "loading" ? "Subscribing" : "Subscribe"}
            </button>
          </form>
          {status === "error" && message && (
            <p className="text-sm text-red-700 mt-3">{message}</p>
          )}
          <p className="text-sm text-ink-soft mt-4">No spam. Unsubscribe any time.</p>
        </>
      )}
    </div>
  );
}
