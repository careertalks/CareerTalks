import { PM_OPEN, PM_OPENS } from "@/lib/prepare-me";
import type { Sector } from "./types";

// Digital marketing has no Prepare Me yet, so the page ends in a waitlist (saved by Prepare Me, tagged "digital-marketing").
// Every question tests what an entry marketing executive is asked: campaign numbers, audiences, SEO, testing, a brief.
export const MARKETING_SECTOR: Sector = {
  slug: "digital-marketing",
  title: "Digital marketing",
  metaDescription:
    "See marketing news worth discussing, check your gaps with a quick quiz, try a real interview question, and compare what digital marketing courses in India charge.",
  newsTitle: "Marketing news worth talking about",
  quiz: [
    [
      {
        id: "clicks-no-sales",
        question: "Your Instagram ad gets lots of clicks but almost no sales. What do you look at first?",
        options: ["Raise the budget so more people see it", "What happens after the click, on the page people land on", "Change the picture in the ad"],
        best: 1,
        why: "Clicks mean the ad is doing its job. If people click and then don't buy, the problem is usually after the click: a slow page, a surprise price, or the wrong people clicking.",
        skill: "Reading a funnel",
        tip: "Follow people step by step from ad to sale, and find the step where most drop off.",
      },
      {
        id: "seo",
        question: "Your blog post shows up on page 3 of Google. What usually helps it most?",
        options: ["Repeat the keyword 20 more times", "Answer the searcher's question better than the pages above it", "Post it again with a new date"],
        best: 1,
        why: "Google tries to rank the most useful answer to what people searched. Stuffing keywords or reposting doesn't make a page more useful, and can push it down.",
        skill: "How search ranking works",
        tip: "Search your keyword, read the top three results, and ask what they answer that yours doesn't.",
      },
      {
        id: "roas",
        question: "Ad A: ₹10,000 spent, ₹30,000 of sales. Ad B: ₹2,000 spent, ₹8,000 of sales. Which did better for each rupee spent?",
        options: ["Ad A, it made more sales", "Ad B, it made ₹4 for every ₹1 spent", "They did the same"],
        best: 1,
        why: "Ad A returned ₹3 for every ₹1 spent, Ad B returned ₹4. This is called return on ad spend (ROAS). Bigger sales don't always mean a better ad.",
        skill: "Return on ad spend",
        tip: "Divide sales by spend before deciding which ad won.",
      },
      {
        id: "audience",
        question: "A brand selling ₹15,000 running shoes wants its ads shown to everyone aged 18 to 60. What do you suggest?",
        options: ["Go ahead, more people means more sales", "Start with people likely to buy, such as runners and gym-goers, and test", "Show it only to 18 to 25 year olds"],
        best: 1,
        why: "Showing expensive shoes to everyone wastes most of the budget on people who will never buy them. Start narrow with likely buyers, then widen what works.",
        skill: "Choosing an audience",
        tip: "Describe who actually buys, not everyone who could see the ad.",
      },
      {
        id: "views",
        question: "A brand's reel got 2 lakh views, but followers and sales didn't move. Was it a success?",
        options: ["Yes, 2 lakh views is a lot", "It depends on what the reel was meant to do", "No, views never matter"],
        best: 1,
        why: "If the goal was to get the brand seen, views count. If the goal was sales, it didn't work. Decide the goal first, then the number that shows it.",
        skill: "Picking the right number",
        tip: "Before any post or campaign, write down its one goal and the number that measures it.",
      },
    ],
    [
      {
        id: "ab-test",
        question: "You want to know if a new email subject line works better than the old one. What's the fair way to test it?",
        options: ["Send the new one this week and compare it with last week", "Send each one to a random half of the list at the same time", "Ask the team which one they like"],
        best: 1,
        why: "Weeks differ: a holiday or a sale changes results. Splitting the list at random and sending at the same time means the subject line is the only difference.",
        skill: "Testing fairly",
        tip: "Change one thing, split people at random, and run both versions at the same time.",
      },
      {
        id: "cac",
        question: "It costs ₹500 in ads to win a customer, who then spends ₹300 once. What's the problem?",
        options: ["No problem, you got a customer", "You lose money on every customer unless they buy again", "The ads are too cheap"],
        best: 1,
        why: "What it costs to win a customer has to be less than what they spend over time. Here each customer loses you ₹200 unless they come back.",
        skill: "Cost to win a customer",
        tip: "Compare what a customer costs to win with what they spend over a year.",
      },
      {
        id: "viral",
        question: "A client says, “Make us go viral.” What's your first question?",
        options: ["Which trend should we use?", "What do you want people to do after they see it, and who are they?", "What's your budget?"],
        best: 1,
        why: "Going viral isn't a goal by itself. Knowing who should see it and what they should do next (visit, sign up, buy) decides everything else, including the budget.",
        skill: "Turning a vague brief into a goal",
        tip: "Ask for the goal and the audience before suggesting any ideas.",
      },
      {
        id: "credit",
        question: "A customer saw your Instagram ad, searched for you on Google a day later, then bought. Which one made the sale?",
        options: ["Google, that's where they bought", "Instagram, that's where they first saw you", "Both played a part, and different tools count it differently"],
        best: 2,
        why: "Many reports give all the credit to the last click, so ads people saw first look weaker than they are. Knowing this stops you cutting an ad that's quietly working.",
        skill: "Knowing where sales come from",
        tip: "Learn what “last click” means and why it can undercount the ads people saw first.",
      },
      {
        id: "why-marketing",
        question: "“Why digital marketing?” Which answer works best?",
        options: ["I'm creative and very active on social media", "A page or campaign you ran, even a small one, and what its numbers taught you", "Digital marketing is a growing field"],
        best: 1,
        why: "Lots of people use social media. Running something yourself, with real numbers and a lesson from them, shows you can do the job.",
        skill: "Answering “Why marketing?”",
        tip: "Run one small page or campaign now, so you have real numbers to talk about.",
      },
    ],
  ],
  interview: {
    question: "Your client's website visitors from Google fell 30% this month. How would you find out why?",
    checks: [
      "Check the drop is real before fixing anything",
      "Split it: all pages, or a few pages and searches",
      "Say what you'd fix, and how you'd know it worked",
    ],
    weak: "I'd write more blog posts and run Google ads to bring the visitors back.",
    strong:
      "First I'd check it's real: did the tracking break, or did someone change the site? Then I'd see which pages lost visitors. If the whole site dropped on one day, it's likely a site problem, like pages accidentally hidden from Google, or a Google update. If a few pages dropped for a few searches, a competitor may now rank above us. I'd fix the cause, then watch those pages' visitors over the next few weeks.",
  },
  courses: {
    // Fees as each provider's own page showed them on the date below. No "free" courses, only courses about digital
    // marketing itself, with the price from the provider's own page (owner's rule, 24 Dec 2026).
    checked: "25 December 2026",
    // Read 25 Dec 2026. Left out: IIM Indore with Emeritus (start date blank, couldn't confirm admissions are open);
    // IIDE (fee only on aggregators); ISB with Emeritus (page wouldn't load); Internshala (offer price expiring the same day).
    list: [
      {
        provider: "ASAP Kerala (Kerala government skills agency)",
        programme: "Digital Marketing Programme",
        fee: "\u20b918,000",
        detail: "10% off if you pay in full. 120 hours over 3 months, online. For anyone who has passed Class 12. Placement preparation, no job promised.",
        url: "https://asapkerala.gov.in/course/digital-marketing/",
      },
      {
        provider: "Digital Vidya",
        programme: "Certified Digital Marketing Master",
        fee: "\u20b945,000",
        detail: "Scholarship price, usually \u20b965,000. 6 months of live online classes, weekday mornings or evenings. Placement support.",
        url: "https://www.digitalvidya.com/certified-digital-marketing-master/",
      },
      {
        provider: "IIM Jammu",
        programme: "Executive Programme in Digital Marketing",
        fee: "\u20b960,000",
        detail: "Plus GST. 6 months, live online on Sundays, 3 hours a week. Next batch starts 3 January 2027. No placement service mentioned.",
        url: "https://www.iimj.ac.in/mdp/executive-programme-digital-marketing/applyonline/",
      },
    ],
  },
  waitlist: {
    name: "Prepare Me for Marketing",
    summary:
      "We're building Prepare Me for digital marketing jobs: one small task a day, answered out loud, with honest feedback on what to fix. It isn't open yet.",
    jobs: ["Digital marketing executive", "SEO and content executive", "Performance marketing (paid ads) executive"],
    plan: {
      how: [
        { title: "Learn one thing", text: "A 2-minute lesson, like why an ad with lots of clicks can still lose money, with a weak and a strong answer side by side." },
        { title: "Answer it", text: "One interview question or campaign case. Say your answer out loud, or type it, as you would in the room." },
        { title: "See what to fix", text: "Honest feedback on your thinking and how clearly you explained it, with a score out of 10 you can watch go up." },
        { title: "Test yourself each week", text: "Each week ends with a mock interview, so you can see how far you've come." },
      ],
      learn: [
        { skill: "Campaign numbers", covers: "Clicks, cost per click, return on ad spend and cost to win a customer: what each means and which one to watch." },
        { skill: "Paid ads", covers: "Meta and Google ads: choosing an audience, splitting a budget, and testing what works." },
        { skill: "SEO and content", covers: "How search ranking works, and how to write pages people are actually looking for." },
        { skill: "Social media", covers: "Plan posts with a goal, read what worked, and explain why." },
        { skill: "Your work and your story", covers: "Talk through a page or campaign you ran, answer “why marketing?”, and ask good questions back." },
      ],
      months: [
        {
          month: 1,
          title: "The basics",
          weeks: ["Campaign numbers", "Who you're selling to", "Social media and content", "Your stories and a full mock"],
          sample: "A café wants more customers on weekdays and has ₹20,000 a month for marketing. How would you spend it?",
        },
        {
          month: 2,
          title: "Real campaigns",
          weeks: ["Paid ads on Meta and Google", "SEO", "Email and testing", "Campaign cases, start to finish"],
          sample: "One ad gets cheaper clicks, the other gets more sales. Which do you keep, and why?",
        },
        {
          month: 3,
          title: "Interview-ready",
          weeks: ["AI tools in marketing, and checking their work", "Your portfolio", "Your applications", "The final interviews"],
          sample: "A new snack brand is launching in one city with no followers yet. Where do you start?",
        },
      ],
    },
    pm: PM_OPEN
      ? "Want to be a product manager instead? You can practise for that now."
      : `Want to be a product manager instead? PM practice opens ${PM_OPENS}.`,
  },
};
