/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { 
  Briefcase, 
  Calendar, 
  User, 
  Users, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Filter
} from "lucide-react";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { FilterBar } from "../../components/common/FilterBar";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { DataTable, Column } from "../../components/common/DataTable";
import { useAuthStore } from "../../store/authStore";
import { Case, CaseStatus } from "../../types/case";
import { cn } from "../../lib/utils";

// Mock data for cases
const MOCK_CASES: Case[] = [
  {
    uuid: "case-001",
    case_number: "CASE-2024-001",
    programme_id: "prog-001",
    programme_name: "Universal Basic Income",
    subject_type: "family",
    subject_id: "fam-001",
    subject_name: "The Smith Family",
    origin_type: "ENROLLMENT",
    assigned_worker_id: "worker-123",
    status: "IN_PROGRESS",
    priority: "HIGH",
    remarks: "Initial assessment pending",
    due_date: "2024-03-25T10:00:00Z",
    completed_at: null,
    created_at: "2024-03-20T09:00:00Z",
    created_by: "system",
    updated_at: "2024-03-21T14:30:00Z",
    updated_by: "worker-123"
  },
  {
    uuid: "case-002",
    case_number: "CASE-2024-002",
    programme_id: "prog-002",
    programme_name: "Elderly Care Support",
    subject_type: "member",
    subject_id: "mem-001",
    subject_name: "John Doe",
    origin_type: "VERIFICATION",
    assigned_worker_id: "worker-123",
    status: "COMPLETED",
    priority: "MEDIUM",
    remarks: "Verification successful",
    due_date: "2024-03-22T17:00:00Z",
    completed_at: "2024-03-22T15:45:00Z",
    created_at: "2024-03-18T11:20:00Z",
    created_by: "system",
    updated_at: "2024-03-22T15:45:00Z",
    updated_by: "worker-123"
  },
  {
    uuid: "case-003",
    case_number: "CASE-2024-003",
    programme_id: "prog-003",
    programme_name: "Disability Grant",
    subject_type: "family",
    subject_id: "fam-002",
    subject_name: "The Johnson Family",
    origin_type: "GRIEVANCE",
    assigned_worker_id: "worker-123",
    status: "OVERDUE",
    priority: "URGENT",
    remarks: "Urgent review required",
    due_date: "2024-03-15T09:00:00Z",
    completed_at: null,
    created_at: "2024-03-10T08:00:00Z",
    created_by: "system",
    updated_at: "2024-03-12T11:00:00Z",
    updated_by: "worker-123"
  },
  {
    uuid: "case-004",
    case_number: "CASE-2024-004",
    programme_id: "prog-001",
    programme_name: "Universal Basic Income",
    subject_type: "member",
    subject_id: "mem-002",
    subject_name: "Jane Smith",
    origin_type: "UPDATE",
    assigned_worker_id: "worker-123",
    status: "OPEN",
    priority: "LOW",
    remarks: "Address update request",
    due_date: "2024-03-30T12:00:00Z",
    completed_at: null,
    created_at: "2024-03-22T16:00:00Z",
    created_by: "system",
    updated_at: "2024-03-22T16:00:00Z",
    updated_by: null
  }
];

export function Cases() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get("status") || "all";
  const [searchQuery, setSearchQuery] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const filteredCases = MOCK_CASES.filter(c => {
    const matchesStatus = statusFilter === "all" || c.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesSearch = 
      c.case_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.programme_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.subject_name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  }).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const handleStatusChange = (status: string) => {
    setSearchParams({ status });
  };

  const filters = [
    { label: "All Cases", value: "all" },
    { label: "Open", value: "open" },
    { label: "In Progress", value: "in_progress" },
    { label: "Completed", value: "completed" },
    { label: "Overdue", value: "overdue" },
  ];

  const columns: Column<Case>[] = [
    { header: "Case ID", accessor: "case_number", className: "font-mono text-xs font-medium" },
    { 
      header: "Programme", 
      accessor: (item) => (
        <>
          <div className="font-medium">{item.programme_name}</div>
          <div className="text-xs text-text-muted font-mono">{item.programme_id}</div>
        </>
      )
    },
    { 
      header: "Subject", 
      accessor: (item) => (
        <div className="flex items-center gap-2">
          {item.subject_type === "family" ? (
            <Users className="h-4 w-4 text-primary" />
          ) : (
            <User className="h-4 w-4 text-primary" />
          )}
          <span className="font-medium">{item.subject_name}</span>
        </div>
      )
    },
    { 
      header: "Type", 
      accessor: (item) => (
        <Badge variant="info" className="capitalize">
          {item.subject_type}
        </Badge>
      )
    },
    { 
      header: "Origin", 
      accessor: (item) => (
        <Badge variant="default" className="text-[10px]">
          {item.origin_type}
        </Badge>
      )
    },
    { 
      header: "Status", 
      accessor: (item) => <StatusBadge status={item.status} />
    },
    { 
      header: "Created At", 
      accessor: (item) => (
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <Calendar className="h-3 w-3" />
          {new Date(item.created_at).toLocaleDateString()}
        </div>
      )
    },
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">My Cases</h1>
          <p className="text-text-muted">Manage and track your assigned cases</p>
        </div>
        <div className="flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-primary" />
          <span className="font-semibold">{filteredCases.length} Cases Found</span>
        </div>
      </div>

      <Card className="p-4">
        <FilterBar
          onSearch={setSearchQuery}
          onFilterChange={handleStatusChange}
          filters={filters}
          activeFilter={statusFilter}
          placeholder="Search by Case ID, Programme or Subject..."
        />
      </Card>

      <div className="rounded-xl border border-border bg-white overflow-hidden">
          <DataTable 
            data={filteredCases} 
            columns={columns} 
            actions={["view"]}
            onView={(item) => navigate(`/caseworker/cases/${item.uuid}`)}
            totalCount={filteredCases.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />
      </div>
    </div>
  );
}
