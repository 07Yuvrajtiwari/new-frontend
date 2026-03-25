/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Briefcase, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Users, 
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Edit,
  View,
  Trash2
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { DataTable, Column } from "../../components/common/DataTable";
import { Modal } from "../../components/ui/Modal";
import { useToastStore } from "../../components/ui/Toast";

import { useNavigate } from "react-router-dom";

export function ProgrammesManagementPage() {
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const [programmeList, setProgrammeList] = React.useState([
    {
      id: "PRG-001",
      name: "Senior Citizens Pension",
      category: "Social Security",
      status: "Active",
      beneficiaries: 12450,
      budget: "₹45.2 Cr",
      lastUpdated: "2024-03-10"
    },
    {
      id: "PRG-002",
      name: "Primary Education Grant",
      category: "Education",
      status: "Active",
      beneficiaries: 8500,
      budget: "₹12.8 Cr",
      lastUpdated: "2024-03-12"
    },
    {
      id: "PRG-003",
      name: "Housing for All",
      category: "Housing",
      status: "Draft",
      beneficiaries: 0,
      budget: "₹120.0 Cr",
      lastUpdated: "2024-03-22"
    },
    {
      id: "PRG-004",
      name: "Health Insurance Scheme",
      category: "Healthcare",
      status: "Suspended",
      beneficiaries: 4200,
      budget: "₹28.5 Cr",
      lastUpdated: "2024-03-05"
    }
  ]);

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this programme?")) {
      setProgrammeList(programmeList.filter(p => p.id !== id));
      addToast("Programme deleted successfully", "success");
    }
  };

  const columns: Column<any>[] = [
    { 
      header: "Programme", 
      accessor: (item) => (
        <div>
          <p className="font-medium text-sm">{item.name}</p>
          <p className="text-xs text-text-muted font-mono">{item.id}</p>
        </div>
      )
    },
    { 
      header: "Category", 
      accessor: (item) => <Badge variant="default">{item.category}</Badge> 
    },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={
          item.status === "Active" ? "success" : 
          item.status === "Draft" ? "warning" : "danger"
        }>
          {item.status}
        </Badge>
      )
    },
    { header: "Beneficiaries", accessor: (item) => item.beneficiaries.toLocaleString() },
    { header: "Budget", accessor: "budget", className: "font-medium" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Programme Management</h1>
          <p className="text-text-muted mt-1">Design, monitor, and manage social welfare programmes.</p>
        </div>
        <Button className="gap-2" onClick={() => navigate("/admin/programmes/add")}>
          <Plus className="w-4 h-4" />
          Create Programme
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-blue-50">
            <Briefcase className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Total Active</p>
            <p className="text-xl font-bold">24</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-emerald-50">
            <Users className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Total Beneficiaries</p>
            <p className="text-xl font-bold">145.2K</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-purple-50">
            <Calendar className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Upcoming Reviews</p>
            <p className="text-xl font-bold">8</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-amber-50">
            <AlertCircle className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Drafts</p>
            <p className="text-xl font-bold">3</p>
          </div>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <DataTable 
            data={programmeList} 
            columns={columns} 
            actions={["view", "edit", "delete"]}
            onView={(item) => navigate(`/admin/programmes/${item.id}`)}
            onEdit={(item) => navigate(`/admin/programmes/${item.id}/edit`)}
            onDelete={(item) => handleDelete(item.id)}
            totalCount={24}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            onSearch={(query) => console.log("Searching for:", query)}
          />
        </CardContent>
      </Card>
    </div>
  );
}
