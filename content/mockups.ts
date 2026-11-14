import type { MockupContent } from "@/types/content";

/** The sample club shown in the phone mockups. The progress bar is worked out from `submitted / members`. */
export const mockup: MockupContent = {
  club: {
    name: "Tuesday Readers",
    book: "The Lantern Keeper",
    members: 6,
    chapterGroups: [{ label: "Ch 3 · 2" }, { label: "Ch 4 · You + 3", current: true }, { label: "Ch 5 · 1" }],
  },
  chapter: { number: 4, title: "The Harbour" },
  countdown: { remaining: "31h 12m", submitted: 3 },
  thoughts: [
    {
      author: "Ada",
      avatar: "osun",
      text: "I didn’t expect Mara to choose the lighthouse. The burned letters finally make sense.",
    },
    {
      author: "Ben",
      avatar: "adire",
      text: "The storm mirrors the fight in Chapter 2. Same images, reversed roles.",
    },
  ],
  discussion: [
    { text: "Did anyone read the storm as Mara arguing with herself?" },
    { text: "Yes, and it changes how the ending lands.", mine: true },
  ],
  tracker: {
    chaptersRead: 4,
    totalChapters: 12,
    streakDays: 6,
    chaptersThisWeek: 5,
    booksThisYear: 9,
    week: [25, 40, 15, 50, 30, 65, 45],
  },
  clubs: [
    {
      name: "Tuesday Readers",
      book: "The Lantern Keeper",
      members: ["osun", "adire", "night", "ink"],
      extraMembers: 2,
      status: "countdown",
      detail: "Ch 4 · 31h",
    },
    {
      name: "Sunday Sci-Fi",
      book: "Northbound",
      members: ["adire", "ink", "osun"],
      extraMembers: 0,
      status: "revealed",
      detail: "Ch 9",
    },
    {
      name: "Work Book Club",
      book: "The Glass Orchard",
      members: ["night", "osun", "adire", "ink"],
      extraMembers: 4,
      status: "reading",
      detail: "Ch 2",
    },
  ],
  draft:
    "I didn’t expect Mara to choose the lighthouse. The burned letters finally make sense, and now I don’t trust her brother at all.",
  readers: [
    { name: "Ada", avatar: "osun", chapter: 5, progress: 92 },
    { name: "Ben", avatar: "adire", chapter: 4, progress: 64 },
    { name: "Tolu", avatar: "night", chapter: 4, progress: 58 },
    { name: "Sam", avatar: "ink", chapter: 3, progress: 36 },
  ],
};
