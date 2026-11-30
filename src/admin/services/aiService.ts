import adminApiClient from './adminApiClient';
import type { AIAssistRequest, ApiResponse } from '../types/admin';

export const aiService = {
  async assist(request: AIAssistRequest): Promise<string> {
    const res = await adminApiClient.post<ApiResponse<{ result: string }>>('/ai/assist', request);
    return res.data.data.result;
  },
};
