/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Plus, 
  Edit, 
  Copy, 
  CheckCircle, 
  Settings, 
  Info, 
  Briefcase, 
  Calendar, 
  ChevronDown,
  ShieldCheck,
  Zap,
  DollarSign,
  Users,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { Button } from "../ui/Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/Tabs";
import { useNavigate } from "react-router-dom";
import { Badge } from "../ui/Badge";
import { cn } from "../../lib/utils";
import { useToastStore } from "../ui/Toast";

interface Programme {
  uuid: string;
  name: string;
  code: string;
  description: string;
  effectiveFrom: string;
  effectiveTo: string;
  versions: {
    id: string;
    version: string;
    status: "ACTIVE" | "DRAFT";
  }[];
  config: {
    rankingRequired: boolean;
    quotaLimit: number;
    benefitType: string;
    frequency: string;
    budget: number;
    currency: string;
  };
}

const MOCK_PROGRAMMES: Programme[] = [
  {
    uuid: "p1",
    name: "Universal Basic Income",
    code: "UBI-2024",
    description: "A monthly basic income for all eligible citizens to reduce poverty.",
    effectiveFrom: "2024-01-01",
    effectiveTo: "2024-12-31",
    versions: [
      { id: "v1", version: "1.0", status: "ACTIVE" },
      { id: "v2", version: "1.1", status: "DRAFT" },
      { id: "v3", version: "0.9", status: "DRAFT" },
    ],
    config: {
      rankingRequired: true,
      quotaLimit: 50000,
      benefitType: "MONETARY SUPPORT",
      frequency: "Monthly",
      budget: 100000000,
      currency: "USD",
    },
  },
  {
    uuid: "p2",
    name: "Elderly Care Support",
    code: "ECS-01",
    description: "Support services and financial aid for citizens above 65 years.",
    effectiveFrom: "2024-02-01",
    effectiveTo: "2025-01-31",
    versions: [
      { id: "v4", version: "2.0", status: "ACTIVE" },
    ],
    config: {
      rankingRequired: false,
      quotaLimit: 10000,
      benefitType: "SERVICES",
      frequency: "Quarterly",
      budget: 50000000,
      currency: "USD",
    },
  },
];

export function ProgrammeListContent() {
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [selectedProgramme, setSelectedProgramme] = React.useState(MOCK_PROGRAMMES[0]);
  const [selectedVersion, setSelectedVersion] = React.useState(selectedProgramme.versions[0]);
  const [isProgrammeDropdownOpen, setIsProgrammeDropdownOpen] = React.useState(false);
  const [isVersionDropdownOpen, setIsVersionDropdownOpen] = React.useState(false);

  const handleProgrammeSelect = (p: Programme) => {
    setSelectedProgramme(p);
    setSelectedVersion(p.versions[0]);
    setIsProgrammeDropdownOpen(false);
  };

  const handleVersionSelect = (v: typeof selectedVersion) => {
    setSelectedVersion(v);
    setIsVersionDropdownOpen(false);
  };

  const handlePublish = () => {
    addToast("Publishing programme version...", "info");
    setTimeout(() => {
      addToast("Programme version published successfully", "success");
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Section 1: Top Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white p-6 rounded-2xl border border-border shadow-sm">
        <div className="flex items-center gap-6 flex-1 w-full">
          {/* Programme Selector */}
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
                    onClick={() => handleProgrammeSelect(p)}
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

          {/* Version Selector Dropdown */}
          <div className="relative w-48">
            <label className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-1 block">Select Version</label>
            <button 
              onClick={() => setIsVersionDropdownOpen(!isVersionDropdownOpen)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-border bg-slate-50 hover:bg-slate-100 transition-colors text-sm font-semibold"
            >
              <div className="flex items-center gap-2">
                V{selectedVersion.version}
                <Badge variant={selectedVersion.status === "ACTIVE" ? "success" : "warning"} className="text-[8px] px-1.5 py-0">
                  {selectedVersion.status}
                </Badge>
              </div>
              <ChevronDown className="h-4 w-4 text-text-muted" />
            </button>
            
            {isVersionDropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-border rounded-xl shadow-xl z-50 p-2 overflow-hidden">
                {selectedProgramme.versions.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handleVersionSelect(v)}
                    className={cn(
                      "w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors flex items-center justify-between",
                      selectedVersion.id === v.id ? "bg-primary/10 text-primary font-bold" : "hover:bg-slate-50"
                    )}
                  >
                    <span>Version {v.version}</span>
                    <Badge variant={v.status === "ACTIVE" ? "success" : "warning"} className="text-[8px] px-1.5 py-0">
                      {v.status}
                    </Badge>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <Button className="gap-2 rounded-xl shadow-lg shadow-primary/20" onClick={() => navigate("/programme/add")}>
          <Plus className="h-4 w-4" /> Add New Programme
        </Button>
      </div>

      {/* Section 2: Tabs */}
      <Tabs defaultValue="details" className="w-full">
        <TabsList className="bg-transparent border-none p-0 rounded-none w-fit flex gap-4">
          <TabsTrigger 
            value="details" 
            className="rounded-xl px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-border transition-all shadow-sm"
          >
            Details
          </TabsTrigger>
          <TabsTrigger 
            value="rules" 
            className="rounded-xl px-8 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white data-[state=inactive]:bg-white data-[state=inactive]:border data-[state=inactive]:border-border transition-all shadow-sm"
          >
            Rules
          </TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-6 space-y-8">
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button variant="outline" className="gap-2 rounded-xl" onClick={() => navigate(`/programme/${selectedProgramme.uuid}/edit`)}>
              <Edit className="h-4 w-4" /> Edit Programme
            </Button>
            <Button variant="outline" className="gap-2 rounded-xl" onClick={() => navigate(`/programme/${selectedProgramme.uuid}/create-new-version`)}>
              <Copy className="h-4 w-4" /> Create New Version
            </Button>
            <Button className="gap-2 rounded-xl bg-success hover:bg-success/90" onClick={handlePublish}>
              <CheckCircle className="h-4 w-4" /> Publish
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Basic Information */}
            <Card className="border-none shadow-sm">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Basic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Programme Name</p>
                    <p className="font-semibold text-text mt-1">{selectedProgramme.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Programme Code</p>
                    <p className="font-mono text-xs font-bold text-primary mt-1">{selectedProgramme.code}</p>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Description</p>
                  <p className="text-sm text-text-muted mt-1 leading-relaxed">{selectedProgramme.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Effective From</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" />
                      {selectedProgramme.effectiveFrom}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Effective To</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-medium">
                      <Calendar className="h-4 w-4 text-primary" />
                      {selectedProgramme.effectiveTo}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Configuration */}
            <Card className="border-none shadow-sm">
              <CardHeader className="border-b border-border/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-border">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    <span className="text-sm font-bold">Ranking Required</span>
                  </div>
                  <div className={cn(
                    "h-6 w-12 rounded-full p-1 transition-colors",
                    selectedProgramme.config.rankingRequired ? "bg-primary" : "bg-slate-300"
                  )}>
                    <div className={cn(
                      "h-4 w-4 rounded-full bg-white transition-transform",
                      selectedProgramme.config.rankingRequired ? "translate-x-6" : "translate-x-0"
                    )} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Quota Limit</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-bold">
                      <Users className="h-4 w-4 text-primary" />
                      {selectedProgramme.config.quotaLimit.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Benefit Type</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-bold">
                      <Zap className="h-4 w-4 text-primary" />
                      {selectedProgramme.config.benefitType}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Frequency</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-bold">
                      <Clock className="h-4 w-4 text-primary" />
                      {selectedProgramme.config.frequency}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Budget</p>
                    <div className="flex items-center gap-2 mt-1 text-sm font-bold">
                      <DollarSign className="h-4 w-4 text-primary" />
                      {selectedProgramme.config.budget.toLocaleString()} {selectedProgramme.config.currency}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="rules" className="mt-6">
          <Card className="border-none shadow-sm">
            <CardContent className="p-12 text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <ShieldCheck className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Eligibility Rules</h3>
              <p className="text-text-muted max-w-md mx-auto">
                Rules for this programme version are defined here. You can view the logic used to determine eligibility for beneficiaries.
              </p>
              <Button variant="outline" className="rounded-xl">View Rule Logic</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
