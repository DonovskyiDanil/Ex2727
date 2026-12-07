import React, { useState } from 'react';
import { MessageSquareText, Send, X } from 'lucide-react';
import { INITIAL_CHAT_MESSAGES } from '../data/howItWorksData';
import styles from './FloatingWidgets.module.sass';

const FloatingWidgets = ({ isChatOpen, onToggleChat, onCloseChat }) => {
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (event) => {
    event.preventDefault();
    const text = inputMessage.trim();
    if (!text) return;

    setChatMessages((messages) => [...messages, { sender: 'user', text }]);
    setInputMessage('');
    window.setTimeout(() => {
      setChatMessages((messages) => [
        ...messages,
        {
          sender: 'bot',
          text: 'Thanks for sharing. A member of the team can help you choose a useful next step.',
        },
      ]);
    }, 500);
  };

  return (
    <div className={styles.chatWidgetWrap}>
      {isChatOpen && (
        <section className={styles.chatWindow} aria-label="OpenBrief chat">
          <div className={styles.chatHeader}>
            <div>
              <div className={styles.chatTitle}>OpenBrief team</div>
              <div className={styles.chatSub}>Here to help you get started</div>
            </div>
            <button
              type="button"
              onClick={onCloseChat}
              className={styles.chatClose}
              aria-label="Close chat"
            >
              <X size={17} />
            </button>
          </div>

          <div className={styles.chatBody} aria-live="polite">
            {chatMessages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={
                  message.sender === 'user'
                    ? styles.chatRowUser
                    : styles.chatRowBot
                }
              >
                <div
                  className={
                    message.sender === 'user'
                      ? styles.chatBubbleUser
                      : styles.chatBubbleBot
                  }
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className={styles.chatForm}>
            <input
              type="text"
              value={inputMessage}
              onChange={(event) => setInputMessage(event.target.value)}
              placeholder="Write a message..."
              className={styles.chatInput}
              aria-label="Message"
            />
            <button
              type="submit"
              className={styles.chatSendBtn}
              aria-label="Send message"
            >
              <Send size={14} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={onToggleChat}
        aria-label="Open support chat"
        className={styles.chatLauncher}
      >
        <MessageSquareText size={20} aria-hidden="true" />
      </button>
    </div>
  );
};

export default FloatingWidgets;
