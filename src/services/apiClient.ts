import axios from 'axios';
import { userManager } from '../auth/userManager';
import { decodeApiResponse, encryptRequestData } from '../lib/crypto';
import { env } from '../config/env';
import { API_HEADERS } from '../constants/api';

const apiClient = axios.create({
  baseURL: env.api.baseUrl,
});

// Encrypt outgoing request body
apiClient.interceptors.request.use(async (config) => {
  const user = await userManager.getUser();

  if (user?.access_token) {
    config.headers.Authorization = user.access_token;
    config.headers.key = API_HEADERS.key;
    config.headers.pass_key = API_HEADERS.pass_key;
  }

  if (config.data) {
    config.data = {
      RequestData: encryptRequestData(config.data),
    };
  }

  return config;
});

// Decrypt incoming response
apiClient.interceptors.response.use((response) => {
  response.data = decodeApiResponse(response.data);
  console.log('res: ', response.data);
  return response;
});

export default apiClient;
