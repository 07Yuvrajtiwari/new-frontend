/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AuthSession, DbFamily, DbFamilyMember } from '../types';

interface AuthState {
  isAuthenticated: boolean;
  session: AuthSession | null;
  familyDetails: DbFamily | null;
  headMember: DbFamilyMember | null;
  user: { familyUUID: string; family_id: string; name: string; user_id: string } | null;

  login: (session: AuthSession) => void;
  logout: () => void;
  setFamilyDetails: (details: DbFamily | null) => void;
  setHeadMember: (member: DbFamilyMember | null) => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      session: null,
      familyDetails: null,
      headMember: null,
      user: null,

      login: (session) => set({ 
        isAuthenticated: true, 
        session,
        user: session.user_id ? {
          user_id: session.user_id,
          name: session.email.split('@')[0],
          familyUUID: session.familyUUID || '',
          family_id: session.family_id || ''
        } : null
      }),

      logout: () => {
        set({ isAuthenticated: false, session: null, familyDetails: null, headMember: null, user: null });
        localStorage.removeItem('shield-auth-storage');
      },

      setFamilyDetails: (familyDetails) => set({ familyDetails }),
      setHeadMember: (headMember) => set({ headMember }),

      hasPermission: (permission) => {
        const { session } = get();
        if (!session) return false;
        if (session.roles.includes('SuperAdmin')) return true;
        return session.permissions.includes(permission);
      },

      hasRole: (role) => {
        const { session } = get();
        if (!session) return false;
        return session.roles.includes(role);
      },
    }),
    {
      name: 'shield-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Cross-tab sync
const broadcast = new BroadcastChannel('shield-auth');
broadcast.onmessage = (event) => {
  if (event.data === 'logout') {
    useAuthStore.getState().logout();
  }
};

window.addEventListener('storage', (event) => {
  if (event.key === 'shield-auth-storage' && !event.newValue) {
    useAuthStore.getState().logout();
  }
});
