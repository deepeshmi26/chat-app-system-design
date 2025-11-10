// Normalized seed data for IndexedDB

export const usersData = [
  { id: "1", name: "Alice Johnson", profilePic: null },
  { id: "2", name: "Bob Smith", profilePic: null },
  { id: "3", name: "Charlie Brown", profilePic: null },
  { id: "4", name: "Diana Prince", profilePic: null },
  { id: "5", name: "Emma Watson", profilePic: null },
  { id: "6", name: "Frank Miller", profilePic: null },
  { id: "7", name: "Grace Hopper", profilePic: null },
  { id: "8", name: "Henry Ford", profilePic: null },
  { id: "9", name: "Irene Adler", profilePic: null },
  { id: "10", name: "Jack Ryan", profilePic: null },
];

// Helper to build a timestamp offset in minutes
const t = (minsAgo) => new Date(Date.now() - minsAgo * 60 * 1000).toISOString();

// Multi-line helper
const ml = (lines) => lines.join("\n\n");

export const messagesData = [
  // Chat 1 – Alice (mix of current user "0" and user "1")
  {
    id: "c1-01",
    chatId: "1",
    userId: "1",
    timestamp: t(60),
    content: ml([
      "Hey! Are you joining standup today?",
      "We might start a bit late because the build is running.",
    ]),
    status: "sent",
  },
  {
    id: "c1-02",
    chatId: "1",
    userId: "0",
    timestamp: t(59),
    content: ml([
      "Yep, I’ll be there in 10.",
      "Also, I want to quickly demo the login fix.",
    ]),
    status: "sent",
  },
  {
    id: "c1-03",
    chatId: "1",
    userId: "1",
    timestamp: t(58),
    content: ml([
      "Perfect.",
      "I pushed the branch earlier—check the notes in the PR.",
    ]),
    status: "received",
  },
  {
    id: "c1-04",
    chatId: "1",
    userId: "0",
    timestamp: t(57),
    content: ml([
      "Nice! I’ll review after standup.",
      "Coffee? I’m grabbing one on the way.",
    ]),
    status: "seen",
  },
  {
    id: "c1-05",
    chatId: "1",
    userId: "1",
    timestamp: t(56),
    content: ml(["Yes please—black.", "Thanks!\nYou’re a lifesaver."]),
    status: "sent",
  },
  {
    id: "c1-06",
    chatId: "1",
    userId: "0",
    timestamp: t(55),
    content: ml(["Got it.", "Meet near the window seats."]),
    status: "sent",
  },
  {
    id: "c1-07",
    chatId: "1",
    userId: "1",
    timestamp: t(54),
    content: ml(["On my way.", "Let’s start with the login topic first."]),
    status: "received",
  },
  {
    id: "c1-08",
    chatId: "1",
    userId: "1",
    timestamp: t(53),
    content: ml(["I’ll grab the projector.", "Be right there."]),
    status: "seen",
  },
  {
    id: "c1-09",
    chatId: "1",
    userId: "0",
    timestamp: t(52),
    content: ml(["Cool.", "Thanks!"]),
    status: "sent",
  },
  {
    id: "c1-10",
    chatId: "1",
    userId: "0",
    timestamp: t(51),
    content: ml([
      "Also pushed a small copy change.",
      "We’ll confirm during the demo.",
    ]),
    status: "sent",
  },

  // Chat 2 – Bob
  {
    id: "c2-01",
    chatId: "2",
    userId: "2",
    timestamp: t(140),
    content: ml([
      "Did you check the PR feedback?",
      "I left a couple of comments on tests.",
    ]),
    status: "sent",
  },
  {
    id: "c2-02",
    chatId: "2",
    userId: "0",
    timestamp: t(139),
    content: ml([
      "Yep, pushed changes.",
      "I refactored the flaky test and added retries.",
    ]),
    status: "sent",
  },
  {
    id: "c2-03",
    chatId: "2",
    userId: "2",
    timestamp: t(138),
    content: ml(["Great.", "I’ll merge it once CI is green."]),
    status: "received",
  },
  {
    id: "c2-04",
    chatId: "2",
    userId: "0",
    timestamp: t(137),
    content: ml([
      "Thanks!",
      "Let’s also sync on the feature flags after lunch.",
    ]),
    status: "seen",
  },
  {
    id: "c2-05",
    chatId: "2",
    userId: "2",
    timestamp: t(136),
    content: ml([
      "Standup moved to 4pm.",
      "Heads up in case you’re planning meetings.",
    ]),
    status: "sent",
  },
  {
    id: "c2-06",
    chatId: "2",
    userId: "0",
    timestamp: t(135),
    content: ml(["Got it.", "I’ll reshuffle a bit but should be fine."]),
    status: "sent",
  },
  {
    id: "c2-07",
    chatId: "2",
    userId: "2",
    timestamp: t(134),
    content: ml([
      "See you then.",
      "Ping me if you need help with anything else.",
    ]),
    status: "received",
  },
  {
    id: "c2-08",
    chatId: "2",
    userId: "0",
    timestamp: t(133),
    content: ml(["👍", "Will do."]),
    status: "seen",
  },

  // Chat 3 – Charlie
  {
    id: "c3-01",
    chatId: "3",
    userId: "3",
    timestamp: t(220),
    content: ml(["Game tonight?", "Kickoff is at 8, want to meet earlier? "]),
    status: "sent",
  },
  {
    id: "c3-02",
    chatId: "3",
    userId: "0",
    timestamp: t(219),
    content: ml(["Absolutely!", "I can bring snacks and water."]),
    status: "sent",
  },
  {
    id: "c3-03",
    chatId: "3",
    userId: "3",
    timestamp: t(218),
    content: ml([
      "Nice.",
      "I’ll grab the tickets and share the QR codes soon.",
    ]),
    status: "received",
  },
  {
    id: "c3-04",
    chatId: "3",
    userId: "0",
    timestamp: t(217),
    content: ml(["Perfect.", "Let’s aim for 7:30 at the east gate."]),
    status: "seen",
  },

  // Chats 4–10 (concise but multi-line and with current user mixed)
  ...[4, 5, 6, 7, 8, 9, 10].flatMap((chatNum, idx) => {
    const base = 300 + idx * 60;
    const userId = String(chatNum);
    const mkId = (i) => `c${chatNum}-${String(i).padStart(2, "0")}`;
    return Array.from({ length: 16 }, (_, i) => ({
      id: mkId(i + 1),
      chatId: String(chatNum),
      userId: i % 3 === 0 ? "0" : userId, // ensure several current-user messages
      timestamp: t(base - (16 - i) * 2),
      content: ml([
        [
          "Quick update on the docs.",
          "I added a section about edge cases and retries.",
        ][i % 2 === 0 ? 0 : 1],
        [
          "Let me know if anything looks off.",
          "Happy to iterate further after your review.",
        ][i % 2],
      ]),
      status: i % 3 === 0 ? "seen" : i % 3 === 1 ? "sent" : "received",
    }));
  }),
];

export const chatsData = [
  { id: "1", userId: "1", lastMessageId: "c1-10", unreadCount: 0 },
  { id: "2", userId: "2", lastMessageId: "c2-08", unreadCount: 1 },
  { id: "3", userId: "3", lastMessageId: "c3-04", unreadCount: 0 },
  { id: "4", userId: "4", lastMessageId: "c4-16", unreadCount: 3 },
  { id: "5", userId: "5", lastMessageId: "c5-16", unreadCount: 0 },
  { id: "6", userId: "6", lastMessageId: "c6-16", unreadCount: 2 },
  { id: "7", userId: "7", lastMessageId: "c7-16", unreadCount: 0 },
  { id: "8", userId: "8", lastMessageId: "c8-16", unreadCount: 1 },
  { id: "9", userId: "9", lastMessageId: "c9-16", unreadCount: 0 },
  { id: "10", userId: "10", lastMessageId: "c10-16", unreadCount: 0 },
];
