/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuthStore } from '../store/authStore';

const PROGRAMME_URL = import.meta.env.VITE_PROGRAMME_URL || 'http://localhost:3004/api/v1';

export async function authFetch(path: string, options: RequestInit = {}) {
  const session = useAuthStore.getState().session;
  const headers = new Headers(options.headers);
  
  if (session?.access_token) {
    headers.set('Authorization', `Bearer ${session.access_token}`);
  }
  
  const response = await fetch(`${PROGRAMME_URL}${path}`, {
    ...options,
    headers,
  });
  
  if (response.status === 401) {
    useAuthStore.getState().logout();
    throw new Error('Unauthorized');
  }
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'An error occurred');
  }
  
  return response.json();
}
