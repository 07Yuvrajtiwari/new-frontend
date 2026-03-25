/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useState, useEffect } from "react";
import { 
  MapPin,
  Eye,
  Edit,
  UserPlus,
  Plus
} from "lucide-react";
import { DataTable, Column } from "../common/DataTable";
import { StatusBadge } from "../ui/StatusBadge";
import { Button } from "../ui/Button";
import { RegistrationStatus } from "../../types";
import { useNavigate } from "react-router-dom";
import { familyService } from "./service";

interface FamilyListItem {
  uuid: string;
  head_name: string;
  members_count: number;
  district: string;
  status: RegistrationStatus;
  lastUpdated: string;
}

export default function FamilyList() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [data, setData] = useState<FamilyListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const result = await familyService.getFamilies();
        // Map mock data to component interface
        const mapped = result.map(f => ({
          uuid: f.uuid,
          head_name: f.head_name,
          members_count: f.members_count,
          district: f.district,
          status: f.status as RegistrationStatus,
          lastUpdated: "2024-03-24"
        }));
        setData(mapped);
      } catch (error) {
        console.error("Failed to load families", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const columns: Column<FamilyListItem>[] = [
    { header: "Family ID", accessor: "uuid", sortable: true },
    { header: "Head of Household", accessor: "head_name", sortable: true },
    { header: "Members", accessor: "members_count", sortable: true },
    { 
      header: "Location", 
      accessor: (item) => (
        <div className="flex items-center gap-1 text-text-muted">
          <MapPin className="w-3 h-3" />
          {item.district}
        </div>
      ),
      sortable: true,
      sortKey: "district"
    },
    { 
      header: "Status", 
      accessor: (item) => <StatusBadge status={item.status} />,
      sortable: true,
      sortKey: "status"
    },
    { header: "Last Updated", accessor: "lastUpdated", sortable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">Families</h1>
        <Button onClick={() => navigate("/family/new")} className="gap-2">
          <Plus className="h-4 w-4" /> Add Family
        </Button>
      </div>
      <DataTable 
        data={data} 
        columns={columns} 
        actions={["view", "edit"]}
        onView={(item) => navigate(`/family/${item.uuid}`)}
        onEdit={(item) => navigate(`/family/${item.uuid}/edit`)}
        totalCount={data.length}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={setCurrentPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}
