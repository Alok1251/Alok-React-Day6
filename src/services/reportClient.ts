import axios from 'axios';
import { userManager } from '../auth/userManager';

import { env } from '../config/env';

const reportClient = axios.create({
  baseURL: env.api.reportBaseUrl,
});

reportClient.interceptors.request.use(async (config) => {
  const user = await userManager.getUser();
  if (user?.access_token) {
    config.headers.Authorization = user.access_token;
  }
  return config;
});

export default reportClient;
