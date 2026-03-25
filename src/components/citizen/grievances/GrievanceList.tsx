/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { DataTable, Column } from "../../common/DataTable";
import { StatusBadge } from "../../ui/StatusBadge";
import { Button } from "../../ui/Button";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { citizenService } from "../service";

export default function GrievanceList() {
  const navigate = useNavigate();
  const [data, setData] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    citizenService.getGrievances().then(setData).finally(() => setIsLoading(false));
  }, []);

  const columns: Column<any>[] = [
    { header: "ID", accessor: "id" },
    { header: "Subject", accessor: "subject" },
    { header: "Status", accessor: (item) => <StatusBadge status={item.status} />, sortKey: "status" },
    { header: "Date", accessor: "date" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Grievances</h1>
        <Button onClick={() => navigate("/citizen/grievances/add")} className="gap-2">
          <Plus className="h-4 w-4" /> File Grievance
        </Button>
      </div>
      <DataTable 
        data={data} 
        columns={columns} 
        actions={["view"]}
        onView={(item) => navigate(`/citizen/grievances/${item.id}`)}
        totalCount={data.length}
        currentPage={1}
        pageSize={10}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </div>
  );
}
