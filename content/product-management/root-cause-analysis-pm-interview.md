---
title: "Root Cause Analysis in PM Interviews: \"Swiggy Orders Dropped 20%\", Answered Two Ways"
description: "How to answer root cause analysis questions in product manager interviews, step by step, with a weak answer and a strong answer to a Swiggy orders case written as a real back-and-forth with the interviewer."
date: "2026-12-26"
readTime: "8 min read"
tags: ["root cause analysis", "RCA", "PM interview", "product metrics interview questions", "product manager interview"]
type: "guide"
featured: false
career: "product-management"
---

**The short answer:** a root cause analysis question gives you a number that suddenly changed, such as "Swiggy orders dropped 20% this week. Why?" The interviewer wants to see you investigate, not guess. Clarify the drop, rule out the boring causes, split the number until you find where it broke, name the most likely cause, and say what you would check and do next.

Root cause questions, often called RCA, come up in almost every product manager interview in India, from campus APM roles to senior jobs. They feel open-ended, but they follow a pattern. Once you know it, you can lead the conversation instead of waiting for it.

One thing makes RCA different from most interview questions: **it is a conversation.** You ask, the interviewer answers, and the answers steer you. So the strong answer below is written as a back-and-forth, the way it actually happens.

## Step 1: Clarify the drop

Before guessing any reasons, make the problem exact. Three or four questions are enough:

- **Which number exactly?** Orders placed, or orders delivered? Revenue, or number of orders?
- **Compared with what?** Last week, the same week last year, or what the team expected?
- **Sudden or slow?** A drop overnight points to something that broke. A slow slide over months points to something changing in the market.
- **Everywhere, or somewhere?** All cities, or a few? All users, or one group?

## Step 2: Rule out the boring causes

Many real drops turn out to be dull. Check these quickly before anything clever:

- **Is the number real?** A tracking bug, a broken dashboard or a change in how something is counted can look exactly like a drop.
- **Is it the time of year?** Festivals, exams, a big cricket match, heavy rain or the end of the month can all move orders.
- **Was there a one-off event?** A city-wide strike, an outage at a payment provider, a news story.

Say these out loud in one or two sentences each. It shows you won't waste the team's week chasing a ghost.

## Step 3: Split the number until you find where it broke

This is the heart of the answer. Break the number into parts and ask which part moved. Two ways to split it:

- **By the steps of the journey.** For a food app: open the app, browse, add to cart, pay, order placed. Did fewer people come, or did the same people come and stop somewhere?
- **By groups.** City, Android or iPhone, app version, new or returning users, payment method, restaurant type.

Each answer narrows the search. You are looking for the one place where the drop lives.

## Step 4: Name the most likely cause

Once you've found where it broke, give your best explanation, and say whether it is **inside** the company (a new app release, a price change, a bug) or **outside** it (a competitor's offer, a restaurant strike, a new rule). Inside causes usually show up suddenly and in one group. Outside causes are usually spread wider.

## Step 5: Say what you would check, then what you would do

End with action, in this order:

1. **The data you would look at to confirm it.** For example, error logs for the new release.
2. **The fix, and who you would work with.** For example, engineers to roll back the release.
3. **How you would know it worked.** For example, the payment success rate returning to normal within a day.

Then sum up in two sentences: what happened, and what you'd do about it.

## The same question, answered two ways

**The question:** "Swiggy's orders dropped 20% this week. How would you find out why?"

This is a made-up interview case for practice. The events and numbers are invented and are not real Swiggy data.

### A weak answer

> "I think Zomato probably launched a big discount, so users moved there. I would run a cashback offer to win them back, maybe 20% off for a week."

What goes wrong:

- **It guesses a cause in the first sentence**, with nothing to support it.
- **It jumps to a solution.** A cashback offer costs money and won't help if the real problem is a bug.
- **No clarifying questions.** Placed or delivered? Sudden or slow? All cities or one?
- **No splitting.** The interviewer never learns how this person would investigate.

### A strong answer

> **Candidate:** "Before I look for reasons, can I clarify a few things? Is this orders placed or orders delivered? Is the 20% compared with last week? Did it happen suddenly, and is it across all cities?"
>
> **Interviewer:** "Orders placed, down 20% compared with last week. It started on Tuesday, and it's across the country."
>
> **Candidate:** "A sudden, country-wide drop from one day makes me think something changed, rather than a slow market shift. First, I'd make sure the number is real. Has the data team checked the tracking?"
>
> **Interviewer:** "Yes, it's real."
>
> **Candidate:** "Then I'd rule out the time of year. Was there a festival, a big match or bad weather on Tuesday?"
>
> **Interviewer:** "Nothing unusual."
>
> **Candidate:** "Okay. Now I'd split the journey. Are as many people opening the app as before?"
>
> **Interviewer:** "App opens are flat."
>
> **Candidate:** "So people are coming but not ordering. Where are they stopping: browsing, adding to cart, or paying?"
>
> **Interviewer:** "Carts look normal. The drop is at the payment step."
>
> **Candidate:** "That narrows it a lot. I'd split payments by phone type, app version and payment method."
>
> **Interviewer:** "It's only on Android, on the newest app version, and mostly UPI payments."
>
> **Candidate:** "Then my main suspect is inside the company: the new Android version, probably released around Tuesday, has broken something in the UPI payment step. To confirm, I'd check the release date, the payment error logs for that version, and the failure rate on the old version for comparison.
>
> If it's confirmed, I'd work with the engineers to roll back or fix the release quickly. I'd also think about the users whose payments failed, because some may have been charged without getting an order, and they need reassuring.
>
> I'd know it worked when the payment success rate on Android goes back to normal, and orders recover within a day or two.
>
> So, in short: people were still coming and filling carts, but a payment bug in the new Android release stopped their orders going through. Fix the release first, look after the affected users, and watch the payment success rate."

Why it works:

- **It clarifies first** and uses the answers ("sudden, country-wide") to guide the next step.
- **It rules out the boring causes** in two quick questions.
- **It splits the journey step by step**, and every question narrows the search.
- **It names a clear suspect** and says it is inside the company.
- **It ends with checks, a fix and a way to measure the fix**, then a two-sentence summary.
- **It thinks about real people**: users who may have been charged. That is the kind of detail interviewers remember.

## What if the interviewer gives you no data?

Some interviewers stay quiet and say, "What would you look at?" Don't freeze. Say what you would check and what each answer would tell you:

> "If app opens dropped too, the problem is before the app: maybe a marketing change or a competitor. If opens are flat but orders fell, the problem is inside the app, and I'd look at which step people stop at."

This is called thinking in branches. It shows the same skill without needing their answers.

## Common mistakes

- **Guessing the cause at the start.** Even if you're right, it looks like luck.
- **Giving a list of twenty possible causes.** A long list isn't analysis. Split the number to narrow it down.
- **Skipping the data check.** "Is the number even real?" is a question good PMs ask every time.
- **Suggesting discounts as the fix.** Offers treat a symptom and cost money. Find the cause first.
- **Forgetting to finish.** Always end with what you'd check, what you'd do and how you'd know it worked.

## Try one yourself

Set a timer for five minutes and answer this out loud. Imagine the interviewer's replies as you go:

**"A bike-taxi app's daily rides fell 10% last month. How would you find out why?"**

When you finish, check your answer against these questions:

- Did you clarify: rides booked or completed, sudden or slow, all cities or some?
- Did you rule out the number being wrong, and the time of year? For example, the start of the monsoon.
- Did you split the journey? For example, fewer people searching, fewer riders accepting, or more cancellations.
- Did you think about both sides of the app: the passengers and the riders?
- Did you end with what you would check, what you would do and how you'd know it worked?

If you managed four out of five, you have the method.

## Questions people ask

**What's the difference between root cause and metrics questions?** Root cause questions start with a number that has changed and ask why. Metrics questions ask you to choose which numbers to watch, for example "How would you measure success for this feature?" The skills overlap, because both need you to know how a product's numbers fit together.

**How long should my answer take?** Usually five to ten minutes, because it's a conversation. Keep each of your turns short so the interviewer can steer.

**Do I need to know SQL or data tools?** Not for the interview. You need to know which data you'd ask for and why. Saying "I'd check payment failures by app version" is enough.

**What if I pick the wrong cause?** That's fine if your steps were sound. Say what you'd check next if your first suspect turns out to be innocent. Investigating calmly matters more than being right first time.
