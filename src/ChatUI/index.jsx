//The chat ui should show chatlist and IndividualChat next to each other. 
import { useEffect, useRef, useState } from "react";
import { seedData } from "../indexDBWrapper";
import ChatList from "./ChatList";
import { connect as connectWs, subscribe as subscribeWs } from "../ws/singleton";
import { getChats } from "./controller";
import "./index.css";
import IndividualChat from "./IndividualChat";
import { useWebSocket } from "./ChatList/websocketHook";
const publish = (eventName, data) => {
  if (subscriptions[eventName]) {
    subscriptions[eventName].forEach(callback => callback(data));
  }
}

const subscriptions = {} //eventname => callbacksArray

const subscribe = (eventName, callback) => {
  if (!subscriptions[eventName]) {
    subscriptions[eventName] = [];
  }
  subscriptions[eventName].push(callback);
  return () => {
    subscriptions[eventName] = subscriptions[eventName].filter(cb => cb !== callback);
  }
}

const ChatUI = () => {
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [chats, setChats] = useState([]);
  const unsubscribeRef = useRef(null);
  const [lastMessage, setLastMessage] = useState(null);
  useWebSocket("ws://localhost:4000/ws", {
    "new_message": (message) => {
      
      setLastMessage(message);
    }
  }); 
  
  useEffect(() => {
    (async () => {
      try {
        //seed data into index db to create some mock data
        await seedData();
      } catch (_e) {
        // ignore seeding errors if already seeded
      }
      const list = await getChats();
      setChats(list);
    })();
  }, []);

  // Single WebSocket instance across app
  useEffect(() => {
    connectWs();
    unsubscribeRef.current = subscribeWs((data) => {
      publish("newMessage", data);
      if (data?.type === "chat_message" && data?.payload) {
        getChats().then(setChats).catch(() => {});
      }
    });
    return () => {
      if (unsubscribeRef.current) unsubscribeRef.current();
    };
  }, []);
  return (
    <div className="chat-ui">
      <div className="chat-list-container">
        <ChatList chats={chats} onSelectChat={setSelectedChatId} />
      </div>
      <div className="individual-chat-container">
        {selectedChatId === null && <div className="no-chat-selected">
          <h1>No chat selected.</h1>
          <h3>Select a chat to start messaging.</h3>
        </div>}
        {selectedChatId &&
        <IndividualChat 
          chatId={selectedChatId}
          chatInfo={chats.find(chat => chat.id === selectedChatId)}
        />}
      </div>
    </div>
  );
};

export default ChatUI;
