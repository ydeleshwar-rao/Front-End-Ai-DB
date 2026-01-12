import { ChatService } from './ChatService';
import { AxiosHttpClient } from '../client/AxiosHttpClient';
import { LocalStorageSessionManager } from '../session/LocalStorageSessionManager';

const httpClient = new AxiosHttpClient();
const sessionManager = new LocalStorageSessionManager();

export const chatService = new ChatService(
  httpClient,
  sessionManager
);
