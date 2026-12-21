"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import CareerHero from "@/components/CareerHero";
import { HandNote } from "@/components/HandDrawn";
import type { CareerSlug } from "@/lib/career-config";
import {
  careerConfigs,
  clusterConfigs,
  getCareersByCluster,
} from "@/lib/career-config";
import LatestTab from "./career-hub/LatestTab";
import PracticeTab from "./career-hub/PracticeTab";
import EarnNowTab from "./career-hub/EarnNowTab";
import ProgressRings from "./career-hub/ProgressRings";

// ─── Types ───
type TabId = "latest" | "practice" | "earn";

interface CareerHubPageProps {
  career: CareerSlug;
  articleCount?: number;
}

interface ProgressData {
  knowledge: { done: number; total: number };
  skills: { done: number; total: number };
  experience: { done: number; total: number };
}

// ─── Cluster color mapping ───
const CLUSTER_COLORS: Record<string, string> = {
  tech: "#2D5B78",
  business: "#B97A14",
  science: "#2F6B4F",
  creative: "#9A4A55",
};

const TAB_ACTIVE_CLASSES: Record<TabId, string> = {
  latest: "text-paper border-marigold",
  practice: "text-paper border-marigold",
  earn: "text-paper border-marigold",
};

// ─── Default progress (used for SSR and initial client render) ───
const DEFAULT_PROGRESS: ProgressData = {
  knowledge: { done: 0, total: 10 },
  skills: { done: 0, total: 6 },
  experience: { done: 0, total: 0 },
};

// ─── localStorage helpers ───
function getProgressKey(slug: CareerSlug) {
  return `ct-progress-${slug}`;
}

function loadProgress(slug: CareerSlug): ProgressData {
  try {
    const stored = localStorage.getItem(getProgressKey(slug));
    if (stored) return JSON.parse(stored);
  } catch {}
  return DEFAULT_PROGRESS;
}

function saveProgress(slug: CareerSlug, data: ProgressData) {
  try {
    localStorage.setItem(getProgressKey(slug), JSON.stringify(data));
  } catch {}
}

// ─── Cycle date helpers ───
function getCurrentCycleDates(): { start: string; end: string } {
  const now = new Date();
  const day = now.getDate();
  const month = now.getMonth();
  const year = now.getFullYear();
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  if (day <= 15) {
    return {
      start: fmt(new Date(year, month, 1)),
      end: fmt(new Date(year, month, 15)),
    };
  }
  const lastDay = new Date(year, month + 1, 0).getDate();
  return {
    start: fmt(new Date(year, month, 16)),
    end: fmt(new Date(year, month, lastDay)),
  };
}

// ──────────────────────────────────────────────────────────────
// Main Component
// ──────────────────────────────────────────────────────────────
export default function CareerHubPage({
  career: careerSlug,
  articleCount = 6,
}: CareerHubPageProps) {
  const career = careerConfigs[careerSlug];
  const clusterColor = CLUSTER_COLORS[career.cluster] || "#2D5B78";

  // Tab state
  const [activeTab, setActiveTab] = useState<TabId>("latest");

  // Progress state — use static default for SSR, hydrate from localStorage after mount
  const [progress, setProgress] = useState<ProgressData>(DEFAULT_PROGRESS);

  // Notification dots (new content since last visit)
  const [notifCounts, setNotifCounts] = useState({ latest: 0, earn: 0 });

  // Cycle dates — defer to useEffect to avoid server/client mismatch
  const [cycle, setCycle] = useState<{ start: string; end: string }>({
    start: "",
    end: "",
  });

  // Hydrate client-only state after mount
  useEffect(() => {
    setProgress(loadProgress(careerSlug));
    setCycle(getCurrentCycleDates());
  }, [careerSlug]);

  // Related careers
  const relatedCareers = getCareersByCluster(career.cluster)
    .filter((c) => c.slug !== careerSlug)
    .slice(0, 3);

  // Update progress totals based on actual article count (passed from server)
  useEffect(() => {
    setProgress((prev) => ({
      ...prev,
      knowledge: { ...prev.knowledge, total: Math.max(articleCount, 6) },
    }));
  }, [articleCount]);

  // Save progress when it changes
  useEffect(() => {
    saveProgress(careerSlug, progress);
  }, [progress, careerSlug]);

  // Callback for child components to update progress
  const updateProgress = useCallback(
    (
      ring: "knowledge" | "skills" | "experience",
      increment: number = 1
    ) => {
      setProgress((prev) => ({
        ...prev,
        [ring]: {
          ...prev[ring],
          done: prev[ring].done + increment,
        },
      }));
    },
    []
  );

  // Stable callback refs for tab components (prevents infinite useEffect loops)
  const onNewContentCount = useCallback(
    (count: number) => setNotifCounts((prev) => ({ ...prev, latest: count })),
    []
  );
  const onNewJobCount = useCallback(
    (count: number) => setNotifCounts((prev) => ({ ...prev, earn: count })),
    []
  );

  return (
    <>
      <CareerHero career={careerSlug} />

      {/* ═══════ STICKY PROGRESS BAR — DARK ═══════ */}
      <div className="sticky top-16 z-40 bg-forest-deep">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          {/* Progress row */}
          <div className="flex items-center justify-between py-3.5 flex-wrap gap-3">
            <ProgressRings
              progress={progress}
              clusterColor={clusterColor}
            />
            <div className="text-right">
              <div className="text-xs text-sage/80">
                {cycle.start ? `Your progress, ${cycle.start} to ${cycle.end}` : "Your progress"}
              </div>
              <div className="text-xs text-sage/60 mt-0.5">Saved on this device only</div>
            </div>
          </div>

          {/* Tab row */}
          <div className="flex gap-6" role="tablist">
            {(
              [
                { id: "latest" as TabId, label: "Latest", count: notifCounts.latest },
                { id: "practice" as TabId, label: "Practice", count: 0 },
                { id: "earn" as TabId, label: "Earn Now", count: notifCounts.earn },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`
                  relative pt-1 pb-3 text-sm font-semibold
                  transition-colors cursor-pointer border-b-2
                  ${
                    activeTab === tab.id
                      ? TAB_ACTIVE_CLASSES[tab.id]
                      : "text-sage/70 border-transparent hover:text-paper"
                  }
                `}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="absolute -top-1 -right-4 min-w-4 h-4 px-1 bg-marigold rounded-full text-[10px] font-bold text-forest-deep flex items-center justify-center">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════ CONTENT AREA ═══════ */}
      <div className="bg-paper min-h-[400px]">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-10">
          {activeTab === "latest" && (
            <LatestTab
              careerSlug={careerSlug}
              clusterColor={clusterColor}
              onArticleRead={() => updateProgress("knowledge")}
              onNewContentCount={onNewContentCount}
            />
          )}
          {activeTab === "practice" && (
            <PracticeTab
              careerSlug={careerSlug}
              clusterColor={clusterColor}
              progress={progress.skills}
              onComplete={() => updateProgress("skills")}
            />
          )}
          {activeTab === "earn" && (
            <EarnNowTab
              careerSlug={careerSlug}
              clusterColor={clusterColor}
              onJobView={() => updateProgress("experience")}
              onNewJobCount={onNewJobCount}
            />
          )}
        </div>
      </div>

      {/* ═══════ RELATED CAREERS ═══════ */}
      {relatedCareers.length > 0 && (
        <section className="border-t border-sage bg-sage-light">
          <div className="max-w-[960px] mx-auto px-5 sm:px-8 py-12">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 mb-5">
              <h2 className="font-display text-2xl text-forest-deep">
                Related careers in {clusterConfigs[career.cluster].title}
              </h2>
              <HandNote className="text-ink-soft">
                not quite right? <Link href="/quiz" className="text-forest underline decoration-marigold underline-offset-4">take the quiz</Link>
              </HandNote>
            </div>
            <ul className="grid sm:grid-cols-3 gap-x-8 border-t border-sage">
              {relatedCareers.map((related) => (
                <li key={related.slug} className="border-b border-sage">
                  <Link href={`/careers/${related.slug}`} className="group block py-4">
                    <span className="ink-link font-semibold text-ink group-hover:text-forest-deep">
                      {related.shortTitle}
                    </span>
                    <span className="block text-sm text-ink-soft mt-1 line-clamp-2">
                      {related.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
