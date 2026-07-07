/**
 * RYTM Landing Page — Product story (consumer-facing)
 * Edit copy here. Visuals are rendered as CSS/SVG diagrams in index.html.
 */

const CONTENT = {
  meta: {
    title: "RYTM — Master your flow",
    description:
      "Track how you feel, what you eat, and what your body says — in one simple daily rhythm. RYTM turns it into a personalized morning brief and small actions for today.",
  },

  repo: {
    url: "https://github.com/rytm-nyuad/rytm",
    label: "Explore the repository",
  },

  nav: {
    links: [
      { label: "Problem", href: "#problem" },
      { label: "Your day", href: "#daily-rhythm" },
      { label: "AI Coach", href: "#agent-pipeline" },
      { label: "Features", href: "#features" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: { label: "Contact us", href: "mailto:hello@rytm.app" },
  },

  hero: {
    eyebrow: "Performance in sync",
    headline: "Master your flow.",
    subheadline:
      "RYTM brings together how you feel, what you eat, and what your Fitbit or WHOOP tracks — so you can see the full rhythm behind your day, not scattered scores across five apps.",
    cta: { label: "Contact us", href: "mailto:hello@rytm.app" },
  },

  problem: {
    kicker: "The problem",
    headline: "Your wellness data is everywhere. Your insight isn't.",
    paragraphs: [
      "Sleep lives in your wearable. Meals in one app. Mood in your head — or nowhere at all. Each tool gives generic advice that ignores *your* patterns.",
      "RYTM puts body, food, and feeling in one place — and learns what a good day looks like *for you* over time.",
    ],
    stats: [
      { value: "5+", label: "apps people juggle daily" },
      { value: "0", label: "unified view of body + mood + food" },
      { value: "1", label: "rhythm RYTM gives you back" },
    ],
  },

  dailyRhythm: {
    kicker: "Your daily rhythm",
    headline: "How a typical day with RYTM works",
    intro:
      "A few minutes of logging. One morning brief. Gentle accountability — without guilt.",
    steps: [
      { icon: "☀", label: "Wake up", detail: "Answer one question: how do you feel overall today?" },
      { icon: "⌁", label: "Sync", detail: "Fitbit or WHOOP updates sleep and activity in the background." },
      { icon: "◎", label: "Log", detail: "Meals and a deeper check-in — quick, not a chore." },
      { icon: "◈", label: "Brief", detail: "Open Coach for your Morning Brief and a few actions for today." },
      { icon: "◐", label: "Streak", detail: "Complete all four daily tasks — keep your rhythm alive." },
    ],
  },

  agentPipeline: {
    kicker: "Multi-agent AI coach",
    headline: "Ten specialized agents. One morning brief.",
    intro:
      "When you tap Generate Plan, a coordinated agent pipeline reads your data, routes focus areas, drafts actions, reviews them, and composes a brief — in about thirty seconds.",
    phases: [
      {
        id: "gather",
        label: "Gather",
        agents: [
          { id: "fetch_data", name: "Data Sync", desc: "Sleep, meals, check-ins, mood & wearables" },
          { id: "fetch_goal", name: "Goal Loader", desc: "Your active personal goal" },
        ],
      },
      {
        id: "analyze",
        label: "Analyze",
        agents: [
          { id: "holistic", name: "Holistic Snapshot", desc: "Today vs your own baseline" },
          { id: "constraints", name: "Day Constraints", desc: "Recovery needs & daily limits" },
          { id: "router", name: "Domain Router", desc: "Sleep · nutrition · stress · focus · energy" },
        ],
      },
      {
        id: "act",
        label: "Act",
        agents: [
          { id: "generator", name: "Action Generator", desc: "Drafts candidate steps per domain" },
          { id: "critic", name: "Fusion Critic", desc: "Reviews, ranks & loops until quality passes", loop: true },
          { id: "budget", name: "Budget Enforcer", desc: "Trims to a few realistic actions" },
        ],
      },
      {
        id: "deliver",
        label: "Deliver",
        agents: [
          { id: "composer", name: "Brief Composer", desc: "Warm Morning Brief + Today's Actions" },
          { id: "persist", name: "Plan Delivery", desc: "Saved to your Coach screen" },
        ],
      },
    ],
    output: {
      label: "Your Morning Brief",
      items: ["What happened", "What it means", "2–3 actions for today"],
    },
  },

  featuresIntro: {
    kicker: "Features",
    headline: "Everything in one place",
    intro: "From your morning dashboard to your evening streak — each piece connects into a single daily rhythm.",
  },

  features: [
    {
      id: "dashboard",
      kicker: "Dashboard",
      headline: "One home base for your whole day",
      body: [
        "See your streak, today's checklist, logged meals, to-dos, and journal — without jumping between apps.",
        "Start with how you feel, then scroll into action. Everything you need lives on a single screen.",
      ],
      dayLine: "Open RYTM each morning — your checklist shows exactly what's left today.",
      diagram: "dashboard",
    },
    {
      id: "check-ins",
      kicker: "Daily Check-In",
      headline: "Capture how you actually feel — not just what your watch says",
      body: [
        "Sliders and emotion tags cover sleep quality, energy, focus, stress, workload, and mood.",
        "Takes a few minutes and gives RYTM the context wearables miss — like exam stress or a heavy week.",
      ],
      dayLine: "Tap LOG NOW on your checklist when you're ready to reflect on the day.",
      diagram: "check-in",
    },
    {
      id: "meals",
      kicker: "Meals & nutrition",
      headline: "Log food without the homework",
      body: [
        "Type what you ate, speak it aloud, or snap a photo — RYTM estimates nutrition so you don't have to weigh every ingredient.",
        "Breakfast, lunch, dinner, snacks, and drinks — all show up on your dashboard for the day.",
      ],
      dayLine: "Hit + MEAL anytime; voice works great for multiple meals at once.",
      diagram: "meals",
    },
    {
      id: "wearables",
      kicker: "Wearables",
      headline: "Sleep and activity — without extra typing",
      body: [
        "Connect Fitbit or WHOOP once. Sleep, steps, heart rate, and recovery flow in automatically.",
        "RYTM uses your *own* baseline over time — so advice reflects your normal, not a generic average.",
      ],
      dayLine: "Connect under Integrations; data syncs as you go through your day.",
      diagram: "wearables",
    },
    {
      id: "coach",
      kicker: "Morning coach",
      headline: "A short brief and small actions — not a wall of numbers",
      body: [
        "After you set a goal and log how you feel, RYTM builds a Morning Brief: what happened, what it means, and 2–3 focused steps for today.",
        "Suggestions cover sleep, recovery, nutrition, stress, and focus — grounded in *your* recent data.",
      ],
      dayLine: "Open Coach after your morning mood — generate your plan in about thirty seconds.",
      diagram: "coach",
    },
    {
      id: "leaderboard",
      kicker: "Leaderboard",
      headline: "Stay motivated — consistency beats hours alone",
      body: [
        "Weekly competitions focus on metrics like sleep *consistency*, not just total sleep time.",
        "An Overall Leaderboard tracks points over time — friendly competition with people building better rhythms.",
      ],
      dayLine: "Check the Leaderboard when you want a nudge — regularity matters more than perfection.",
      diagram: "leaderboard",
    },
    {
      id: "streaks",
      kicker: "Streaks & habits",
      headline: "Gentle accountability that rewards showing up",
      body: [
        "Complete all four daily tasks — overall mood, a meal, check-in, and journal — to grow your streak.",
        "A weekly view shows your momentum. Miss a day? One check-in can keep your streak alive.",
      ],
      dayLine: "Your streak ring on the dashboard fills as you finish each task.",
      diagram: "streaks",
    },
  ],

  faq: {
    kicker: "Questions",
    headline: "Common questions",
    items: [
      {
        q: "Is RYTM a medical app?",
        a: "No. RYTM helps you notice patterns and build habits. It does not replace professional medical or mental health advice.",
      },
      {
        q: "What wearables work with RYTM?",
        a: "Fitbit and WHOOP connect today. Google Calendar can also be linked for context around your schedule.",
      },
      {
        q: "How long does daily logging take?",
        a: "Most people spend a few minutes — one mood slider, a meal log, a check-in, and a short journal entry. Wearable data syncs on its own.",
      },
      {
        q: "What's coming next?",
        a: "Analytics — deeper trends and progress charts — is on the way. Full AI coaching chat from the dashboard is also in progress.",
      },
      {
        q: "Who is RYTM for?",
        a: "Students and anyone juggling intense periods who wants to understand how sleep, stress, food, and mood interact — without living in five different apps.",
      },
    ],
  },

  join: {
    kicker: "Get in touch",
    headline: "Want to try RYTM or learn more?",
    body: "We're building in the open. Reach out to connect — or explore the project on GitHub.",
    cta: { label: "Contact us", href: "mailto:hello@rytm.app" },
    note: "Master your flow • Privacy-first • Built for performance",
  },

  footer: {
    tagline: "Master your flow • Privacy-first • Built for performance",
    links: [
      { label: "Problem", href: "#problem" },
      { label: "Your day", href: "#daily-rhythm" },
      { label: "AI Coach", href: "#agent-pipeline" },
      { label: "Features", href: "#features" },
      { label: "FAQ", href: "#faq" },
    ],
    copyright: "© 2026 RYTM",
  },
};

if (typeof window !== "undefined") {
  window.CONTENT = CONTENT;
}
if (typeof module !== "undefined") {
  module.exports = CONTENT;
}
