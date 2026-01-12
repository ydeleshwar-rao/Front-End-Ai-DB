export interface ISessionManager {
  getSessionId(): string;
  resetSession(): string;
}
