/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { DataTable } from "../common/DataTable";

export function EligibleUsersList() {
  const users = [
    { id: "1", name: "John Doe", email: "john@example.com", eligibility: "Eligible" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", eligibility: "Eligible" },
  ];

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Eligibility", accessor: "eligibility" },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold">Eligible Users</h3>
      <DataTable 
        data={users} 
        columns={columns as any} 
        totalCount={users.length}
        pageSize={10}
        currentPage={1}
        onPageChange={() => {}}
      />
    </div>
  );
}
