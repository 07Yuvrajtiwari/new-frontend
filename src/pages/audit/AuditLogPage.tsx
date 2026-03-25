/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Clock, Search, Filter, Download } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { DataTable, Column } from "../../components/common/DataTable";

export function AuditLogPage() {
  const columns: Column<any>[] = [
    { header: "Timestamp", accessor: "timestamp" },
    { header: "User", accessor: "user" },
    { header: "Action", accessor: "action" },
    { header: "Resource", accessor: "resource" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">System Audit Log</h1>
          <p className="text-text-muted">Detailed log of system-wide activities</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export Logs
        </Button>
      </div>

      <Card className="p-4 flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input 
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Search logs..."
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </Card>

      <div className="rounded-xl border border-border bg-white overflow-hidden">
        <DataTable 
          data={[]} 
          columns={columns} 
          actions={["view"]}
          onView={(item) => console.log("View", item)}
          totalCount={0}
          pageSize={10}
          currentPage={1}
          onPageChange={() => {}}
        />
      </div>
    </div>
  );
}
