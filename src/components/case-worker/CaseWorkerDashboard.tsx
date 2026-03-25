/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ClipboardList, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  User, 
  MapPin, 
  Mail, 
  Fingerprint,
  ChevronRight,
  Calendar,
  Users
} from "lucide-react";
import { cn } from "../../lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { ProgressBar } from "../ui/ProgressBar";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../ui/StatusBadge";
import { Badge } from "../ui/Badge";

export function CaseWorkerDashboard() {
  const navigate = useNavigate();
  const [dueSoonPage, setDueSoonPage] = useState(1);
  const [dueSoonPageSize, setDueSoonPageSize] = useState(10);
  const [overduePage, setOverduePage] = useState(1);
  const [overduePageSize, setOverduePageSize] = useState(10);

  const stats = [
    { 
      label: "Ongoing Cases", 
      value: "12", 
      icon: ClipboardList, 
      color: "text-blue-600", 
      bg: "bg-blue-50",
      path: "/caseworker/cases?status=in_progress"
    },
    { 
      label: "Completed Cases", 
      value: "45", 
      icon: CheckCircle2, 
      color: "text-emerald-600", 
      bg: "bg-emerald-50",
      path: "/caseworker/cases?status=completed"
    },
    { 
      label: "Overdue Cases", 
      value: "3", 
      icon: AlertCircle, 
      color: "text-danger", 
      bg: "bg-red-50",
      path: "/caseworker/cases?status=overdue"
    },
  ];

  const inProgressCases = [
    { 
      id: "CASE-2024-001", 
      programme: "Universal Basic Income", 
      subject: "The Smith Family", 
      type: "family", 
      address: "123 Main St, Sector 4, Gandhinagar" 
    },
    { 
      id: "CASE-2024-004", 
      programme: "Elderly Care Support", 
      subject: "Jane Smith", 
      type: "member", 
      address: "456 Park Ave, Sector 2, Gandhinagar" 
    },
  ];

  const dueSoonCases = [
    { id: "CASE-2024-005", programme: "Disability Grant", subject: "Robert Wilson", due: "In 2 days" },
    { id: "CASE-2024-006", programme: "Housing Assistance", subject: "Mary Johnson", due: "In 3 days" },
  ];

  const overdueCases = [
    { id: "CASE-2024-003", programme: "Disability Grant", subject: "The Johnson Family", overdue: "5 days ago" },
  ];

  const dueSoonColumns: Column<any>[] = [
    { header: "Case ID", accessor: "id", className: "font-mono text-[10px] font-bold" },
    { header: "Subject", accessor: "subject", className: "text-xs font-medium" },
    { header: "Deadline", accessor: "due", className: "text-xs text-warning font-bold" },
  ];

  const overdueColumns: Column<any>[] = [
    { header: "Case ID", accessor: "id", className: "font-mono text-[10px] font-bold" },
    { header: "Subject", accessor: "subject", className: "text-xs font-medium" },
    { header: "Overdue By", accessor: "overdue", className: "text-xs text-danger font-bold" },
  ];

  return (
    <div className="space-y-8 p-6">
      {/* Section 1: Profile Header */}
      <Card className="border-none bg-white shadow-sm overflow-hidden">
        <div className="bg-primary h-24 w-full" />
        <CardContent className="p-6 -mt-12 flex flex-col md:flex-row items-start md:items-end gap-6">
          <div className="h-24 w-24 rounded-2xl bg-white p-1 shadow-lg">
            <div className="h-full w-full rounded-xl bg-primary-light flex items-center justify-center text-primary font-bold text-3xl">
              DB
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text">David Brown</h1>
              <StatusBadge status="ACTIVE" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-text-muted">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                david.brown@spis.gov.in
              </div>
              <div className="flex items-center gap-2">
                <Fingerprint className="h-4 w-4 text-primary" />
                ID: CW-8829-X12
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Region: North, Gandhinagar
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 2: KPI Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Card 
            key={i} 
            className="hover:shadow-md transition-all cursor-pointer group"
            onClick={() => navigate(stat.path)}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn("rounded-xl p-3", stat.bg, stat.color)}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-muted">{stat.label}</p>
                    <h3 className="text-2xl font-bold text-text">{stat.value}</h3>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-text-muted group-hover:text-primary transition-colors" />
              </div>
              <p className="text-[10px] text-text-muted mt-4 uppercase tracking-wider font-bold">Last 28 Days</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Section 3: Progress Bar */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            Case Completion Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-text-muted">Completed 45 of 60 total cases</span>
            <span className="text-primary">75%</span>
          </div>
          <ProgressBar progress={75} />
          <div className="flex gap-6 text-xs font-medium text-text-muted">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              Completed: 45
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-primary" />
              Pending: 15
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Section 4: In-Progress Cases */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              In-Progress Cases
            </h2>
            <Button variant="ghost" size="sm" onClick={() => navigate("/caseworker/cases?status=in_progress")}>
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {inProgressCases.map((c) => (
              <Card 
                key={c.id} 
                className="hover:shadow-md transition-all cursor-pointer border-l-4 border-primary"
                onClick={() => navigate(`/caseworker/cases/${c.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider">{c.id}</p>
                      <h3 className="font-bold text-text">{c.programme}</h3>
                    </div>
                    <Badge variant="info" className="capitalize">{c.type}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      {c.type === "family" ? <Users className="h-4 w-4 text-text-muted" /> : <User className="h-4 w-4 text-text-muted" />}
                      <span className="font-medium">{c.subject}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <MapPin className="h-3 w-3" />
                      {c.address}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Section 4: Due Soon & Overdue */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-warning">
              <Clock className="h-5 w-5" />
              Due Soon
            </h2>
            <Card className="overflow-hidden">
              <DataTable 
                data={dueSoonCases} 
                columns={dueSoonColumns} 
                onRowClick={(item) => navigate(`/caseworker/cases/${item.id}`)}
                totalCount={dueSoonCases.length}
                currentPage={dueSoonPage}
                pageSize={dueSoonPageSize}
                onPageChange={setDueSoonPage}
                onPageSizeChange={setDueSoonPageSize}
              />
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 text-danger">
              <AlertCircle className="h-5 w-5" />
              Overdue
            </h2>
            <Card className="overflow-hidden">
              <DataTable 
                data={overdueCases} 
                columns={overdueColumns} 
                onRowClick={(item) => navigate(`/caseworker/cases/${item.id}`)}
                totalCount={overdueCases.length}
                currentPage={overduePage}
                pageSize={overduePageSize}
                onPageChange={setOverduePage}
                onPageSizeChange={setOverduePageSize}
              />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
