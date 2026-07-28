// ============================================================================
// EVERYTHING YOU WANT TO CUSTOMIZE LIVES IN THIS ONE FILE.
// Edit the values below — you never need to touch any other file.
// ============================================================================

export const siteConfig = {
  // ---------------------------------------------------------------------
  // NAMES
  // ---------------------------------------------------------------------
  herName: "My Love",
  myName: "Your Person",

  // ---------------------------------------------------------------------
  // BIRTHDAY — used by the live countdown.
  // Format: "YYYY-MM-DDTHH:mm:ss" in her local timezone.
  // ---------------------------------------------------------------------
  birthdayDate: "2026-09-14T00:00:00",

  // ---------------------------------------------------------------------
  // HERO SECTION
  // ---------------------------------------------------------------------
  hero: {
    heading: "Happy Birthday, My Love",
    subheading:
      "Distance may separate us, but my heart has never been away from you.",
    ctaLabel: "Start Our Story",
  },

  // ---------------------------------------------------------------------
  // LOVE STORY TIMELINE — add, remove, or reorder freely.
  // ---------------------------------------------------------------------
  timeline: [
    {
      emoji: "❤️",
      title: "The Day We Met",
      date: "Where it all began",
      description:
        "Replace this with the story of the day our paths first crossed — write it exactly as you remember it.",
    },
    {
      emoji: "💬",
      title: "Our First Conversation",
      date: "The first spark",
      description:
        "Replace this with what you remember about our very first conversation, and why it stuck with you.",
    },
    {
      emoji: "😂",
      title: "Our Favorite Memories",
      date: "The moments we laugh about",
      description:
        "Replace this with the memory that still makes you laugh every time you think about it.",
    },
    {
      emoji: "📸",
      title: "Our Best Moments",
      date: "Frozen in time",
      description:
        "Replace this with a moment you wish you could relive, frame by frame.",
    },
    {
      emoji: "🌙",
      title: "Late Night Calls",
      date: "When distance disappeared",
      description:
        "Replace this with what those long, sleepy phone calls mean to you.",
    },
    {
      emoji: "🤍",
      title: "Every Little Thing I Love About You",
      date: "Still discovering",
      description:
        "Replace this with the small, quiet things about her that you notice and love.",
    },
  ],

  // ---------------------------------------------------------------------
  // LOVE LETTER — shown inside the animated envelope. Use \n\n for
  // paragraph breaks.
  // ---------------------------------------------------------------------
  loveLetter: {
    salutation: "My Dearest Love,",
    body:
      "Replace this paragraph with your real letter to her. Say the things you don't always say out loud — what she means to you, what you're grateful for, what you're looking forward to.\n\nKeep going for as many paragraphs as you need. The letter will type itself out slowly, the way it deserves to be read.\n\nEvery mile between us has only made me more certain of what I feel for you.",
    signOff: "Forever Yours",
  },

  // ---------------------------------------------------------------------
  // REASONS I LOVE YOU — floating cards.
  // ---------------------------------------------------------------------
  reasons: [
    { emoji: "✨", text: "Your smile" },
    { emoji: "🌷", text: "Your kindness" },
    { emoji: "😂", text: "Your laugh" },
    { emoji: "🫶", text: "The way you care" },
    { emoji: "🎶", text: "Your voice" },
    { emoji: "💫", text: "Everything about you" },
  ],

  // ---------------------------------------------------------------------
  // OUR DISTANCE — two points on the map + copy.
  // ---------------------------------------------------------------------
  distance: {
    fromLabel: "Me",
    toLabel: "You",
    kilometers: "0000",
    message: "No matter how many kilometers separate us,",
    messageHighlight: "love always finds the way.",
  },

  // ---------------------------------------------------------------------
  // SECRET MESSAGE — password protected page at /secret
  // ---------------------------------------------------------------------
  secret: {
    password: "ourlove", // change this to something only she'd guess
    revealMessage: "I Love You Forever ❤️",
    hint: "Hint: something only we would know.",
  },

  // ---------------------------------------------------------------------
  // SURPRISE ENDING
  // ---------------------------------------------------------------------
  ending: {
    buttonLabel: "One Last Surprise",
    lines: [
      "I may not be beside you today...",
      "but every heartbeat of mine celebrates you.",
      "Happy Birthday, My Princess ❤️",
    ],
  },

  // ---------------------------------------------------------------------
  // MUSIC — put an mp3 at /public/music/song.mp3 and it will show up
  // as the play button in the corner of the screen.
  // ---------------------------------------------------------------------
  music: {
    src: "/music/song.mp3",
    label: "Our Song",
  },
};

export type SiteConfig = typeof siteConfig;
