/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Mock service for Family module
export const familyService = {
  getFamilies: async () => {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { uuid: "f1", head_name: "John Doe", members_count: 4, status: "verified", district: "Gandhinagar" },
      { uuid: "f2", head_name: "Jane Smith", members_count: 3, status: "pending", district: "Ahmedabad" },
    ];
  },

  getFamilyById: async (id: string) => {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      uuid: id,
      head_first_name: "John",
      head_last_name: "Doe",
      head_national_id: "12345678901234",
      phone: "9876543210",
      email: "john@example.com",
      household_size: 4,
      address_line_1: "123 Main St",
      district: "Gandhinagar",
      status: "verified",
      members: [
        { first_name: "John", last_name: "Doe", relationship: "head", age: 45 },
        { first_name: "Mary", last_name: "Doe", relationship: "spouse", age: 42 },
      ]
    };
  },

  updateFamily: async (id: string, data: any) => {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data };
  },

  createFamily: async (data: any) => {
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, data: { ...data, uuid: `f${Math.floor(Math.random() * 1000)}` } };
  },
  
  deleteFamily: async (id: string, reason: string) => {
    // Mock API call
    console.log(`Deleting family ${id} for reason: ${reason}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true };
  }
};
