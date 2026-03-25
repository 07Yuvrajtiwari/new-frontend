/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mock service for Admin module
export const adminService = {
  getAdminStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      totalUsers: 1250,
      activeSessions: 45,
      systemHealth: "good",
      pendingTasks: 12
    };
  },

  getUsers: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { id: "u1", name: "Admin User", role: "SuperAdmin", status: "active" },
      { id: "u2", name: "Citizen User", role: "Citizen", status: "active" },
    ];
  }
};
