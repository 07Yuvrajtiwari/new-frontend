/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { DataTable, Column } from "../../common/DataTable";
import { StatusBadge } from "../../ui/StatusBadge";
import { useNavigate } from "react-router-dom";
import { adminService } from "../service";

export default function UserList() {
  const navigate = useNavigate();
  const [data, setData] = React.useState<any[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    adminService.getUsers().then(setData).finally(() => setIsLoading(false));
  }, []);

  const columns: Column<any>[] = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Role", accessor: "role" },
    { header: "Status", accessor: (item) => <StatusBadge status={item.status} />, sortKey: "status" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">User Management</h1>
      <DataTable 
        data={data} 
        columns={columns} 
        actions={["view"]}
        onView={(item) => navigate(`/admin/users/${item.id}`)}
        totalCount={data.length}
        currentPage={1}
        pageSize={10}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
      />
    </div>
  );
}
