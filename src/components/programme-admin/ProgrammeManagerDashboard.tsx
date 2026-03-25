/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Briefcase, 
  Users, 
  UserCheck, 
  Heart, 
  ArrowRight, 
  AlertCircle, 
  Clock, 
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { DataTable, Column } from "../common/DataTable";
import { useNavigate } from "react-router-dom";
import { StatusBadge } from "../ui/StatusBadge";

interface ProgrammeSummary {
  uuid: string;
  name: string;
  code: string;
  status: "ACTIVE" | "DRAFT" | "INACTIVE";
  enrolled: number;
  eligible: number;
}

export function ProgrammeManagerDashboard() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const kpis = [
    { label: "Total Programmes", value: "12", icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50", path: "/programme" },
    { label: "Total Enrolled Users", value: "45,231", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50", path: "/programme/users", filter: "enrolled" },
    { label: "Total Eligible Users", value: "12,840", icon: UserCheck, color: "text-amber-600", bg: "bg-amber-50", path: "/programme/users", filter: "eligible" },
    { label: "Total Beneficiaries", value: "38,150", icon: Heart, color: "text-rose-600", bg: "bg-rose-50", path: "/programme/users", filter: "enrolled" },
  ];

  const programmes: ProgrammeSummary[] = [
    { uuid: "p1", name: "Universal Basic Income", code: "UBI-2024", status: "ACTIVE", enrolled: 15000, eligible: 2000 },
    { uuid: "p2", name: "Elderly Care Support", code: "ECS-01", status: "ACTIVE", enrolled: 8500, eligible: 1200 },
    { uuid: "p3", name: "Disability Grant", code: "DG-2024", status: "DRAFT", enrolled: 0, eligible: 450 },
    { uuid: "p4", name: "Housing Assistance", code: "HA-05", status: "ACTIVE", enrolled: 12000, eligible: 3500 },
  ];

  const columns: Column<ProgrammeSummary>[] = [
    { header: "Programme Name", accessor: "name" },
    { header: "Code", accessor: "code", className: "font-mono text-xs" },
    { 
      header: "Status", 
      accessor: (item) => <StatusBadge status={item.status} /> 
    },
    { header: "Enrolled", accessor: (item) => item.enrolled.toLocaleString() },
    { header: "Eligible", accessor: (item) => item.eligible.toLocaleString() },
  ];

  const actions = [
    { 
      title: "Pending Approvals", 
      description: "24 cases pending for more than 7 days", 
      icon: Clock, 
      color: "text-amber-600", 
      link: "/programme/users?tab=eligible&status=verified" 
    },
    { 
      title: "Eligible Not Approved", 
      description: "156 users eligible but not yet enrolled", 
      icon: AlertCircle, 
      color: "text-danger", 
      link: "/programme/users?tab=eligible" 
    },
    { 
      title: "Payment Cycle Due", 
      description: "Next payment cycle starts in 3 days", 
      icon: CheckCircle2, 
      color: "text-success", 
      link: "/programme/payments" 
    },
  ];

  return (
    <div className="space-y-8">
      {/* Section 1: KPI Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, i) => (
          <Card 
            key={i} 
            className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate(kpi.path + (kpi.filter ? `?filter=${kpi.filter}` : ""))}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${kpi.bg} ${kpi.color}`}>
                  <kpi.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-muted">{kpi.label}</p>
                  <h3 className="text-2xl font-bold text-text">{kpi.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Section 2: Programme Overview */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text">Programme Overview</h2>
            <Button variant="ghost" size="sm" className="gap-2" onClick={() => navigate("/programme")}>
              View All <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <DataTable 
            data={programmes} 
            columns={columns} 
            actions={["view", "publish"]}
            onView={(item) => navigate(`/programme`)}
            onPublish={(item) => alert(`Publishing ${item.name}`)}
            totalCount={12}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        </div>

        {/* Section 3: Quick Links / Reviews */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-text">Important Actions</h2>
          <div className="space-y-4">
            {actions.map((action, i) => (
              <Card key={i} className="border-none shadow-sm hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => navigate(action.link)}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`mt-1 ${action.color}`}>
                      <action.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-text">{action.title}</h4>
                      <p className="text-xs text-text-muted mt-1">{action.description}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-text-muted mt-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Card className="bg-primary text-white border-none shadow-lg shadow-primary/20">
            <CardContent className="p-6">
              <h3 className="font-bold">Need Help?</h3>
              <p className="text-sm text-white/80 mt-2">Check out the programme manager documentation or contact system support.</p>
              <Button variant="secondary" className="w-full mt-4 bg-white text-primary hover:bg-white/90">
                View Documentation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
