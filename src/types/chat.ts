
export type Role = 'user' | 'assistant';

export interface Message {
  role: Role;
  content: string;
  timestamp: number;
  source?: 'cache' | 'model';
  context_items?: number;
}

export interface ChatResponse {
  answer: string;
  source: 'cache' | 'model';
  context_items?: number;
}
