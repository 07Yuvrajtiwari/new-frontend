/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Briefcase, Plus, Search, Filter } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../../ui/Card";
import { Button } from "../../../ui/Button";
import { Badge } from "../../../ui/Badge";
import { Input } from "../../../ui/Input";
import { DataTable, Column } from "../../../common/DataTable";
import { useNavigate } from "react-router-dom";
import { programmeService } from "../../service";

export default function ProgrammeList() {
  const navigate = useNavigate();
  const [programmes, setProgrammes] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    const fetchProgrammes = async () => {
      try {
        const data = await programmeService.getProgrammes();
        setProgrammes(data);
      } catch (error) {
        console.error("Failed to fetch programmes", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgrammes();
  }, []);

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
    { header: "Category", accessor: (item) => <Badge variant="default">{item.category}</Badge> },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={item.status === "Active" ? "success" : "warning"}>
          {item.status}
        </Badge>
      ) 
    },
    { header: "Beneficiaries", accessor: (item) => item.beneficiaries.toLocaleString() },
    { header: "Budget", accessor: "budget", className: "font-medium" },
  ];

  return (
    <div className="space-y-8 p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Programmes</h1>
          <p className="text-text-muted mt-1">Design, monitor, and manage social welfare programmes.</p>
        </div>
        <Button className="gap-2 rounded-xl" onClick={() => navigate("/programme/programme-details/add")}>
          <Plus className="h-4 w-4" /> Create Programme
        </Button>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="border-b border-border bg-slate-50/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-lg font-bold">Programme List</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <Input 
                  placeholder="Search programmes..." 
                  className="pl-9 rounded-xl h-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="rounded-xl h-10 gap-2">
                <Filter className="h-4 w-4" /> Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable 
            data={programmes} 
            columns={columns} 
            onView={(item) => navigate(`/programme/programme-details/${item.id}`)}
            actions={["view", "edit", "delete"]}
            onEdit={(item) => navigate(`/programme/programme-details/${item.id}/edit`)}
            totalCount={programmes.length}
            currentPage={1}
            pageSize={10}
            onPageChange={() => {}}
            onSearch={setSearchQuery}
          />
        </CardContent>
      </Card>
    </div>
  );
}
