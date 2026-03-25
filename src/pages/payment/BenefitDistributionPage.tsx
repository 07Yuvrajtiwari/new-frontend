/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  CreditCard, 
  TrendingUp, 
  Calendar, 
  Filter, 
  Search, 
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Briefcase,
  Users,
  CheckCircle2,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { DataTable, Column } from "../../components/common/DataTable";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Badge } from "../../components/ui/Badge";

interface BenefitDistribution {
  id: string;
  programme: string;
  beneficiary: string;
  amount: number;
  date: string;
  status: "COMPLETED" | "PENDING" | "FAILED";
  method: "BANK_TRANSFER" | "CASH" | "VOUCHER";
}

export function BenefitDistributionPage() {
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [selectedProgramme, setSelectedProgramme] = React.useState("ALL");

  const distributions: BenefitDistribution[] = [
    { 
      id: "dist1", 
      programme: "Universal Basic Income", 
      beneficiary: "John Doe Family", 
      amount: 1200, 
      date: "2024-03-20", 
      status: "COMPLETED",
      method: "BANK_TRANSFER"
    },
    { 
      id: "dist2", 
      programme: "Elderly Care Support", 
      beneficiary: "Sarah Smith", 
      amount: 450, 
      date: "2024-03-18", 
      status: "COMPLETED",
      method: "BANK_TRANSFER"
    },
    { 
      id: "dist3", 
      programme: "Housing Assistance", 
      beneficiary: "Michael Brown", 
      amount: 2500, 
      date: "2024-03-15", 
      status: "PENDING",
      method: "VOUCHER"
    },
    { 
      id: "dist4", 
      programme: "Universal Basic Income", 
      beneficiary: "Emily Davis", 
      amount: 1200, 
      date: "2024-03-12", 
      status: "COMPLETED",
      method: "BANK_TRANSFER"
    },
    { 
      id: "dist5", 
      programme: "Disability Grant", 
      beneficiary: "Robert Wilson", 
      amount: 800, 
      date: "2024-03-10", 
      status: "FAILED",
      method: "BANK_TRANSFER"
    },
  ];

  const columns: Column<BenefitDistribution>[] = [
    { header: "Programme", accessor: "programme" },
    { header: "Beneficiary", accessor: "beneficiary" },
    { 
      header: "Amount", 
      accessor: (item) => (
        <span className="font-bold text-text">
          ${item.amount.toLocaleString()}
        </span>
      )
    },
    { 
      header: "Date", 
      accessor: (item) => (
        <div className="flex items-center gap-2 text-text-muted">
          <Calendar className="h-3 w-3" />
          {new Date(item.date).toLocaleDateString()}
        </div>
      )
    },
    { 
      header: "Method", 
      accessor: (item) => (
        <Badge variant="default" className="text-[10px] uppercase tracking-wider">
          {item.method.replace("_", " ")}
        </Badge>
      )
    },
    { 
      header: "Status", 
      accessor: (item) => <StatusBadge status={item.status} /> 
    },
  ];

  const stats = [
    { label: "Total Distributed", value: "$4.2M", icon: CreditCard, color: "text-blue-600", bg: "bg-blue-50", trend: "+12%" },
    { label: "Active Programmes", value: "12", icon: Briefcase, color: "text-emerald-600", bg: "bg-emerald-50", trend: "0%" },
    { label: "Total Beneficiaries", value: "45,231", icon: Users, color: "text-amber-600", bg: "bg-amber-50", trend: "+5%" },
    { label: "Pending Payments", value: "$125K", icon: Clock, color: "text-rose-600", bg: "bg-rose-50", trend: "-2%" },
  ];

  const programmes = ["ALL", "Universal Basic Income", "Elderly Care Support", "Housing Assistance", "Disability Grant"];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-text">Benefit Distribution</h1>
        <p className="text-text-muted">Track and manage all benefit disbursements across programmes.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
                  stat.trend.startsWith("+") ? "bg-success/10 text-success" : stat.trend === "0%" ? "bg-slate-100 text-text-muted" : "bg-danger/10 text-danger"
                )}>
                  {stat.trend.startsWith("+") ? <ArrowUpRight className="h-3 w-3" /> : stat.trend.startsWith("-") ? <ArrowDownRight className="h-3 w-3" /> : null}
                  {stat.trend}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-text-muted">{stat.label}</p>
                <h3 className="text-2xl font-bold text-text">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="border-b border-border pb-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="text-lg font-bold">Distribution History</CardTitle>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable 
            data={distributions.filter(d => selectedProgramme === "ALL" || d.programme === selectedProgramme)} 
            columns={columns}
            totalCount={1250}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            actions={["view"]}
            onView={(item) => console.log("View", item)}
            onSearch={(query) => console.log("Searching for:", query)}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ");
}
