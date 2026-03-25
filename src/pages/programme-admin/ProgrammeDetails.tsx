/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Users, 
  Calendar, 
  DollarSign, 
  Briefcase,
  CheckCircle2,
  Clock,
  AlertCircle,
  ShieldCheck,
  Zap,
  Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Tabs } from "../../components/ui/Tabs";
import { DataTable, Column } from "../../components/common/DataTable";
import { useToastStore } from "../../components/ui/Toast";

import { EligibleUsersList } from "../../components/programme-admin/EligibleUsersList";

export function ProgrammeDetails() {
  const { uuid } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [activeTab, setActiveTab] = React.useState("details");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  // Mock data fetching
  const programme = {
    uuid: uuid || "PRG-001",
    name: "Senior Citizens Pension",
    code: "UBI-2024",
    category: "Social Security",
    status: "Active",
    benefitType: "MONETORY SUPPORT",
    beneficiaryType: "Individual",
    effectiveFrom: "2024-01-01",
    effectiveTo: "2024-12-31",
    description: "A monthly basic income for all eligible senior citizens above 60 years of age.",
    quota: 5000,
    frequency: "Monthly",
    budget: "₹45.2 Cr",
    currency: "INR",
    initialPaymentDate: "2024-01-15",
    endPaymentDate: "2024-12-15",
    complianceRequired: true,
    beneficiaries: 12450,
    lastUpdated: "2024-03-10",
    enrolledUsers: [
      { id: "U001", name: "Amit Kumar", enrolledAt: "2024-01-15", status: "Active" },
      { id: "U002", name: "Priya Singh", enrolledAt: "2024-01-20", status: "Active" },
      { id: "U003", name: "Rajesh Verma", enrolledAt: "2024-02-05", status: "Active" },
    ],
  };

  const tabs = [
    { id: "details", label: "Programme Details" },
    { id: "enrolled", label: "Enrolled Users" },
    { id: "eligible", label: "Eligible Users" },
  ];

  const enrolledColumns: Column<any>[] = [
    { header: "User ID", accessor: "id", className: "font-mono text-xs" },
    { header: "Name", accessor: "name", className: "font-medium" },
    { header: "Enrolled At", accessor: "enrolledAt" },
    { header: "Status", accessor: (item) => <Badge variant="success">{item.status}</Badge> },
  ];

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this programme?")) {
      addToast("Programme deleted successfully", "success");
      navigate("/admin/programmes");
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/admin/programmes")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-text">{programme.name}</h1>
              <Badge variant={programme.status === "Active" ? "success" : "warning"}>
                {programme.status}
              </Badge>
            </div>
            <p className="text-sm text-text-muted font-mono">{programme.uuid}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2" onClick={() => navigate(`/admin/programmes/${programme.uuid}/edit`)}>
            <Edit className="h-4 w-4" />
            Edit Programme
          </Button>
          <Button variant="outline" className="gap-2 text-danger hover:text-danger hover:bg-danger/10 border-danger/20" onClick={handleDelete}>
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          
          {activeTab === "details" && (
            <div className="space-y-8">
              {/* Basic Info */}
              <Card className="border-none shadow-sm">
                <CardHeader className="border-b border-border/50">
                  <CardTitle className="text-lg flex items-center gap-2 uppercase tracking-wider">
                    <Info className="h-5 w-5 text-primary" />
                    Programme Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Programme Name</p>
                      <p className="text-sm font-medium">{programme.name}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Programme Code</p>
                      <p className="text-sm font-medium">{programme.code}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Category</p>
                      <p className="text-sm font-medium">{programme.category}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Beneficiary Type</p>
                      <p className="text-sm font-medium">{programme.beneficiaryType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Effective From</p>
                      <p className="text-sm font-medium">{programme.effectiveFrom}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Effective To</p>
                      <p className="text-sm font-medium">{programme.effectiveTo}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Description</p>
                    <p className="text-sm leading-relaxed text-text-muted">{programme.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Benefit Config */}
              <Card className="border-none shadow-sm">
                <CardHeader className="border-b border-border/50">
                  <CardTitle className="text-lg flex items-center gap-2 uppercase tracking-wider">
                    <Zap className="h-5 w-5 text-primary" />
                    Benefit Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Benefit Type</p>
                      <p className="text-sm font-medium">{programme.benefitType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Quota per Beneficiary</p>
                      <p className="text-sm font-medium">₹{programme.quota.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Frequency</p>
                      <p className="text-sm font-medium">{programme.frequency}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Total Budget</p>
                      <p className="text-sm font-medium">{programme.budget}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Initial Payment Date</p>
                      <p className="text-sm font-medium">{programme.initialPaymentDate}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">End Payment Date</p>
                      <p className="text-sm font-medium">{programme.endPaymentDate}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "enrolled" && (
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-bold">Enrolled Beneficiaries</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <DataTable 
                  data={programme.enrolledUsers} 
                  columns={enrolledColumns}
                  totalCount={programme.enrolledUsers.length}
                  currentPage={currentPage}
                  pageSize={pageSize}
                  onPageChange={setCurrentPage}
                  actions={["view"]}
                />
              </CardContent>
            </Card>
          )}

          {activeTab === "eligible" && (
            <EligibleUsersList />
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Stats */}
          <Card className="border-none shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Total Beneficiaries</p>
                  <p className="text-xl font-bold">{programme.beneficiaries.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider">Last Updated</p>
                  <p className="text-xl font-bold">{programme.lastUpdated}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compliance */}
          <Card className="border-none shadow-sm">
            <CardHeader className="border-b border-border/50">
              <CardTitle className="text-sm flex items-center gap-2 uppercase tracking-wider">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Compliance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium">Compliance Required</p>
                <Badge variant={programme.complianceRequired ? "success" : "default"}>
                  {programme.complianceRequired ? "Yes" : "No"}
                </Badge>
              </div>
              {programme.complianceRequired && (
                <p className="text-xs text-text-muted leading-relaxed">
                  Beneficiaries must provide proof of age and income certificate annually to continue receiving benefits.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
