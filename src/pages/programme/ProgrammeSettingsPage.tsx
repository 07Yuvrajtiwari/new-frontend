/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Users, 
  UserPlus, 
  Shield, 
  ChevronDown, 
  Briefcase, 
  Search, 
  Filter 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { DataTable, Column } from "../../components/common/DataTable";
import { Input } from "../../components/ui/Input";
import { cn } from "../../lib/utils";
import { Badge } from "../../components/ui/Badge";
import { useToastStore } from "../../components/ui/Toast";

interface Manager {
  uuid: string;
  name: string;
  email: string;
  role: string;
  assignedDate: string;
}

const MOCK_PROGRAMMES = [
  { uuid: "p1", name: "Universal Basic Income" },
  { uuid: "p2", name: "Elderly Care Support" },
];

const MOCK_MANAGERS: Manager[] = [
  { uuid: "m1", name: "Alice Johnson", email: "alice@example.com", role: "Lead Manager", assignedDate: "2024-01-01" },
  { uuid: "m2", name: "Bob Smith", email: "bob@example.com", role: "Assistant Manager", assignedDate: "2024-02-15" },
];

export function ProgrammeSettingsPage() {
  const { addToast } = useToastStore();
  const [selectedProgramme, setSelectedProgramme] = React.useState(MOCK_PROGRAMMES[0]);
  const [isProgrammeDropdownOpen, setIsProgrammeDropdownOpen] = React.useState(false);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const columns: Column<Manager>[] = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email", className: "text-text-muted" },
    { 
      header: "Role", 
      accessor: (item) => <Badge variant="default">{item.role}</Badge> 
    },
    { header: "Assigned Date", accessor: "assignedDate" },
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
          <Button className="rounded-xl gap-2 shadow-lg shadow-primary/20">
            <UserPlus className="h-4 w-4" /> Assign Manager
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Manager List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-text">Assigned Managers</h2>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <Input placeholder="Search managers..." className="pl-10 rounded-xl" />
              </div>
              <Button variant="outline" size="icon" className="rounded-xl">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Card className="border-none shadow-sm">
            <CardContent className="p-0">
              <DataTable 
                data={MOCK_MANAGERS} 
                columns={columns} 
                actions={["delete"]}
                onDelete={(item, reason) => {
                  addToast(`Manager ${item.name} removed successfully. Reason: ${reason}`, "success");
                }}
                totalCount={MOCK_MANAGERS.length}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={setCurrentPage}
                onPageSizeChange={setPageSize}
              />
            </CardContent>
          </Card>
        </div>

        {/* Programme Permissions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-text">Access Control</h2>
          <Card className="border-none shadow-sm">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Permissions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                {[
                  { label: "View Programme Details", desc: "Allow managers to view programme configuration and rules." },
                  { label: "Edit Programme", desc: "Allow managers to modify programme details and rules." },
                  { label: "Publish Programme", desc: "Allow managers to publish new versions of the programme." },
                  { label: "Manage Beneficiaries", desc: "Allow managers to enroll and manage beneficiaries." },
                  { label: "Process Payments", desc: "Allow managers to initiate and track payment cycles." },
                ].map((perm, i) => (
                  <div key={i} className="flex items-start justify-between gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
                    <div className="flex-1">
                      <p className="text-sm font-bold text-text group-hover:text-primary transition-colors">{perm.label}</p>
                      <p className="text-xs text-text-muted mt-0.5">{perm.desc}</p>
                    </div>
                    <div className="h-5 w-10 rounded-full bg-primary p-0.5 transition-colors cursor-pointer">
                      <div className="h-4 w-4 rounded-full bg-white translate-x-5" />
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full rounded-xl mt-4">Save Permissions</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
