// Dummy data for the chat app template

export const dummyUsers = [
  {
    id: 1,
    name: "Alice Johnson",
    profilePic: null,
  },
  {
    id: 2,
    name: "Bob Smith",
    profilePic: null,
  },
  {
    id: 3,
    name: "Charlie Brown",
    profilePic: null,
  },
  {
    id: 4,
    name: "Diana Prince",
    profilePic: null,
  },
  {
    id: 5,
    name: "Emma Watson",
    profilePic: null,
  },
  {
    id: 6,
    name: "Frank Miller",
    profilePic: null,
  },
];

export const dummyChats = [
  {
    id: 1,
    name: "Alice Johnson",
    profilePic: null, // Will use initials as fallback
    lastMessage: {
      id: 101,
      content: "Hey, are you free this weekend?",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      userId: 1,
    },
    unreadCount: 2,
    isPinned: true,
  },
  {
    id: 2,
    name: "Bob Smith",
    profilePic: null,
    lastMessage: {
      id: 102,
      content: "Thanks for the help earlier!",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      userId: 2,
    },
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 3,
    name: "Charlie Brown",
    profilePic: null,
    lastMessage: {
      id: 103,
      content: "See you tomorrow at the meeting",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      userId: 3,
    },
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 4,
    name: "Diana Prince",
    profilePic: null,
    lastMessage: {
      id: 104,
      content: "The project is looking great!",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      userId: 4,
    },
    unreadCount: 5,
    isPinned: true,
  },
  {
    id: 5,
    name: "Emma Watson",
    profilePic: null,
    lastMessage: {
      id: 105,
      content: "Could you review this document when you get a chance?",
      timestamp: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
      userId: 5,
    },
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 6,
    name: "Frank Miller",
    profilePic: null,
    lastMessage: {
      id: 106,
      content: "Sounds good to me!",
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
      userId: 6,
    },
    unreadCount: 0,
    isPinned: false,
  },
];

export const dummyMessages = [
  {
    id: 201,
    chatId: 1,
    content: "Hey! How's it going?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    userId: 1,
    isSent: false,
  },
  {
    id: 202,
    chatId: 1,
    content: "Hi! I'm doing great, thanks for asking. How about you?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 1 * 60 * 1000),
    userId: 2, // Current user
    isSent: true,
  },
  {
    id: 203,
    chatId: 1,
    content:
      "I'm good too! Just working on some projects. Are you free this weekend?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 2 * 60 * 1000),
    userId: 2,
    isSent: false,
  },
  {
    id: 204,
    chatId: 1,
    content: "Yeah, I should be free. What did you have in mind?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 3 * 60 * 1000),
    userId: 1,
    isSent: true,
  },
  {
    id: 205,
    chatId: 2,
    content:
      "I was thinking we could go for a hike or maybe check out that new restaurant downtown?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 5 * 60 * 1000),
    userId: 2,
    isSent: false,
  },
  {
    id: 206,
    chatId: 2,
    content:
      "Both sound great! Let's do the hike if the weather is nice, otherwise the restaurant works too.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 7 * 60 * 1000),
    userId: 1,
    isSent: true,
  },
  {
    id: 207,
    chatId: 2,
    content: "Perfect! I'll check the forecast and let you know.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 8 * 60 * 1000),
    userId: 2,
    isSent: false,
  },
];

export const currentUserId = "1";
