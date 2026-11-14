/** Contracts for the page copy in `content/`. Components receive these as props. */

import type { ReactNode } from "react";

export interface ActionLink {
  label: string;
  href: string;
}

/** Brand colour used for a sample reader's avatar. */
export type AvatarTone = "osun" | "adire" | "night" | "ink";

/* ---------- Home page ---------- */

export interface HeroContent {
  id: string;
  badge: string;
  /** Rendered on two lines, the second in the accent colour. */
  headline: { lead: string; highlight: string };
  intro: string;
  primary: ActionLink;
  secondary: ActionLink;
  note: string;
}

export interface Step {
  title: string;
  body: string;
}

/** The interactive "See the Blind Reveal in action" dialog. */
export interface WalkthroughContent {
  trigger: string;
  title: string;
  /** One stage per screen of the demo, in order: reading, writing, countdown, reveal. */
  stages: readonly [Step, Step, Step, Step];
  members: readonly { name: string; avatar: AvatarTone; thought: string }[];
  labels: { back: string; next: string; done: string; countdown: string; hidden: string; writing: string; chatOpen: string };
}

export interface HowItWorksContent {
  id: string;
  eyebrow: string;
  title: string;
  /** Numbered automatically in order. */
  steps: readonly Step[];
  walkthrough: WalkthroughContent;
}

/** Which phone screen a tour slide shows. See `components/sections/AppTour.tsx`. */
export type TourScreen = "tracker" | "clubs" | "write";

export interface AppTourContent {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  slides: readonly { screen: TourScreen; label: string; title: string; body: string }[];
}

/** Icons are chosen by key so content stays free of UI imports. See `components/sections/Features.tsx`. */
export type FeatureIcon = "spoiler-free" | "tracker" | "clubs" | "conversation";

export interface Feature {
  icon: FeatureIcon;
  title: string;
  body: string;
}

export interface FeaturesContent {
  id: string;
  title: string;
  items: readonly Feature[];
}

export type GlossaryKey = "adire" | "osun";

/** A word in "The name" that opens a hover card with more detail. */
export interface GlossaryTerm {
  title: string;
  description: string;
  /** Where the term links to for further reading. */
  href: string;
  linkLabel: string;
}

export interface TheNameContent {
  id: string;
  eyebrow: string;
  /** Rendered as: “<phrase>.” <meaning>. The phrase is marked as Yoruba for screen readers. */
  title: { phrase: string; meaning: string };
  /** The brand story in three parts, shown as a feature grid. */
  pillars: readonly {
    /** Picks the small visual above the heading. See `components/sections/TheName.tsx`. */
    visual: NamePillarVisual;
    heading: string;
    /** Plain text, with `{ term }` pieces that become hover-card links and `{ yo }` pieces marked as Yoruba. */
    body: readonly (string | { term: GlossaryKey; label: string } | { yo: string })[];
  }[];
  glossary: Record<GlossaryKey, GlossaryTerm>;
}

export type NamePillarVisual = "phrase" | "mark" | "colours";

export interface FaqContent {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** Answers are plain text so they can also be published as FAQ structured data for search engines. */
  items: readonly { question: string; answer: string; link?: ActionLink }[];
}

export interface CallToActionContent {
  eyebrow: string;
  title: string;
  body: string;
  /** Short benefits shown as a checklist. */
  perks: readonly string[];
  primary: ActionLink;
  secondary: ActionLink;
  /** Book titles on the spines of the illustration (decorative). */
  books: readonly [string, string, string];
}

export interface HomeContent {
  hero: HeroContent;
  howItWorks: HowItWorksContent;
  appTour: AppTourContent;
  features: FeaturesContent;
  theName: TheNameContent;
  faq: FaqContent;
  callToAction: CallToActionContent;
}

/* ---------- Phone mockups ---------- */

export type ClubStatus = "reading" | "countdown" | "revealed";

export interface MockupContent {
  club: {
    name: string;
    book: string;
    members: number;
    /** Chips under the club name: who is on which chapter. */
    chapterGroups: readonly { label: string; current?: boolean }[];
  };
  chapter: { number: number; title: string };
  countdown: { remaining: string; submitted: number };
  thoughts: readonly { author: string; avatar: AvatarTone; text: string }[];
  discussion: readonly { text: string; mine?: boolean }[];
  tracker: {
    chaptersRead: number;
    totalChapters: number;
    streakDays: number;
    chaptersThisWeek: number;
    booksThisYear: number;
    /** Minutes read on each day, Monday first. */
    week: readonly [number, number, number, number, number, number, number];
  };
  clubs: readonly {
    name: string;
    book: string;
    members: readonly AvatarTone[];
    extraMembers: number;
    status: ClubStatus;
    detail: string;
  }[];
  /** The note being written on the "write" screen. */
  draft: string;
  /** Readers at different paces, for the "Clubs for any pace" illustration. `progress` is 0–100. */
  readers: readonly { name: string; avatar: AvatarTone; chapter: number; progress: number }[];
}

/* ---------- Simple pages ---------- */

export interface LegalDocumentContent {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: readonly { title: string; body: ReactNode }[];
  /** Optional closing card, e.g. "Questions about your data?". */
  contact?: { title: string; body: string; action: ActionLink };
}

export interface NotFoundContent {
  eyebrow: string;
  title: string;
  body: string;
  action: ActionLink;
  secondary: ActionLink;
  /** Label above the quick links to home page sections. */
  jumpLabel: string;
}
