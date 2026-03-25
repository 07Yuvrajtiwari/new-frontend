/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Users, 
  UserCheck, 
  ChevronDown, 
  Download, 
  Briefcase 
} from "lucide-react";
import { Card, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/Tabs";
import { DataTable, Column } from "../../components/common/DataTable";
import { Input } from "../../components/ui/Input";
import { cn } from "../../lib/utils";
import { motion } from "motion/react";

interface UserRecord {
  uuid: string;
  name: string;
  familyId: string;
  status: "PENDING" | "VERIFIED" | "IN_VERIFICATION" | "ENROLLED";
  enrolledDate?: string;
  eligibilityScore: number;
  pincode: string;
}

const MOCK_PROGRAMMES = [
  { uuid: "p1", name: "Universal Basic Income", version: "1.0", status: "active" },
  { uuid: "p2", name: "Elderly Care Support", version: "1.1", status: "draft" },
];

const MOCK_ENROLLED: UserRecord[] = [
  { uuid: "u1", name: "John Doe", familyId: "FAM-001", status: "ENROLLED", enrolledDate: "2024-01-15", eligibilityScore: 88, pincode: "110001" },
  { uuid: "u2", name: "Jane Smith", familyId: "FAM-002", status: "ENROLLED", enrolledDate: "2024-01-20", eligibilityScore: 94, pincode: "110002" },
];

const MOCK_ELIGIBLE: UserRecord[] = [
  { uuid: "u3", name: "Robert Brown", familyId: "FAM-003", status: "VERIFIED", eligibilityScore: 85, pincode: "110001" },
  { uuid: "u4", name: "Emily Davis", familyId: "FAM-004", status: "VERIFIED", eligibilityScore: 92, pincode: "110002" },
  { uuid: "u5", name: "Michael Wilson", familyId: "FAM-005", status: "PENDING", eligibilityScore: 78, pincode: "110003" },
  { uuid: "u6", name: "Sarah Jenkins", familyId: "FAM-006", status: "VERIFIED", eligibilityScore: 89, pincode: "110001" },
  { uuid: "u7", name: "David Miller", familyId: "FAM-007", status: "PENDING", eligibilityScore: 82, pincode: "110004" },
];

export function EnrolledUsersPage() {
  const [selectedProgramme, setSelectedProgramme] = React.useState(MOCK_PROGRAMMES[0]);
  const [isProgrammeDropdownOpen, setIsProgrammeDropdownOpen] = React.useState(false);
  const [enrolledPage, setEnrolledPage] = React.useState(1);
  const [eligiblePage, setEligiblePage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isApproveModalOpen, setIsApproveModalOpen] = React.useState(false);
  const [approveConfig, setApproveConfig] = React.useState({
    count: 10,
    sortBy: "score" as "score" | "pincode",
    selectAll: false
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [eligibleData, setEligibleData] = React.useState(MOCK_ELIGIBLE);

  const verifiedUsers = eligibleData.filter(u => u.status === "VERIFIED");

  const handleProceedForVerification = () => {
    setEligibleData(prev => prev.map(u => u.status === "PENDING" ? { ...u, status: "IN_VERIFICATION" } : u));
    alert("All pending eligible users marked for verification");
  };

  const enrolledColumns: Column<UserRecord>[] = [
    { header: "Name", accessor: "name" },
    { header: "Family ID", accessor: "familyId", className: "font-mono text-xs" },
    { header: "Enrolled Date", accessor: "enrolledDate" },
    { header: "Status", accessor: (item) => <span className="text-xs font-bold text-success">{item.status}</span> },
  ];

  const eligibleColumns: Column<UserRecord>[] = [
    { header: "Name", accessor: "name" },
    { header: "Family ID", accessor: "familyId", className: "font-mono text-xs" },
    { header: "Pincode", accessor: "pincode" },
    { header: "Eligibility Score", accessor: (item) => <span className="font-bold text-primary">{item.eligibilityScore}%</span> },
    { 
      header: "Status", 
      accessor: (item) => (
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-full",
          item.status === "VERIFIED" ? "bg-success/10 text-success" : 
          item.status === "IN_VERIFICATION" ? "bg-warning/10 text-warning" : "bg-slate-100 text-text-muted"
        )}>
          {item.status}
        </span>
      ) 
    },
  ];

  return (
    <div className="space-y-8 p-4 md:p-8 max-w-7xl mx-auto">
      {/* Programme Selector */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-2xl border border-border shadow-sm">
        <div className="relative flex-1 max-w-md">
          <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1 block">Select Programme</label>
          <button 
            onClick={() => setIsProgrammeDropdownOpen(!isProgrammeDropdownOpen)}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-border bg-slate-50 hover:bg-slate-100 transition-colors text-sm font-semibold"
          >
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary" />
              {selectedProgramme.name} 
              <span className={cn(
                "ml-1 text-[10px] font-bold",
                selectedProgramme.status === 'active' ? "text-success" : "text-warning"
              )}>
                (v{selectedProgramme.version})
              </span>
            </div>
            <ChevronDown className="h-4 w-4 text-text-muted" />
          </button>
          
          {isProgrammeDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-border rounded-xl shadow-xl z-50 p-2 overflow-hidden">
              {MOCK_PROGRAMMES.map((p) => (
                <button
                  key={p.uuid}
                  onClick={() => {
                    setSelectedProgramme(p);
                    setIsProgrammeDropdownOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between",
                    selectedProgramme.uuid === p.uuid ? "bg-primary/10 text-primary font-bold" : "hover:bg-slate-50"
                  )}
                >
                  <span>{p.name}</span>
                  <span className={cn(
                    "text-[10px] font-bold",
                    p.status === 'active' ? "text-success" : "text-warning"
                  )}>
                    (v{p.version})
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-xl gap-2">
            <Download className="h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="enrolled" className="w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <TabsList className="bg-slate-100/50 border border-border p-1 rounded-xl w-fit shadow-inner">
            <TabsTrigger value="enrolled" className="rounded-lg px-8 gap-2">
              <Users className="h-4 w-4" /> Enrolled Users
            </TabsTrigger>
            <TabsTrigger value="eligible" className="rounded-lg px-8 gap-2">
              <UserCheck className="h-4 w-4" /> Eligible Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="eligible" className="mt-0">
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="text-primary border-primary hover:bg-primary/5 rounded-xl"
                onClick={handleProceedForVerification}
              >
                Proceed for Verification
              </Button>
              <Button 
                onClick={() => setIsApproveModalOpen(true)}
                className="rounded-xl shadow-lg shadow-primary/20"
                disabled={verifiedUsers.length === 0}
              >
                Approve Verified
              </Button>
            </div>
          </TabsContent>
        </div>

        <TabsContent value="enrolled" className="mt-0">
          <Card className="border-none shadow-sm">
            <CardContent className="p-0">
              <DataTable 
                data={MOCK_ENROLLED} 
                columns={enrolledColumns} 
                actions={["view"]}
                onView={(item) => alert(`Viewing ${item.name}`)}
                totalCount={12450}
                currentPage={enrolledPage}
                pageSize={pageSize}
                onPageChange={setEnrolledPage}
                onPageSizeChange={setPageSize}
                onSearch={setSearchQuery}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="eligible" className="mt-0">
          <Card className="border-none shadow-sm">
            <CardContent className="p-0">
              <DataTable 
                data={eligibleData} 
                columns={eligibleColumns} 
                actions={["view"]}
                onView={(item) => alert(`Viewing ${item.name}`)}
                totalCount={eligibleData.length}
                currentPage={eligiblePage}
                pageSize={pageSize}
                onPageChange={setEligiblePage}
                onPageSizeChange={setPageSize}
                onSearch={setSearchQuery}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Approve Modal */}
      {isApproveModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-bold">Approve Verified Eligibles</h3>
              <p className="text-sm text-text-muted mt-1">Select verified eligibles to enroll in the programme.</p>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setApproveConfig(prev => ({ ...prev, selectAll: true }))}
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all",
                    approveConfig.selectAll ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-slate-50 hover:bg-slate-100"
                  )}
                >
                  <Users className={cn("h-5 w-5 mb-2", approveConfig.selectAll ? "text-primary" : "text-text-muted")} />
                  <p className="text-sm font-bold">Select All</p>
                  <p className="text-[10px] text-text-muted">All {verifiedUsers.length} verified users</p>
                </button>
                <button
                  onClick={() => setApproveConfig(prev => ({ ...prev, selectAll: false }))}
                  className={cn(
                    "p-4 rounded-2xl border text-left transition-all",
                    !approveConfig.selectAll ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-slate-50 hover:bg-slate-100"
                  )}
                >
                  <Briefcase className={cn("h-5 w-5 mb-2", !approveConfig.selectAll ? "text-primary" : "text-text-muted")} />
                  <p className="text-sm font-bold">Custom Limit</p>
                  <p className="text-[10px] text-text-muted">Top N verified users</p>
                </button>
              </div>

              {!approveConfig.selectAll && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Number of Beneficiaries (N)</label>
                  <div className="flex items-center gap-3">
                    <Input 
                      type="number" 
                      value={approveConfig.count} 
                      onChange={(e) => setApproveConfig(prev => ({ ...prev, count: Number(e.target.value) }))}
                      className="flex-1 h-12 rounded-xl"
                      placeholder="Enter number..."
                    />
                    <span className="text-sm text-text-muted">Users</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Sort By</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setApproveConfig(prev => ({ ...prev, sortBy: "score" }))}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all",
                      approveConfig.sortBy === "score" ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" : "bg-slate-50 border-border text-text-muted hover:bg-slate-100"
                    )}
                  >
                    Vulnerability Score
                  </button>
                  <button
                    onClick={() => setApproveConfig(prev => ({ ...prev, sortBy: "pincode" }))}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all",
                      approveConfig.sortBy === "pincode" ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" : "bg-slate-50 border-border text-text-muted hover:bg-slate-100"
                    )}
                  >
                    Pincode
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <p className="text-sm font-medium text-primary">
                  Total to be enrolled: <span className="font-bold">
                    {approveConfig.selectAll ? verifiedUsers.length : Math.min(approveConfig.count, verifiedUsers.length)}
                  </span>
                </p>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-border flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsApproveModalOpen(false)} className="rounded-xl">Cancel</Button>
              <Button 
                className="rounded-xl px-8"
                onClick={() => {
                  setIsSubmitting(true);
                  setTimeout(() => {
                    setIsSubmitting(false);
                    setIsApproveModalOpen(false);
                    const count = approveConfig.selectAll ? verifiedUsers.length : Math.min(approveConfig.count, verifiedUsers.length);
                    alert(`${count} users enrolled successfully!`);
                  }, 1500);
                }}
                disabled={isSubmitting || (verifiedUsers.length === 0)}
              >
                {isSubmitting ? "Enrolling..." : "Confirm Enrollment"}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
