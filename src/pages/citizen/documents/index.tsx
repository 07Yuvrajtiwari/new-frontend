/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  FileText, 
  Upload, 
  Download, 
  Trash2, 
  Eye, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Search
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { Input } from "../../../components/ui/Input";
import { DataTable, Column } from "../../../components/common/DataTable";
import { useToastStore } from "../../../components/ui/Toast";

export function DocumentsPage() {
  const { addToast } = useToastStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const documents = [
    {
      id: "DOC-001",
      name: "Aadhar Card - Head",
      type: "Identity Proof",
      status: "Verified",
      uploadDate: "2024-03-10",
      size: "1.2 MB"
    },
    {
      id: "DOC-002",
      name: "Ration Card",
      type: "Address Proof",
      status: "Verified",
      uploadDate: "2024-03-10",
      size: "2.4 MB"
    },
    {
      id: "DOC-003",
      name: "Income Certificate",
      type: "Income Proof",
      status: "Pending",
      uploadDate: "2024-03-20",
      size: "0.8 MB"
    },
    {
      id: "DOC-004",
      name: "Birth Certificate - Aarav",
      type: "Age Proof",
      status: "Verified",
      uploadDate: "2024-03-10",
      size: "1.5 MB"
    }
  ];

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns: Column<any>[] = [
    { 
      header: "Document Name", 
      accessor: (item) => (
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-text-muted" />
          {item.name}
        </div>
      ),
      className: "font-medium"
    },
    { header: "Type", accessor: "type" },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={item.status === "Verified" ? "success" : "warning"}>
          {item.status}
        </Badge>
      )
    },
    { header: "Upload Date", accessor: "uploadDate" },
    { header: "Size", accessor: "size", className: "text-text-muted text-xs" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents Vault</h1>
          <p className="text-text-muted mt-1">Manage and access your uploaded supporting documents.</p>
        </div>
        <Button className="gap-2">
          <Upload className="w-4 h-4" />
          Upload New Document
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <FileText className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-muted">Total Documents</p>
                <p className="text-2xl font-bold">{documents.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-success/5 border-success/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-success/10">
                <CheckCircle2 className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-muted">Verified</p>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-warning/5 border-warning/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-warning/10">
                <Clock className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-muted">Pending Review</p>
                <p className="text-2xl font-bold">1</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle className="text-lg">Uploaded Files</CardTitle>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <Input 
                placeholder="Search documents..." 
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable 
            data={filteredDocs} 
            columns={columns} 
            actions={["view", "delete"]}
            onView={(item) => console.log("View document", item.id)}
            onDelete={(item, reason) => {
              console.log("Delete document", item.id, "Reason:", reason);
              addToast(`Document ${item.name} deleted successfully. Reason: ${reason}`, "success");
            }}
            totalCount={filteredDocs.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
          />
        </CardContent>
      </Card>
    </div>
  );
}
