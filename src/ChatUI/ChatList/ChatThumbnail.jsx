import "./ChatThumbnail.css";

const ChatThumbnail = ({ chat }) => {
  const { profilePic, name, lastMessage, unreadCount, isPinned, lastMessageId, lastMessageText, lastMessageTimestamp } = chat;
  const displayName = name || "Unknown";
  
  // Get initials from profile name
  const getInitials = (text) => {
    if (!text || typeof text !== "string") return "?";
    return text
      .split(" ")
      .filter(Boolean)
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    const now = new Date();
    const msgTime = new Date(timestamp);
    const diffMs = now - msgTime;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "now";
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays < 7) return `${diffDays}d`;
    
    return msgTime.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const previewContent = (lastMessage && lastMessage.content) || lastMessageText || "";
  const previewTime = (lastMessage && lastMessage.timestamp) || lastMessageTimestamp;

  return (
    <div className="chat-thumbnail">
      <div className="chat-thumbnail-avatar">
        {profilePic ? (
          <img src={profilePic} alt={displayName} />
        ) : (
          <span>{getInitials(displayName)}</span>
        )}
      </div>
      <div className="chat-thumbnail-content">
        <div className="chat-thumbnail-header">
          <h3 className="chat-thumbnail-name">
            {displayName}
            {isPinned && <span className="chat-thumbnail-pin">📍</span>}
          </h3>
          {previewTime && (
            <span className="chat-thumbnail-time">{formatTime(previewTime)}</span>
          )}
        </div>
        <div className="chat-thumbnail-footer">
          <p className="chat-thumbnail-message">{previewContent}</p>
          {unreadCount > 0 && (
            <span className="chat-thumbnail-badge">{unreadCount}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatThumbnail;