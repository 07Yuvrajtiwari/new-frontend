/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { DataTable, Column } from "../../common/DataTable";
import { StatusBadge } from "../../ui/StatusBadge";

export default function Payments() {
  const payments = [
    { id: "pay1", family: "John Doe", amount: 500, status: "completed", date: "2024-03-01" },
    { id: "pay2", family: "Jane Smith", amount: 300, status: "pending", date: "2024-03-15" },
  ];

  const columns: Column<any>[] = [
    { header: "Payment ID", accessor: "id" },
    { header: "Family", accessor: "family" },
    { header: "Amount", accessor: (item) => `$${item.amount}`, sortKey: "amount" },
    { header: "Status", accessor: (item) => <StatusBadge status={item.status} />, sortKey: "status" },
    { header: "Date", accessor: "date" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Payments</h1>
      <DataTable 
        data={payments} 
        columns={columns} 
        totalCount={payments.length}
        currentPage={1}
        pageSize={10}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </div>
  );
}
