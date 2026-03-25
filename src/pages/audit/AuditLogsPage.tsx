/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  History, 
  AlertTriangle,
  FileText
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { DataTable, Column } from "../../components/common/DataTable";

export function AuditLogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const logs = [
    {
      id: "LOG-001",
      user: "admin@shield.gov.in",
      action: "System Configuration Update",
      module: "Settings",
      timestamp: "2024-03-22 11:45:12",
      ip: "192.168.1.105",
      status: "Success"
    },
    {
      id: "LOG-002",
      user: "worker1@shield.gov.in",
      action: "Case Approval",
      module: "Cases",
      timestamp: "2024-03-22 11:30:05",
      ip: "192.168.1.112",
      status: "Success"
    },
    {
      id: "LOG-003",
      user: "citizen@example.com",
      action: "Login Attempt",
      module: "Auth",
      timestamp: "2024-03-22 11:15:45",
      ip: "203.0.113.42",
      status: "Failed"
    },
    {
      id: "LOG-004",
      user: "manager@shield.gov.in",
      action: "Programme Created",
      module: "Programmes",
      timestamp: "2024-03-22 10:50:22",
      ip: "192.168.1.108",
      status: "Success"
    }
  ];

  const columns: Column<any>[] = [
    { header: "Timestamp", accessor: "timestamp", className: "text-xs font-mono" },
    { header: "User", accessor: "user", className: "text-sm" },
    { header: "Action", accessor: "action", className: "font-medium" },
    { 
      header: "Module", 
      accessor: (item) => <Badge variant="default">{item.module}</Badge> 
    },
    { header: "IP Address", accessor: "ip", className: "text-xs text-text-muted" },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={item.status === "Success" ? "success" : "danger"}>
          {item.status}
        </Badge>
      )
    },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Audit Logs</h1>
          <p className="text-text-muted mt-1">Monitor system activities and security events.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Logs
          </Button>
          <Button variant="outline" className="gap-2 text-error">
            <AlertTriangle className="w-4 h-4" />
            Security Alerts
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <DataTable 
            data={logs} 
            columns={columns} 
            actions={["view"]}
            onView={(item) => console.log("View log", item)}
            totalCount={100} // Mock total count
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            onSearch={setSearchQuery}
          />
        </CardContent>
      </Card>
    </div>
  );
}
