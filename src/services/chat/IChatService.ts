
import type { Message, ChatResponse } from '../../types/chat';

export interface IChatService {
  sendMessage(query: string): Promise<ChatResponse>;
  getHistory(limit?: number): Promise<Message[]>;
  clearHistory(): Promise<void>;
  resetSession(): void;
}
