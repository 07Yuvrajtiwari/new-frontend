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
  Briefcase,
  CheckCircle,
  ClipboardCheck,
  Filter,
  ArrowRight
} from "lucide-react";
import { Card, CardContent } from "../ui/Card";
import { Button } from "../ui/Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/Tabs";
import { DataTable, Column } from "../common/DataTable";
import { Badge } from "../ui/Badge";
import { cn } from "../../lib/utils";
import { useToastStore } from "../ui/Toast";
import { 
  Modal
} from "../ui/Modal";
import { Input } from "../ui/Input";

interface UserRecord {
  uuid: string;
  name: string;
  familyId: string;
  status: "ELIGIBLE" | "IN_VERIFICATION" | "VERIFIED" | "ENROLLED";
  enrolledDate?: string;
  eligibilityScore?: number;
  pincode: string;
}

const MOCK_PROGRAMMES = [
  { uuid: "p1", name: "Universal Basic Income" },
  { uuid: "p2", name: "Elderly Care Support" },
];

const INITIAL_ENROLLED: UserRecord[] = [
  { uuid: "u1", name: "John Doe", familyId: "FAM-001", status: "ENROLLED", enrolledDate: "2024-01-15", pincode: "110001" },
  { uuid: "u2", name: "Jane Smith", familyId: "FAM-002", status: "ENROLLED", enrolledDate: "2024-01-20", pincode: "110002" },
];

const INITIAL_ELIGIBLE: UserRecord[] = [
  { uuid: "u3", name: "Robert Brown", familyId: "FAM-003", status: "ELIGIBLE", eligibilityScore: 85, pincode: "110003" },
  { uuid: "u4", name: "Emily Davis", familyId: "FAM-004", status: "ELIGIBLE", eligibilityScore: 92, pincode: "110004" },
  { uuid: "u5", name: "Michael Wilson", familyId: "FAM-005", status: "VERIFIED", eligibilityScore: 88, pincode: "110001" },
  { uuid: "u6", name: "Sarah Miller", familyId: "FAM-006", status: "VERIFIED", eligibilityScore: 95, pincode: "110002" },
  { uuid: "u7", name: "David Taylor", familyId: "FAM-007", status: "VERIFIED", eligibilityScore: 78, pincode: "110003" },
  { uuid: "u8", name: "Lisa Anderson", familyId: "FAM-008", status: "VERIFIED", eligibilityScore: 82, pincode: "110004" },
];

export function EnrolledUsersContent() {
  const { addToast } = useToastStore();
  const [selectedProgramme, setSelectedProgramme] = React.useState(MOCK_PROGRAMMES[0]);
  const [isProgrammeDropdownOpen, setIsProgrammeDropdownOpen] = React.useState(false);
  const [enrolledUsers, setEnrolledUsers] = React.useState<UserRecord[]>(INITIAL_ENROLLED);
  const [eligibleUsers, setEligibleUsers] = React.useState<UserRecord[]>(INITIAL_ELIGIBLE);
  
  const [enrolledSearch, setEnrolledSearch] = React.useState("");
  const [eligibleSearch, setEligibleSearch] = React.useState("");
  const [enrolledSort, setEnrolledSort] = React.useState<{ key: string; dir: "asc" | "desc" }>({ key: "name", dir: "asc" });
  const [eligibleSort, setEligibleSort] = React.useState<{ key: string; dir: "asc" | "desc" }>({ key: "name", dir: "asc" });

  const [isApproveModalOpen, setIsApproveModalOpen] = React.useState(false);
  const [topN, setTopN] = React.useState<string>("");
  const [sortBy, setSortBy] = React.useState<"score" | "pincode">("score");
  const [selectAll, setSelectAll] = React.useState(false);

  const filterAndSort = (data: UserRecord[], search: string, sort: { key: string; dir: "asc" | "desc" }) => {
    let filtered = data.filter(u => 
      u.name.toLowerCase().includes(search.toLowerCase()) || 
      u.familyId.toLowerCase().includes(search.toLowerCase()) ||
      u.pincode.includes(search)
    );

    filtered.sort((a: any, b: any) => {
      const valA = a[sort.key];
      const valB = b[sort.key];
      if (valA < valB) return sort.dir === "asc" ? -1 : 1;
      if (valA > valB) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });

    return filtered;
  };

  const filteredEnrolled = React.useMemo(() => filterAndSort(enrolledUsers, enrolledSearch, enrolledSort), [enrolledUsers, enrolledSearch, enrolledSort]);
  const filteredEligible = React.useMemo(() => filterAndSort(eligibleUsers, eligibleSearch, eligibleSort), [eligibleUsers, eligibleSearch, eligibleSort]);

  const enrolledColumns: Column<UserRecord>[] = [
    { header: "Name", accessor: "name", sortable: true, sortKey: "name" },
    { header: "Family ID", accessor: "familyId", className: "font-mono text-xs", sortable: true, sortKey: "familyId" },
    { header: "Enrolled Date", accessor: "enrolledDate", sortable: true, sortKey: "enrolledDate" },
    { 
      header: "Status", 
      accessor: (item) => <Badge variant="success">{item.status}</Badge> 
    },
  ];

  const eligibleColumns: Column<UserRecord>[] = [
    { header: "Name", accessor: "name", sortable: true, sortKey: "name" },
    { header: "Family ID", accessor: "familyId", className: "font-mono text-xs", sortable: true, sortKey: "familyId" },
    { header: "Pincode", accessor: "pincode", sortable: true, sortKey: "pincode" },
    { 
      header: "Eligibility Score", 
      accessor: (item) => <span className="font-bold text-primary">{item.eligibilityScore}%</span>,
      sortable: true,
      sortKey: "eligibilityScore"
    },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={
          item.status === "VERIFIED" ? "success" : 
          item.status === "IN_VERIFICATION" ? "warning" : "default"
        }>
          {item.status.replace("_", " ")}
        </Badge>
      ) 
    },
  ];

  const handleProceedVerification = () => {
    setEligibleUsers(prev => prev.map(u => 
      u.status === "ELIGIBLE" ? { ...u, status: "IN_VERIFICATION" } : u
    ));
    addToast("All eligible users have been moved to verification.", "success");
  };

  const verifiedUsers = eligibleUsers.filter(u => u.status === "VERIFIED");
  
  const selectedToApprove = React.useMemo(() => {
    let list = [...verifiedUsers];
    if (sortBy === "score") {
      list.sort((a, b) => (b.eligibilityScore || 0) - (a.eligibilityScore || 0));
    } else {
      list.sort((a, b) => a.pincode.localeCompare(b.pincode));
    }

    if (selectAll) return list;
    
    const count = parseInt(topN);
    if (!isNaN(count) && count > 0) {
      return list.slice(0, count);
    }
    
    return [];
  }, [verifiedUsers, topN, sortBy, selectAll]);

  const handleApproveSubmit = () => {
    const selectedIds = selectedToApprove.map(u => u.uuid);
    
    // Move to enrolled
    const now = new Date().toISOString().split('T')[0];
    const newEnrolled = selectedToApprove.map(u => ({
      ...u,
      status: "ENROLLED" as const,
      enrolledDate: now
    }));

    setEnrolledUsers(prev => [...prev, ...newEnrolled]);
    setEligibleUsers(prev => prev.filter(u => !selectedIds.includes(u.uuid)));
    
    setIsApproveModalOpen(false);
    setTopN("");
    setSelectAll(false);
    addToast(`Successfully enrolled ${selectedToApprove.length} users.`, "success");
  };

  const handleExport = () => {
    addToast("Exporting data...", "info");
  };

  const handleView = (item: UserRecord) => {
    addToast(`Viewing details for ${item.name}`, "info");
  };

  return (
    <div className="space-y-8">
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
                    "w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors",
                    selectedProgramme.uuid === p.uuid ? "bg-primary/10 text-primary font-bold" : "hover:bg-slate-50"
                  )}
                >
                  {p.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-xl gap-2" onClick={handleExport}>
            <Download className="h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="enrolled" className="w-full">
        <TabsList className="bg-transparent border-none p-0 rounded-none w-fit flex gap-4">
          <TabsTrigger 
            value="enrolled" 
            className="rounded-xl px-8 py-2.5 flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-border transition-all shadow-sm"
          >
            <Users className="h-4 w-4" /> Enrolled Users
          </TabsTrigger>
          <TabsTrigger 
            value="eligible" 
            className="rounded-xl px-8 py-2.5 flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-border transition-all shadow-sm"
          >
            <UserCheck className="h-4 w-4" /> Eligible Users
          </TabsTrigger>
        </TabsList>

        <TabsContent value="enrolled" className="mt-6">
          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <DataTable 
                data={filteredEnrolled} 
                columns={enrolledColumns} 
                actions={["view"]}
                onView={handleView}
                totalCount={filteredEnrolled.length}
                currentPage={1}
                pageSize={10}
                onPageChange={() => {}}
                onSearch={setEnrolledSearch}
                onSort={(key, dir) => setEnrolledSort({ key, dir })}
                sortKey={enrolledSort.key}
                sortDirection={enrolledSort.dir}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="eligible" className="mt-6 space-y-4">
          <div className="flex justify-end gap-3">
            <Button 
              variant="outline" 
              className="rounded-xl gap-2 border-primary text-primary hover:bg-primary/5"
              onClick={handleProceedVerification}
            >
              <ClipboardCheck className="h-4 w-4" /> Proceed for Verification
            </Button>
            <Button 
              className="rounded-xl gap-2 bg-success hover:bg-success/90"
              onClick={() => setIsApproveModalOpen(true)}
            >
              <CheckCircle className="h-4 w-4" /> Approve
            </Button>
          </div>

          <Card className="border-none shadow-sm">
            <CardContent className="p-4">
              <DataTable 
                data={filteredEligible} 
                columns={eligibleColumns} 
                actions={["view"]}
                onView={handleView}
                totalCount={filteredEligible.length}
                currentPage={1}
                pageSize={10}
                onPageChange={() => {}}
                onSearch={setEligibleSearch}
                onSort={(key, dir) => setEligibleSort({ key, dir })}
                sortKey={eligibleSort.key}
                sortDirection={eligibleSort.dir}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Approve Modal */}
      <Modal 
        isOpen={isApproveModalOpen} 
        onClose={() => setIsApproveModalOpen(false)}
        title="Approve Verified Eligibles"
        footer={
          <div className="flex items-center justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsApproveModalOpen(false)} className="rounded-xl">Cancel</Button>
            <Button 
              className="rounded-xl bg-primary px-8" 
              disabled={selectedToApprove.length === 0}
              onClick={handleApproveSubmit}
            >
              Submit ({selectedToApprove.length}) <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        }
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSelectAll(true)}
              className={cn(
                "flex-1 py-3 px-4 rounded-xl border text-sm font-bold transition-all",
                selectAll ? "bg-primary text-white border-primary" : "bg-white text-text-muted border-border hover:border-primary"
              )}
            >
              Select All Verified ({verifiedUsers.length})
            </button>
            <button
              onClick={() => setSelectAll(false)}
              className={cn(
                "flex-1 py-3 px-4 rounded-xl border text-sm font-bold transition-all",
                !selectAll ? "bg-primary text-white border-primary" : "bg-white text-text-muted border-border hover:border-primary"
              )}
            >
              Select Top N
            </button>
          </div>

          {!selectAll && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Number of Verified Eligibles</label>
              <Input 
                type="number" 
                placeholder="Enter number..." 
                value={topN}
                onChange={(e) => setTopN(e.target.value)}
                className="rounded-xl"
              />
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Sort By</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSortBy("score")}
                className={cn(
                  "py-2.5 px-4 rounded-xl border text-xs font-bold transition-all",
                  sortBy === "score" ? "bg-slate-100 border-primary text-primary" : "bg-white text-text-muted border-border"
                )}
              >
                Vulnerability Score
              </button>
              <button
                onClick={() => setSortBy("pincode")}
                className={cn(
                  "py-2.5 px-4 rounded-xl border text-xs font-bold transition-all",
                  sortBy === "pincode" ? "bg-slate-100 border-primary text-primary" : "bg-white text-text-muted border-border"
                )}
              >
                Area Pincode
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-border flex items-center justify-between">
            <span className="text-sm font-medium text-text-muted">Total Selected</span>
            <span className="text-lg font-bold text-primary">{selectedToApprove.length}</span>
          </div>
        </div>
      </Modal>
    </div>
  );
}
