/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  FileText, 
  Download, 
  Plus, 
  Calendar, 
  Database, 
  FileType,
  CheckCircle2,
  Clock,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Badge } from "../ui/Badge";
import { cn } from "../../lib/utils";
import { useToastStore } from "../ui/Toast";

const DATA_SOURCES = [
  { id: "ds1", name: "Beneficiary Enrollment Data" },
  { id: "ds2", name: "Programme Disbursement Records" },
  { id: "ds3", name: "Grievance Redressal Status" },
  { id: "ds4", name: "Verification Audit Logs" },
];

const REPORT_TYPES = [
  { id: "pdf", name: "PDF Document (.pdf)", icon: "file-text" },
  { id: "xls", name: "Excel Spreadsheet (.xls)", icon: "file-spreadsheet" },
  { id: "csv", name: "Comma Separated Values (.csv)", icon: "file-code" },
];

const RECENT_REPORTS = [
  { id: "r1", name: "Monthly Enrollment Summary", date: "2024-03-20", type: "PDF", status: "COMPLETED" },
  { id: "r2", name: "Disbursement Audit Q1", date: "2024-03-18", type: "XLS", status: "COMPLETED" },
  { id: "r3", name: "Grievance Resolution Report", date: "2024-03-15", type: "CSV", status: "COMPLETED" },
];

export function ReportsContent() {
  const { addToast } = useToastStore();
  const [selectedDataSource, setSelectedDataSource] = React.useState("");
  const [selectedReportType, setSelectedReportType] = React.useState("pdf");
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");
  const [reportName, setReportName] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleGenerateReport = () => {
    if (!selectedDataSource || !startDate || !endDate || !reportName) {
      addToast("Please fill in all required fields.", "warning");
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      addToast(`Report "${reportName}" generated successfully in ${selectedReportType.toUpperCase()} format.`, "success");
      setReportName("");
      setStartDate("");
      setEndDate("");
      setSelectedDataSource("");
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black text-text tracking-tight">Reports & Analytics</h1>
        <Badge variant="info" className="px-4 py-1 rounded-full border-primary text-primary font-bold">
          System Reports Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Report Builder */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-primary p-6">
            <CardTitle className="text-white flex items-center gap-2">
              <Plus className="h-5 w-5" /> Custom Report Builder
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Data Source */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
                  <Database className="h-3 w-3" /> Data Source
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {DATA_SOURCES.map((ds) => (
                    <button
                      key={ds.id}
                      onClick={() => setSelectedDataSource(ds.id)}
                      className={cn(
                        "text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all",
                        selectedDataSource === ds.id 
                          ? "bg-primary/5 border-primary text-primary shadow-sm" 
                          : "bg-white border-border text-text-muted hover:border-text"
                      )}
                    >
                      {ds.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Report Configuration */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <FileText className="h-3 w-3" /> Report Name
                  </label>
                  <Input 
                    placeholder="e.g. Q1 Performance Report" 
                    className="rounded-xl"
                    value={reportName}
                    onChange={(e) => setReportName(e.target.value)}
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <Calendar className="h-3 w-3" /> Date Range
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] text-text-muted font-bold uppercase">From</span>
                      <Input 
                        type="date" 
                        className="rounded-xl"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] text-text-muted font-bold uppercase">To</span>
                      <Input 
                        type="date" 
                        className="rounded-xl"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <FileType className="h-3 w-3" /> Export Format
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {REPORT_TYPES.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setSelectedReportType(type.id)}
                        className={cn(
                          "px-4 py-2 rounded-xl border text-xs font-bold transition-all",
                          selectedReportType === type.id
                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                            : "bg-white border-border text-text-muted hover:border-text"
                        )}
                      >
                        {type.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border flex justify-end">
              <Button 
                className="rounded-xl px-12 py-6 text-lg gap-2 shadow-xl shadow-primary/20"
                disabled={isGenerating}
                onClick={handleGenerateReport}
              >
                {isGenerating ? (
                  <>
                    <Clock className="h-5 w-5 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    Generate & Export <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" /> Recent Reports
          </h2>
          <div className="space-y-4">
            {RECENT_REPORTS.map((report) => (
              <Card key={report.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-bold text-sm">{report.name}</h3>
                      <p className="text-[10px] text-text-muted font-medium flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {report.date}
                      </p>
                    </div>
                    <Badge variant="success" className="text-[8px] px-1.5 py-0">
                      {report.type}
                    </Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-center gap-1 text-[10px] text-success font-bold">
                      <CheckCircle2 className="h-3 w-3" /> {report.status}
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full hover:bg-primary/10 hover:text-primary">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <Button variant="outline" className="w-full rounded-xl border-dashed border-2 py-8 text-text-muted hover:text-primary hover:border-primary hover:bg-primary/5">
            View All Reports
          </Button>
        </div>
      </div>
    </div>
  );
}
