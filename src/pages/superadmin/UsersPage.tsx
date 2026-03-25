/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  MoreVertical, 
  Shield, 
  Mail, 
  Phone,
  CheckCircle2,
  XCircle,
  Clock
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";
import { DataTable, Column } from "../../components/common/DataTable";
import { Modal } from "../../components/ui/Modal";
import { useToastStore } from "../../components/ui/Toast";
import { Role } from "../../types";

export function UsersPage() {
  const { addToast } = useToastStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: Role.CITIZEN,
    status: "Active"
  });

  const users = [
    {
      id: "USR-001",
      name: "Admin User",
      email: "admin@shield.gov.in",
      role: Role.SUPER_ADMIN,
      status: "Active",
      lastLogin: "2024-03-22 10:30 AM"
    },
    {
      id: "USR-002",
      name: "Programme Manager",
      email: "manager@shield.gov.in",
      role: Role.PROGRAMME_MANAGER,
      status: "Active",
      lastLogin: "2024-03-21 04:15 PM"
    },
    {
      id: "USR-003",
      name: "Case Worker One",
      email: "worker1@shield.gov.in",
      role: Role.CASE_WORKER,
      status: "Active",
      lastLogin: "2024-03-22 09:00 AM"
    },
    {
      id: "USR-004",
      name: "Citizen User",
      email: "citizen@example.com",
      role: Role.CITIZEN,
      status: "Inactive",
      lastLogin: "2024-03-15 11:20 AM"
    }
  ];

  const getRoleBadge = (role: Role) => {
    switch (role) {
      case Role.SUPER_ADMIN: return <Badge variant="danger">Super Admin</Badge>;
      case Role.PROGRAMME_MANAGER: return <Badge variant="warning">Prog Manager</Badge>;
      case Role.CASE_WORKER: return <Badge variant="info">Case Worker</Badge>;
      case Role.CITIZEN: return <Badge variant="default">Citizen</Badge>;
      default: return <Badge variant="default">{role}</Badge>;
    }
  };

  const columns: Column<any>[] = [
    { 
      header: "User", 
      accessor: (item) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-xs font-bold">
            {item.name.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-sm">{item.name}</p>
            <p className="text-xs text-text-muted">{item.email}</p>
          </div>
        </div>
      )
    },
    { 
      header: "Role", 
      accessor: (item) => getRoleBadge(item.role) 
    },
    { 
      header: "Status", 
      accessor: (item) => (
        <Badge variant={item.status === "Active" ? "success" : "default"}>
          {item.status}
        </Badge>
      )
    },
    { header: "Last Login", accessor: "lastLogin", className: "text-xs text-text-muted" },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-text-muted mt-1">Manage system users, roles, and access permissions.</p>
        </div>
        <Button className="gap-2" onClick={() => setIsAddModalOpen(true)}>
          <UserPlus className="w-4 h-4" />
          Add New User
        </Button>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New System User"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button 
              onClick={() => {
                setIsSubmitting(true);
                setTimeout(() => {
                  setIsSubmitting(false);
                  setIsAddModalOpen(false);
                  addToast("User created successfully", "success");
                }, 1000);
              }}
              disabled={isSubmitting || !newUser.name || !newUser.email}
            >
              {isSubmitting ? "Creating..." : "Create User"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <Input 
              placeholder="e.g. John Doe" 
              value={newUser.name}
              onChange={(e) => setNewUser({...newUser, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email Address</label>
            <Input 
              type="email" 
              placeholder="e.g. john@shield.gov.in" 
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">System Role</label>
            <select 
              className="w-full rounded-xl border border-border bg-white px-3 py-2 text-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
              value={newUser.role}
              onChange={(e) => setNewUser({...newUser, role: e.target.value as Role})}
            >
              <option value={Role.CITIZEN}>Citizen</option>
              <option value={Role.CASE_WORKER}>Case Worker</option>
              <option value={Role.PROGRAMME_MANAGER}>Programme Manager</option>
              <option value={Role.ADMIN}>Admin</option>
            </select>
          </div>
        </div>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-primary/10">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Total Users</p>
            <p className="text-xl font-bold">1,240</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-success/10">
            <CheckCircle2 className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Active</p>
            <p className="text-xl font-bold">1,180</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-warning/10">
            <Clock className="w-5 h-5 text-warning" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Pending</p>
            <p className="text-xl font-bold">45</p>
          </div>
        </Card>
        <Card className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-full bg-error/10">
            <XCircle className="w-5 h-5 text-error" />
          </div>
          <div>
            <p className="text-xs text-text-muted uppercase font-semibold">Inactive</p>
            <p className="text-xl font-bold">15</p>
          </div>
        </Card>
      </div>

      <Card>
        <CardContent className="p-0">
          <DataTable 
            data={users} 
            columns={columns} 
            actions={[]}
            totalCount={1240}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onPageSizeChange={setPageSize}
            onSearch={setSearchQuery}
          />
        </CardContent>
      </Card>
    </div>
  );
}
