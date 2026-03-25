/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mock service for Programme module
export const programmeService = {
  getProgrammes: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { id: "p1", name: "Social Safety Net", status: "active", budget: 1000000 },
      { id: "p2", name: "Education Support", status: "active", budget: 500000 },
    ];
  },

  getProgrammeById: async (id: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      id,
      name: "Social Safety Net",
      description: "A programme to support vulnerable families.",
      status: "active",
      budget: 1000000,
      startDate: "2024-01-01",
      endDate: "2024-12-31",
    };
  },

  updateProgramme: async (id: string, data: any) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { id, ...data };
  }
};
