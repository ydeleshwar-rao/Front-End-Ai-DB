import type { Message } from '../types/chat';

interface Props {
  messages: Message[];
  input: string;
  loading: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  onInputChange: (val: string) => void;
  onSend: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  onNewSession: () => void;
  onClearHistory: () => void;
}

export function ChatView({
  messages,
  input,
  loading,
  messagesEndRef,
  onInputChange,
  onSend,
  onKeyPress,
  onNewSession,
  onClearHistory,
}: Props) {
  return (
    <div className="app">
      <div className="header">
        <h1>AI Assistant</h1>
        <div className="header-buttons">
          <button onClick={onNewSession} className="btn-new">
            New Session
          </button>
          <button onClick={onClearHistory} className="btn-clear">
            Clear History
          </button>
        </div>
      </div>

      <div className="messages">
        {messages.length === 0 && (
          <div className="empty-state">
            <p>No messages yet. Start a conversation!</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            <div className="message-content">
              <p>{msg.content}</p>

              {msg.role === 'assistant' && msg.source && (
                <div className="message-meta">
                  {msg.source === 'cache' ? '⚡ From cache' : '🤖 Generated'}
                  {msg.context_items && ` • ${msg.context_items} items used`}
                </div>
              )}

              <div className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message assistant">
            <div className="message-content">
              <div className="loading">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="input-area">
        <textarea
          value={input}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder="Type your message... (Press Enter to send)"
          rows={3}
          disabled={loading}
        />
        <button
          onClick={onSend}
          disabled={loading || !input.trim()}
          className="btn-send"
        >
          Send
        </button>
      </div>
    </div>
  );
}
