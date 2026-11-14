import { routes, sections, site } from "@/config/site";
import type { HomeContent } from "@/types/content";

export const home: HomeContent = {
  hero: {
    id: sections.top,
    badge: "Coming soon to iOS and Android",
    headline: { lead: "Read a book,", highlight: "together." },
    intro:
      "Track your reading, join a club, and discuss every chapter without spoilers. Kawe keeps everyone’s thoughts hidden until the club is ready, then reveals them all at once.",
    primary: { label: "Join the waitlist", href: site.waitlistUrl },
    secondary: { label: "Help shape Kawe", href: site.surveyUrl },
    note: "Free to join: a two-minute survey, then just launch news. No spam.",
  },

  howItWorks: {
    id: sections.how,
    eyebrow: "The Blind Reveal",
    title: "Everyone thinks for themselves first. Then the pages turn together.",
    steps: [
      {
        title: "Read at your own pace",
        body: "Log chapters as you go. In a club, you sit with everyone on the same chapter, so you’re never rushed and never spoiled.",
      },
      {
        title: "Write your thoughts privately",
        body: "Finish a chapter, then jot down what you think. Nobody sees it yet, so first impressions stay honest.",
      },
      {
        title: "Reveal and discuss together",
        body: "Once enough of the club has written theirs, a short countdown runs. Then every thought is revealed at once and the chat opens.",
      },
    ],
    walkthrough: {
      trigger: "See the Blind Reveal in action",
      title: "How the Blind Reveal works",
      stages: [
        {
          title: "Everyone reads at their own pace",
          body: "Four friends are reading Chapter 4. Nobody can see discussion for chapters they haven’t reached.",
        },
        {
          title: "Thoughts are written in private",
          body: "As each person finishes, they write what they think. It stays hidden, even from the rest of the club.",
        },
        {
          title: "The countdown begins",
          body: "Once enough of the club has written theirs, a short countdown starts for everyone at once.",
        },
        {
          title: "Revealed, all at once",
          body: "Every thought appears together and the chat opens. Everyone formed their own view first.",
        },
      ],
      members: [
        { name: "Ada", avatar: "osun", thought: "The burned letters finally make sense." },
        { name: "Ben", avatar: "adire", thought: "The storm mirrors Chapter 2, roles reversed." },
        { name: "Tolu", avatar: "night", thought: "I think Mara knew all along." },
        { name: "Sam", avatar: "ink", thought: "That last line gave me chills." },
      ],
      labels: {
        back: "Back",
        next: "Next",
        done: "Done",
        countdown: "Revealing in",
        hidden: "Hidden until the reveal",
        writing: "Writing…",
        chatOpen: "Chat is open",
      },
    },
  },

  appTour: {
    id: sections.tour,
    eyebrow: "Inside the app",
    title: "Everything a reading life needs, in one place.",
    intro: "A first look at Kawe. Scroll on to see each screen.",
    slides: [
      {
        screen: "tracker",
        label: "Tracker",
        title: "A reading tracker that keeps you going",
        body: "Log chapters in a tap. See your streak, your week and your year at a glance, with or without a club.",
      },
      {
        screen: "clubs",
        label: "Clubs",
        title: "All your clubs, one screen",
        body: "See where every club is up to: who’s still reading, which chapters are counting down, and where the conversation is open.",
      },
      {
        screen: "write",
        label: "Write",
        title: "Your first impressions, kept honest",
        body: "Write your thoughts the moment you finish a chapter. Only you can see them until the club’s reveal.",
      },
    ],
  },

  features: {
    id: sections.why,
    title: "Built for readers who love to talk about books.",
    items: [
      {
        icon: "spoiler-free",
        title: "Spoiler-free by design",
        body: "You only ever see discussion for chapters you’ve reached. Readers ahead can’t give anything away.",
      },
      {
        icon: "tracker",
        title: "A reading tracker that’s yours",
        body: "Chapters, dates, streaks and stats. Useful on its own, even before you join a club.",
      },
      {
        icon: "clubs",
        title: "Clubs for any pace",
        body: "Members are grouped by the chapter they’re on, so slower and faster readers stay in the same club.",
      },
      {
        icon: "conversation",
        title: "Made for real conversation",
        body: "The Blind Reveal means everyone forms their own view first, so discussions start with something to say.",
      },
    ],
  },

  theName: {
    id: sections.name,
    eyebrow: "The name",
    title: { phrase: "Kà iwé", meaning: "Read a book." },
    pillars: [
      {
        visual: "phrase",
        heading: "The name",
        body: ["Kawe comes from Yoruba: “", { yo: "kà iwé" }, "” means “read a book”. It’s what we’re here to do, together."],
      },
      {
        visual: "mark",
        heading: "The mark",
        body: [
          "A K seen from the edge of a book. The stem is the spine, and the two legs are pages: one settled, one mid-turn.",
        ],
      },
      {
        visual: "colours",
        heading: "The colours",
        body: [
          "From Yoruba craft too: ",
          { term: "adire", label: "Adire" },
          ", the indigo resist-dyed cloth, and ",
          { term: "osun", label: "Osun" },
          ", the red-orange of camwood.",
        ],
      },
    ],
    glossary: {
      adire: {
        title: "Adire",
        description:
          "Indigo-dyed cloth made by Yoruba women in south-west Nigeria. Patterns are “resisted” by tying, stitching or painting starch onto the fabric before it’s dyed.",
        href: "https://en.wikipedia.org/wiki/Adire",
        linkLabel: "Read about Adire",
      },
      osun: {
        title: "Osun (camwood)",
        description:
          "A red-orange powder from the camwood tree, used across Yoruba culture as a dye and in skin care. It gives Kawe its warm accent colour.",
        href: "https://en.wikipedia.org/wiki/Baphia_nitida",
        linkLabel: "Read about camwood",
      },
    },
  },

  faq: {
    id: sections.faq,
    eyebrow: "FAQ",
    title: "Questions, answered.",
    intro: `Something else on your mind? Email ${site.supportEmail} and we’ll get back to you.`,
    items: [
      {
        question: "What is the Blind Reveal?",
        answer:
          "It’s how Kawe runs a book club discussion. After each chapter, everyone writes their thoughts privately. Once enough of the club has written theirs, a short countdown runs, then every thought is revealed at once and the chat opens.",
      },
      {
        question: "When does Kawe launch?",
        answer:
          "We’re building it now. Join the waitlist and you’ll be among the first to hear when it’s ready, with early access.",
        link: { label: "Join the waitlist", href: site.waitlistUrl },
      },
      {
        question: "Which phones will it work on?",
        answer: "Kawe is coming to both iPhone (iOS) and Android.",
      },
      {
        question: "What if I read faster or slower than my club?",
        answer:
          "That’s fine. Members are grouped by the chapter they’re on, and you only ever see discussion for chapters you’ve reached, so nobody can spoil what’s ahead.",
      },
      {
        question: "Can I use Kawe without joining a club?",
        answer:
          "Yes. The reading tracker works on its own: log chapters, keep a streak and see your stats. Join a club whenever you like.",
      },
      {
        question: "What do you do with my information?",
        answer:
          "We only collect what the survey asks for, and use your email or WhatsApp number just for launch news. The site sets no cookies. Our privacy notice has the details.",
        link: { label: "Read the privacy notice", href: routes.privacy },
      },
    ],
  },

  callToAction: {
    eyebrow: "Early access",
    title: "Be part of the first club.",
    body: "We’re building Kawe with readers. Join the waitlist for early access, or take our two-minute survey and tell us how you read.",
    perks: ["Early access before launch", "Help shape what we build", "Launch news only. No spam."],
    primary: { label: "Join the waitlist", href: site.waitlistUrl },
    secondary: { label: "Take the survey", href: site.surveyUrl },
    books: ["The Lantern Keeper", "Northbound", "The Glass Orchard"],
  },
};
