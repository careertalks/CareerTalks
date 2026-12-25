/** Counts the few steps that matter in Google Analytics, which the site already uses.
 *  Other careers use their own prefix (fintech_quiz_done, fintech_answers_shown, fintech_waitlist_saved).
 *  pm_day1_tap is every Day 1 tap. _taster is the Interview tab (a feel of it), _course is "Start Day 1" (joining the course). */
export function count(event: string) {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", event);
}
