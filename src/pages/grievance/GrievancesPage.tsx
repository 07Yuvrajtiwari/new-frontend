/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  MessageSquare, 
  Plus, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ArrowRight,
  Filter
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { DataTable, Column } from "../../components/common/DataTable";

export function GrievancesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const grievances = [
    {
      id: "GRV-2024-001",
      subject: "Grant Payment Delayed",
      category: "Payments",
      status: "In Progress",
      date: "2024-03-18",
      priority: "High"
    },
    {
      id: "GRV-2024-002",
      subject: "Document Verification Issue",
      category: "Registration",
      status: "Resolved",
      date: "2024-02-25",
      priority: "Medium"
    },
    {
      id: "GRV-2024-003",
      subject: "Incorrect Family Member Details",
      category: "Profile",
      status: "Closed",
      date: "2024-01-15",
      priority: "Low"
    }
  ];

  const columns: Column<any>[] = [
    { header: "ID", accessor: "id", className: "font-mono text-xs" },
    { header: "Subject", accessor: "subject", className: "font-medium" },
    { header: "Category", accessor: "category" },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={
          item.status === "Resolved" ? "success" : 
          item.status === "In Progress" ? "warning" : "default"
        }>
          {item.status}
        </Badge>
      )
    },
    { header: "Date", accessor: "date", className: "text-sm text-text-muted" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grievance Redressal</h1>
          <p className="text-text-muted mt-1">Report issues or track status of your existing complaints.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Grievance
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Support Channels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-surface border border-border">
              <p className="text-sm font-semibold">Helpline</p>
              <p className="text-lg font-bold text-primary">1800-123-4567</p>
              <p className="text-xs text-text-muted mt-1">Mon-Sat, 9 AM - 6 PM</p>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-border">
              <p className="text-sm font-semibold">Email Support</p>
              <p className="text-sm font-medium text-primary">support@shield.gov.in</p>
              <p className="text-xs text-text-muted mt-1">Response within 24-48 hours</p>
            </div>
            <Button variant="outline" className="w-full gap-2">
              <MessageSquare className="w-4 h-4" />
              Live Chat
            </Button>
          </CardContent>
        </Card>

        <div className="md:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Grievances</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable 
                data={grievances} 
                columns={columns} 
                actions={["view"]}
                onView={(item) => console.log("View grievance", item.id)}
                totalCount={grievances.length}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
                onSearch={setSearchQuery}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
