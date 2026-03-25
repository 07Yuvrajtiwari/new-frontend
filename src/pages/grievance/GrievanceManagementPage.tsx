/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  ClipboardList, 
  Search, 
  Filter, 
  MoreVertical, 
  MessageSquare, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  User,
  ArrowRight
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { DataTable, Column } from "../../components/common/DataTable";
import { Modal } from "../../components/ui/Modal";
import { useToastStore } from "../../components/ui/Toast";

export function GrievanceManagementPage() {
  const { addToast } = useToastStore();
  const [selectedGrievance, setSelectedGrievance] = React.useState<any>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const grievances = [
    {
      id: "GRV-2024-001",
      citizen: "Yash Tiwari",
      subject: "Pension Payment Delayed",
      category: "Payment",
      priority: "High",
      status: "Open",
      date: "2024-03-20"
    },
    {
      id: "GRV-2024-002",
      citizen: "Priya Sharma",
      subject: "Incorrect Family Details",
      category: "Data Correction",
      priority: "Medium",
      status: "In Progress",
      date: "2024-03-21"
    },
    {
      id: "GRV-2024-003",
      citizen: "Rahul Verma",
      subject: "Document Rejection Query",
      category: "General",
      priority: "Low",
      status: "Resolved",
      date: "2024-03-18"
    }
  ];

  const columns: Column<any>[] = [
    { header: "Grievance ID", accessor: "id", className: "font-mono text-xs font-bold" },
    { 
      header: "Citizen", 
      accessor: (item) => (
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-text-muted" />
          <span className="text-sm font-medium">{item.citizen}</span>
        </div>
      )
    },
    { header: "Subject", accessor: "subject", className: "max-w-xs truncate text-sm" },
    { 
      header: "Priority", 
      accessor: (item) => (
        <Badge variant={
          item.priority === "High" ? "danger" : 
          item.priority === "Medium" ? "warning" : "info"
        }>
          {item.priority}
        </Badge>
      )
    },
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
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Grievance Management</h1>
          <p className="text-text-muted mt-1">Review and resolve citizen complaints and appeals.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-blue-50">
            <ClipboardList className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Total Received</p>
            <p className="text-xl font-bold">1,240</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-amber-50">
            <Clock className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Pending</p>
            <p className="text-xl font-bold">156</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-emerald-50">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Resolved</p>
            <p className="text-xl font-bold">1,068</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-red-50">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Escalated</p>
            <p className="text-xl font-bold">16</p>
          </div>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <DataTable 
            data={grievances} 
            columns={columns} 
            actions={["view"]}
            onView={(item) => {
              setSelectedGrievance(item);
              setIsModalOpen(true);
            }}
            totalCount={1240}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            onSearch={(query) => console.log("Searching for:", query)}
          />
        </CardContent>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Process Grievance: ${selectedGrievance?.id}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button 
              onClick={() => {
                setIsSubmitting(true);
                setTimeout(() => {
                  setIsSubmitting(false);
                  setIsModalOpen(false);
                  addToast("Grievance status updated", "success");
                }, 1000);
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Updating..." : "Update Status"}
            </Button>
          </>
        }
      >
        {selectedGrievance && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-50 border border-border space-y-2">
              <p className="text-xs text-text-muted uppercase font-semibold">Citizen Description</p>
              <p className="text-sm italic text-text">
                "I have not received my monthly pension for the last two months. I have visited the local office twice but no resolution was provided. Please look into this urgently."
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Assign to Department</label>
                <select className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all">
                  <option>Finance & Payments</option>
                  <option>Data Verification</option>
                  <option>Social Welfare Board</option>
                  <option>Local Administration</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Update Status</label>
                <select className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all">
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                  <option>Escalated</option>
                  <option>Closed</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Official Response</label>
                <textarea 
                  className="w-full h-24 rounded-xl border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none"
                  placeholder="Type the official response to the citizen..."
                />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
