import type  { ISessionManager } from '../session/ISessionManager';

export class LocalStorageSessionManager implements ISessionManager {
  private readonly key = 'chatSessionId';

  getSessionId(): string {
    let sessionId = localStorage.getItem(this.key);

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      localStorage.setItem(this.key, sessionId);
    }

    return sessionId;
  }

  resetSession(): string {
    const newSessionId = crypto.randomUUID();
    localStorage.setItem(this.key, newSessionId);
    return newSessionId;
  }
}
