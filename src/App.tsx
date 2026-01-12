import { useState, useEffect, useRef } from 'react';
import type { Message } from './types/chat';
import './App.css';
import { chatService } from './services/chat/chatServiceInstance';
import { ChatView } from './components/ChatView';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadHistory = async () => {
    try {
      const history = await chatService.getHistory();
      setMessages(Array.isArray(history) ? history : []);
    } catch {
      setMessages([]);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response: any = await chatService.sendMessage(input);
      const data = response.data || response;

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.answer,
        timestamp: Date.now(),
        source: data.source,
        context_items: data.context_items,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, something went wrong.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm('Clear chat history?')) {
      await chatService.clearHistory();
      setMessages([]);
    }
  };

  const handleNewSession = () => {
    if (window.confirm('Start new session?')) {
      chatService.resetSession();
      setMessages([]);
    }
  };

  return (
    <ChatView
      messages={messages}
      input={input}
      loading={loading}
      messagesEndRef={messagesEndRef}
      onInputChange={setInput}
      onSend={handleSend}
      onKeyPress={handleKeyPress}
      onNewSession={handleNewSession}
      onClearHistory={handleClearHistory}
    />
  );
}

export default App;
