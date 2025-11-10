
import { useState, useEffect } from "react";
import ChatBox from "./ChatBox/ChatBox";
import ChatComposer from "./ChatComposer/ChatComposer";
import { getMessages } from "../controller";
import "./index.css";

const getInitials = (name) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map(n => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};
const IndividualChat = ({  chatInfo, chatId }) => {
  const [messages, setMessages] = useState([]);
  useEffect(() => {
    getMessages(chatId).then((messages) => {
      setMessages(messages);
    });
  }, [chatId]);

  return (
    <div className="individual-chat">
      <div className="individual-chat-header">
        <div className="individual-chat-header-left">
          <div className="individual-chat-avatar">
            {chatInfo?.profilePic ? (
              <img src={chatInfo.profilePic} alt={chatInfo.name} />
            ) : (
              <span>{getInitials(chatInfo?.name)}</span>
            )}
          </div>
          <div className="individual-chat-info">
            <h3 className="individual-chat-name">{chatInfo?.name || "Chat"}</h3>
            <p className="individual-chat-status">online</p>
          </div>
        </div>
        <div className="individual-chat-header-actions">
          <button className="individual-chat-action-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
            </svg>
          </button>
          <button className="individual-chat-action-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15.5 1h-7C6.57 1 5 2.57 5 4.5v15c0 1.93 1.57 3.5 3.5 3.5h7c1.93 0 3.5-1.57 3.5-3.5v-15C19 2.57 17.43 1 15.5 1zm-4 21c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5-4H7V4h9v14z" fill="currentColor"/>
            </svg>
          </button>
          <button className="individual-chat-action-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
      <ChatBox messages={messages} />
      <ChatComposer onSendMessage={() => {}} onDraftChange={() => {}} />
    </div>
  );
};

export default IndividualChat;
