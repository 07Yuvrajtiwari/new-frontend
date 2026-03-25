/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  BarChart3, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Search, 
  Filter, 
  Calendar, 
  ChevronRight,
  ArrowRight,
  PieChart,
  TrendingUp,
  Users,
  Briefcase,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Badge } from "../../components/ui/Badge";
import { cn } from "../../lib/utils";

interface Report {
  id: string;
  title: string;
  description: string;
  category: "PROGRAMME" | "PAYMENT" | "BENEFICIARY" | "SYSTEM";
  lastGenerated: string;
}

const MOCK_REPORTS: Report[] = [
  { id: "r1", title: "Programme Enrollment Summary", description: "Detailed breakdown of enrollment status across all active programmes.", category: "PROGRAMME", lastGenerated: "2024-03-23 08:00" },
  { id: "r2", title: "Monthly Disbursement Report", description: "Summary of all payments processed in the current month.", category: "PAYMENT", lastGenerated: "2024-03-22 17:30" },
  { id: "r3", title: "Beneficiary Demographics", description: "Analysis of beneficiary distribution by age, gender, and location.", category: "BENEFICIARY", lastGenerated: "2024-03-21 12:45" },
  { id: "r4", title: "System Performance Audit", description: "Overview of system uptime, response times, and error rates.", category: "SYSTEM", lastGenerated: "2024-03-20 09:15" },
];

export function ReportsPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedType, setSelectedType] = React.useState("PDF");

  const filteredReports = MOCK_REPORTS.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <BarChart3 className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text">Reports</h1>
            <p className="text-sm text-text-muted">Generate and export detailed system reports.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Reports", value: "24", icon: FileText, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Generated Today", value: "8", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Exported Files", value: "156", icon: FileSpreadsheet, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Active Users", value: "12", icon: Users, color: "text-rose-600", bg: "bg-rose-50" },
        ].map((kpi, i) => (
          <Card key={i} className="border-none shadow-sm">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Report List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-text">Available Reports</h2>
          <div className="grid grid-cols-1 gap-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className="border-none shadow-sm hover:shadow-md transition-all group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <Badge variant="default" className="text-[10px]">{report.category}</Badge>
                        <h3 className="text-lg font-bold text-text group-hover:text-primary transition-colors">{report.title}</h3>
                      </div>
                      <p className="text-sm text-text-muted leading-relaxed">{report.description}</p>
                      <div className="flex items-center gap-4 pt-2">
                        <div className="flex items-center gap-1.5 text-xs text-text-muted">
                          <Clock className="h-3.5 w-3.5" />
                          Last generated: {report.lastGenerated}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" className="gap-2 rounded-xl">
                        <FileSpreadsheet className="h-4 w-4" /> Export .XLS
                      </Button>
                      <Button variant="outline" size="sm" className="gap-2 rounded-xl">
                        <FileText className="h-4 w-4" /> Export .CSV
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Custom Report Builder */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-text">Custom Report</h2>
          <Card className="border-none shadow-lg shadow-primary/10 bg-white overflow-hidden border border-slate-100">
            <CardContent className="p-8 space-y-6">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <PieChart className="h-6 w-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-text">Build Custom Report</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Select specific data points, filters, and date ranges to create a tailored report.
                </p>
              </div>
              <div className="space-y-5 pt-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Data Source</label>
                  <select className="w-full h-11 rounded-xl bg-slate-50 border border-slate-200 px-4 text-sm outline-none focus:ring-2 focus:ring-primary/20 text-text">
                    <option value="enrollment">Programme Enrollment</option>
                    <option value="payments">Payment Transactions</option>
                    <option value="beneficiaries">Beneficiary Data</option>
                    <option value="audit">System Audit Logs</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Report Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['PDF', 'Excel', 'CSV'].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={cn(
                          "h-10 rounded-lg border text-xs font-bold transition-all",
                          selectedType === type 
                            ? "bg-primary border-primary text-white shadow-md shadow-primary/20" 
                            : "border-slate-200 text-text-muted hover:bg-slate-50"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">From Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                      <Input type="date" className="pl-10 h-11 rounded-xl bg-slate-50 border-slate-200 text-sm" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-text-muted uppercase tracking-wider">To Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                      <Input type="date" className="pl-10 h-11 rounded-xl bg-slate-50 border-slate-200 text-sm" />
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full rounded-xl bg-primary text-white hover:bg-primary/90 font-bold h-12 shadow-lg shadow-primary/20 mt-4"
                  onClick={() => {
                    const link = document.createElement('a');
                    const extension = selectedType.toLowerCase() === 'excel' ? 'xlsx' : selectedType.toLowerCase();
                    link.href = 'data:text/csv;charset=utf-8,' + encodeURI('id,name,status\n1,Test Report,Generated');
                    link.download = `custom_report.${extension}`;
                    link.click();
                  }}
                >
                  Generate & Export {selectedType} <Download className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
