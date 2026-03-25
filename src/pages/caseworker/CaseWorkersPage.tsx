/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Award, 
  AlertCircle,
  Search,
  Filter,
  MoreVertical,
  Mail,
  Phone,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { DataTable, Column } from "../../components/common/DataTable";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Badge } from "../../components/ui/Badge";

interface CaseWorker {
  id: string;
  name: string;
  email: string;
  region: string;
  activeCases: number;
  completedCases: number;
  efficiency: number; // Percentage
  status: "ACTIVE" | "INACTIVE";
  rating: number;
}

export function CaseWorkersPage() {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [searchTerm, setSearchTerm] = React.useState("");

  const caseWorkers: CaseWorker[] = [
    { 
      id: "cw1", 
      name: "Sarah Johnson", 
      email: "sarah.j@shield.gov", 
      region: "North District", 
      activeCases: 12, 
      completedCases: 145, 
      efficiency: 94, 
      status: "ACTIVE",
      rating: 4.8
    },
    { 
      id: "cw2", 
      name: "Michael Chen", 
      email: "m.chen@shield.gov", 
      region: "East Sector", 
      activeCases: 8, 
      completedCases: 112, 
      efficiency: 88, 
      status: "ACTIVE",
      rating: 4.5
    },
    { 
      id: "cw3", 
      name: "Elena Rodriguez", 
      email: "elena.r@shield.gov", 
      region: "West Wing", 
      activeCases: 15, 
      completedCases: 98, 
      efficiency: 72, 
      status: "ACTIVE",
      rating: 3.9
    },
    { 
      id: "cw4", 
      name: "David Smith", 
      email: "d.smith@shield.gov", 
      region: "South District", 
      activeCases: 5, 
      completedCases: 167, 
      efficiency: 96, 
      status: "ACTIVE",
      rating: 4.9
    },
    { 
      id: "cw5", 
      name: "Aisha Patel", 
      email: "a.patel@shield.gov", 
      region: "Central Hub", 
      activeCases: 20, 
      completedCases: 45, 
      efficiency: 65, 
      status: "ACTIVE",
      rating: 3.2
    },
  ];

  const columns: Column<CaseWorker>[] = [
    { 
      header: "Case Worker", 
      accessor: (item) => (
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-xs">
            {item.name[0]}
          </div>
          <div>
            <p className="font-medium text-text">{item.name}</p>
            <p className="text-xs text-text-muted">{item.email}</p>
          </div>
        </div>
      )
    },
    { header: "Region", accessor: "region" },
    { 
      header: "Efficiency", 
      accessor: (item) => (
        <div className="flex items-center gap-2">
          <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full rounded-full",
                item.efficiency >= 90 ? "bg-success" : item.efficiency >= 70 ? "bg-amber-500" : "bg-danger"
              )}
              style={{ width: `${item.efficiency}%` }}
            />
          </div>
          <span className="text-xs font-bold">{item.efficiency}%</span>
        </div>
      )
    },
    { 
      header: "Cases", 
      accessor: (item) => (
        <div className="text-xs">
          <p><span className="font-bold text-primary">{item.activeCases}</span> active</p>
          <p><span className="font-bold text-success">{item.completedCases}</span> closed</p>
        </div>
      )
    },
    { 
      header: "Rating", 
      accessor: (item) => (
        <div className="flex items-center gap-1">
          <Award className={cn("h-4 w-4", item.rating >= 4.5 ? "text-amber-500" : "text-slate-300")} />
          <span className="text-xs font-bold">{item.rating}</span>
        </div>
      )
    },
    { 
      header: "Status", 
      accessor: (item) => <StatusBadge status={item.status} /> 
    },
  ];

  const stats = [
    { label: "Total Case Workers", value: "48", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Avg. Efficiency", value: "84%", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Top Performers", value: "12", icon: Award, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Needs Attention", value: "5", icon: AlertCircle, color: "text-rose-600", bg: "bg-rose-50" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-text">Case Workers Management</h1>
        <p className="text-text-muted">Monitor performance and efficiency of field workers.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-muted">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-text">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-none shadow-sm">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold">All Case Workers</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <DataTable 
                data={caseWorkers} 
                columns={columns}
                totalCount={48}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
                actions={["view", "edit"]}
                onView={(item) => console.log("View", item)}
                onSearch={setSearchTerm}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-400" />
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {caseWorkers.filter(cw => cw.efficiency >= 90).map((cw, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold text-xs">
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{cw.name}</p>
                      <p className="text-[10px] text-white/60">{cw.region}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-amber-400">{cw.efficiency}%</p>
                    <p className="text-[10px] text-white/60">Efficiency</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-danger" />
                Needs Attention
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {caseWorkers.filter(cw => cw.efficiency < 75).map((cw, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-100">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-danger/10 flex items-center justify-center text-danger font-bold text-xs">
                      !
                    </div>
                    <div>
                      <p className="text-sm font-bold text-text">{cw.name}</p>
                      <p className="text-[10px] text-text-muted">{cw.region}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-danger">{cw.efficiency}%</p>
                    <p className="text-[10px] text-text-muted">Efficiency</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
