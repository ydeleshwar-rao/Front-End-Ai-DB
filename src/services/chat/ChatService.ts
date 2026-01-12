import type { IHttpClient } from '../client/IHttpClient';
import type { ISessionManager } from '../session/ISessionManager';
import type { IChatService } from './IChatService';
import type { ChatResponse, Message } from '../../types/chat';

const API_URL = import.meta.env.VITE_API_BASE_URL as string;

export class ChatService implements IChatService {
  private readonly http: IHttpClient;
  private readonly sessionManager: ISessionManager;

  constructor(http: IHttpClient, sessionManager: ISessionManager) {
    this.http = http;
    this.sessionManager = sessionManager;
  }

  async sendMessage(query: string): Promise<ChatResponse> {
    const sessionId = this.sessionManager.getSessionId();

    return this.http.post<ChatResponse>(`${API_URL}/chat`, {
      query,
      sessionId,
    });
  }

  async getHistory(limit = 20): Promise<Message[]> {
    const sessionId = this.sessionManager.getSessionId();

    return this.http.get<Message[]>(
      `${API_URL}/history/${sessionId}?limit=${limit}`
    );
  }

  async clearHistory(): Promise<void> {
    const sessionId = this.sessionManager.getSessionId();
    await this.http.delete(`${API_URL}/history/${sessionId}`);
  }

  resetSession(): void {
    this.sessionManager.resetSession();
  }
}
