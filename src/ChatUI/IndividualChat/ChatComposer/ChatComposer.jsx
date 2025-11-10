import "./ChatComposer.css";

const ChatComposer = ({ onSendMessage, onDraftChange }) => {
  return (
    <div className="chat-composer">
      <div className="chat-composer-input-wrapper">
        <button className="chat-composer-action-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z" fill="currentColor"/>
          </svg>
        </button>
        <div className="chat-composer-input-container">
          <input 
            type="text" 
            className="chat-composer-input"
            placeholder="Type a message"
            onChange={onDraftChange}
          />
        </div>
        <button className="chat-composer-action-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 14c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm8.1-1H22c0 5.18-3.95 9.45-9 9.95v2.02c6.05-.5 10-4.76 10-9.97h-1.9zM12 19.93c-3.94-.49-7-3.86-7-7.93 0-.62.08-1.21.21-1.79L2.05 13c-.05.5-.05 1-.05 1 0 5.52 4.47 10 9.99 10 .59 0 1.19-.06 1.79-.14l-1.87-2.93zm-1.64-3.98c.17-.01.33-.02.5-.02 2.2 0 4.17.89 5.61 2.3-.38-.78-.97-1.45-1.71-1.93-.24-.14-.5-.25-.77-.33 0-.01-.01-.01-.01-.02l-2.58-4.03c-.42.72-.68 1.52-.7 2.37l-.02.01c-.44.04-.88.11-1.29.21z" fill="currentColor"/>
          </svg>
        </button>
        <button className="chat-composer-send-btn" onClick={onSendMessage}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ChatComposer;