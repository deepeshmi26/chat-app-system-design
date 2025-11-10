import "./ChatBox.css";
import { currentUserId } from "../../../data/dummyData";

//Get a list of messages as prop and render each message one after another.
const ChatBox = ({ messages }) => {
    const selfUserId = currentUserId;
  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const formatDateDivider = (timestamp, prevTimestamp, isFirst) => {
    const msgDate = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    // Always show date divider for first message
    if (isFirst) {
      if (msgDate.toDateString() === today.toDateString()) {
        return "Today";
      } else if (msgDate.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
      } else {
        return msgDate.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
      }
    }
    
    // For subsequent messages, only show if date changed
    if (!prevTimestamp) return null;
    
    const prevDate = new Date(prevTimestamp);
    
    if (msgDate.toDateString() !== prevDate.toDateString()) {
      if (msgDate.toDateString() === today.toDateString()) {
        return "Today";
      } else if (msgDate.toDateString() === yesterday.toDateString()) {
        return "Yesterday";
      } else {
        return msgDate.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        });
      }
    }
    return null;
  };

  return (
    <div className="chat-box">
      {messages.length === 0 ? (
        <div className="chat-box-empty">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((message, index) => {
          const dateDivider = formatDateDivider(
            message.timestamp, 
            index > 0 ? messages[index - 1].timestamp : null,
            index === 0
          );
          
          return (
            <div key={message.id}>
              {dateDivider && (
                <div className="chat-box-date-divider">
                  <span>{dateDivider}</span>
                </div>
              )}
              <div className={`chat-message ${message.userId === selfUserId ? 'chat-message-sent' : 'chat-message-received'}`}>
                <div className="chat-message-bubble">
                  <p className="chat-message-content">{message.content}</p>
                  <div className="chat-message-bubble-footer">
                    <span className="chat-message-time">{formatMessageTime(message.timestamp)}</span>
                    {message.userId === selfUserId && (
                      <span className="chat-message-status">✓✓</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ChatBox;