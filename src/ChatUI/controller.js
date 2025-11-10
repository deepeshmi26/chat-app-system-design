import { getAll, get, getMany } from "../indexDBWrapper";

export const getChats = async () => {
  try {
    const chats = await getAll("chats");

    const lastMessages = await Promise.all(
      chats.map(async (chat) => {
        return getMessages(chat.id).then((messages) => {
          return messages[0];
        });
      })
    );

    // Enrich messages with user info from userId
    const lastMessagesWithUser = await Promise.all(
      lastMessages.map(async (message) => {
        if (!message) return null;
        try {
          const user = await get("users", String(message.userId));
          return {
            ...message,
            userName: user?.name ?? "Unknown",
            userProfilePic: user?.profilePic ?? null,
          };
        } catch (_e) {
          return {
            ...message,
            userName: "Unknown",
            userProfilePic: null,
          };
        }
      })
    );

    return chats.map((chat, index) => {
      const lastMessage = lastMessagesWithUser[index];
      return {
        ...chat,
        lastMessage,
        name: lastMessage?.userName ?? chat.name,
        profilePic: lastMessage?.userProfilePic ?? chat.profilePic,
      };
    });
  } catch (error) {
    console.error("Error getting chat list:", error);
    return [];
  }
};

export const getUsers = async () => {
  try {
    const users = await getAll("users");
    return users;
  } catch (error) {
    console.error("Error getting users:", error);
    return [];
  }
};

/* Start of Selection */
export const getMessages = async (chatId) => {
  try {
    const messages = await getAll("messages");
    const userIds = [...new Set(messages.map((message) => message.userId))];
    const users = await getMany("users", userIds);
    const enrichedMessages = await Promise.all(
      messages
        .filter((message) => message?.chatId === chatId)
        .map(async (message) => ({
          ...message,
          user: users.find((user) => user?.id === String(message.userId)),
        }))
    );
    return enrichedMessages.sort((a, b) => b.timestamp - a.timestamp);
  } catch (error) {
    console.error("Error getting messages:", error);
    return [];
  }
};
/* End of Selection */
