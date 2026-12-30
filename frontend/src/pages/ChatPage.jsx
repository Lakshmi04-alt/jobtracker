import { useState, useRef, useEffect } from 'react';
import { sendMessage } from '../services/chatService';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m your job search assistant 🤖 Ask me anything about job hunting, resumes, interviews, or how to use this app.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { from: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const reply = await sendMessage(text);
      setMessages((prev) => [...prev, { from: 'bot', text: reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { from: 'bot', text: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>🤖 AI Job Assistant</h2>
      <p style={styles.sub}>Powered by Gemini AI</p>

      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.bubble,
              ...(msg.from === 'user' ? styles.userBubble : styles.botBubble),
            }}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div style={{ ...styles.bubble, ...styles.botBubble, fontStyle: 'italic', opacity: 0.7 }}>
            Thinking...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={styles.inputRow}>
        <textarea
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask something... (Enter to send)"
          rows={2}
        />
        <button
          style={{ ...styles.sendBtn, opacity: loading ? 0.6 : 1 }}
          onClick={handleSend}
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: '720px',
    margin: '32px auto',
    padding: '0 16px',
    fontFamily: 'sans-serif',
  },
  heading: {
    fontSize: '1.6rem',
    color: '#1e293b',
    marginBottom: '4px',
  },
  sub: {
    color: '#64748b',
    marginBottom: '20px',
    fontSize: '0.9rem',
  },
  chatBox: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '16px',
    height: '420px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '12px',
  },
  bubble: {
    maxWidth: '75%',
    padding: '10px 14px',
    borderRadius: '12px',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    whiteSpace: 'pre-wrap',
  },
  userBubble: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    alignSelf: 'flex-end',
    borderBottomRightRadius: '2px',
  },
  botBubble: {
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: '2px',
  },
  inputRow: {
    display: 'flex',
    gap: '10px',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    resize: 'none',
    fontFamily: 'sans-serif',
  },
  sendBtn: {
    padding: '10px 20px',
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '0.95rem',
    height: '56px',
  },
};
