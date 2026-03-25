/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const IAM_URL = import.meta.env.VITE_IAM_URL || '/iam/api/v1';

const iamApi = axios.create({
  baseURL: IAM_URL,
});

iamApi.interceptors.request.use((config) => {
  const session = useAuthStore.getState().session;
  if (session?.access_token) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }
  return config;
});

iamApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default iamApi;
