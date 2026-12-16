import type { Strings } from "./types";

// Canadian English. JP approves the final wording.
export const en: Strings = {
  htmlLang: "en-CA",
  title: "{app} · Weekly planner",
  description: "Set a floor for rest and people, a ceiling for work, and plan your week in minutes.",
  skipToContent: "Skip to content",
  nav: {
    how: "How it works",
    offer: "Early bird",
    faq: "Questions",
    app: "Open the app",
    switchLang: "Français",
    switchLangLabel: "Lire cette page en français",
    menu: "Menu",
  },
  hero: {
    headlineA: "Rebalance your week. Make room for what counts.",
    headlineB: "A week that doesn't eat your rest",
    subline:
      "A weekly planner for people whose weeks keep getting away from them. Set a minimum for rest and a limit for work, then plan the week in a few minutes.",
    buy: "Get the early bird, ${price} USD once",
    openApp: "Try the web app",
    note: "The early-bird price ends Dec 20. Web app now, phone apps by spring 2027.",
    maker: "Made by JP in Montreal.",
  },
  week: {
    title: "Week of Dec 14",
    hours: "8am to 10pm",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    daysShort: ["M", "T", "W", "T", "F", "S", "S"],
    legend: { rest: "Rest", people: "People", work: "Work", exercise: "Exercise" },
    note: "Saturday afternoon is still open",
    label:
      "A sample week from 8am to 10pm: work on weekdays, a little rest every day, time with people on Wednesday, Thursday, Friday and the weekend, and exercise on Tuesday and Sunday. Saturday afternoon is still open.",
  },
  how: {
    title: "How it works",
    intro:
      "{app} runs in your browser, on computer and phone. Most planners keep track of what you have to get done. {app} keeps an eye on what your week leaves for rest and the people you love, so you see a lost weekend coming before it happens, not after.",
    stepLabel: "Step",
    steps: [
      {
        title: "Set guardrails for your life areas",
        body: "A floor for rest and people, a ceiling for work, a range for projects.",
      },
      {
        title: "Drag your week into place",
        body: "One block can count toward two areas, like a walk with a friend for people and body.",
      },
      {
        title: "See your balance at a glance",
        body: "Shortfalls show in grey, never red, and every week starts fresh.",
      },
    ],
    areas: { rest: "Rest", work: "Work", projects: "Projects" },
    balanceTitle: "Rest: 7 of 10 h",
    balanceBody: "Lighter than your floor this week. Saturday afternoon is still open.",
    phoneLine: "On your phone, the plan comes to you: what's happening now, and one tap to mark it done.",
    illustrationLabel: "Illustration",
  },
  offer: {
    title: "Get in early",
    eyebrow: "Early bird · until Dec 20, 2026",
    price: "${price} USD",
    once: "once",
    bullets: [
      "Pro for life on the web app and the phone apps",
      "The web app right away; phone apps by spring 2027",
      "Sync across your devices for {syncTerm}",
      "Export your data any time",
    ],
    buy: "Get the early bird",
    finePrint: "Secure checkout by {merchant}, our reseller and merchant of record. Taxes added at checkout where they apply. Full refund within {refundDays} days, no questions asked: read the {refundLink} and {lifetimeLink}.",
    refundLink: "refund policy",
    lifetimeLink: "what lifetime means",
  },
  access: {
    title: "How you get it",
    steps: [
      "Pay once through {merchant}'s secure checkout. {merchant} emails you a receipt right away.",
      "Open the web app at {appUrl} on any computer or phone.",
      "Sign in with the same email you paid with. Your early-bird access is there instantly, nothing to install.",
    ],
    openApp: "Open the web app",
    note: "No ads, no trackers. We never ask about your health.",
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "Is there an app?",
        a: "Yes. {app} is a web app: open it in your browser on any computer or phone, then add it to your home screen or desktop to use it like an app, even offline. Sign in with Pro and your week syncs across your devices. Versions for the App Store and Google Play will be available later, and the early-bird lifetime purchase includes them.",
      },
      {
        q: 'What does "lifetime" mean?',
        a: "Pro on the web app, and on the phone apps when they launch, for as long as {app} exists. Sync is included for {syncTerm}, you can export everything any time, and any change comes with {notice} notice.",
      },
      {
        q: "Where does my data live?",
        a: "On your device first. If you turn on sync, it's stored {syncRegion}. No ads and no trackers.",
      },
    ],
  },
  footer: {
    links: {
      terms: "Terms",
      privacy: "Privacy",
      refunds: "Refunds",
      lifetime: 'What "lifetime" means',
      contact: "Contact",
    },
    officer: "{app} is made and sold by {seller}, sole proprietor, Quebec, Canada. Orders are processed by {merchant}, merchant of record. Contact: {contactEmail}.",
    disclaimer: "A planning tool, not a medical device or treatment. © 2026 {seller}",
  },
  paths: {
    terms: "/en/terms/",
    privacy: "/en/privacy/",
    refunds: "/en/refunds/",
    lifetime: "/en/lifetime/",
    contact: "/en/contact/",
  },
};
