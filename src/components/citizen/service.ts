/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mock service for Citizen module
export const citizenService = {
  getDashboardData: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      familyStatus: "verified",
      enrolledProgrammes: 2,
      pendingGrievances: 1,
      recentDocuments: 3
    };
  },

  getGrievances: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { id: "g1", subject: "Payment Delay", status: "open", date: "2024-03-20" },
      { id: "g2", subject: "Document Verification", status: "closed", date: "2024-03-15" },
    ];
  }
};
