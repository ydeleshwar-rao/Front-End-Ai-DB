import axios from 'axios';
import type  { IHttpClient } from '../client/IHttpClient';

export class AxiosHttpClient implements IHttpClient {
  async get<T>(url: string): Promise<T> {
    const res = await axios.get(url);
    return res.data;
  }

  async post<T>(url: string, body: unknown): Promise<T> {
    const res = await axios.post(url, body);
    return res.data;
  }

  async delete<T>(url: string): Promise<T> {
    const res = await axios.delete(url);
    return res.data;
  }
}
