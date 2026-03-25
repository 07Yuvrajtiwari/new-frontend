/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { 
  Users, 
  Home, 
  MapPin, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Clock,
  Edit2,
  Plus
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { Badge } from "../../../components/ui/Badge";
import { StatusBadge } from "../../../components/ui/StatusBadge";
import { DataTable, Column } from "../../../components/common/DataTable";
import { Tabs } from "../../../components/ui/Tabs";
import { useAuthStore } from "../../../store/authStore";
import { RegistrationStatus } from "../../../types";

export function FamilyPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("overview");
  const [membersPage, setMembersPage] = useState(1);
  const [membersPageSize, setMembersPageSize] = useState(10);
  const [historyPage, setHistoryPage] = useState(1);
  const [historyPageSize, setHistoryPageSize] = useState(10);

  // Mock data for demonstration
  const familyData = {
    id: "FAM-2024-001",
    status: RegistrationStatus.VERIFIED,
    headOfHousehold: "Yash Tiwari",
    memberCount: 4,
    address: "123 Main St, Sector 4, Gandhinagar, Gujarat",
    lastUpdated: "2024-03-15",
    members: [
      { id: 1, name: "Yash Tiwari", role: "Head", age: 35, gender: "Male", idNumber: "XXXX-XXXX-1234" },
      { id: 2, name: "Priya Tiwari", role: "Spouse", age: 32, gender: "Female", idNumber: "XXXX-XXXX-5678" },
      { id: 3, name: "Aarav Tiwari", role: "Son", age: 8, gender: "Male", idNumber: "XXXX-XXXX-9012" },
      { id: 4, name: "Ananya Tiwari", role: "Daughter", age: 5, gender: "Female", idNumber: "XXXX-XXXX-3456" },
    ],
    houseDetails: {
      type: "Permanent (Pucca)",
      ownership: "Owned",
      rooms: 3,
      electricity: "Yes",
      waterSource: "Piped Water",
    },
    history: [
      { date: "Mar 15, 2024", event: "Annual Verification", description: "Information verified by Case Worker", status: "Completed" },
      { date: "Jan 10, 2024", event: "Member Added", description: "Added Ananya Tiwari to family profile", status: "Completed" },
      { date: "Dec 05, 2023", event: "Initial Registration", description: "Family profile created", status: "Completed" },
    ]
  };

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "members", label: "Family Members" },
    { id: "house", label: "House & Assets" },
    { id: "history", label: "History" },
  ];

  const memberColumns: Column<any>[] = [
    { header: "Name", accessor: "name", className: "font-medium" },
    { 
      header: "Role", 
      accessor: (item) => (
        <Badge variant={item.role === "Head" ? "info" : "default"}>
          {item.role}
        </Badge>
      )
    },
    { header: "Age", accessor: "age" },
    { header: "Gender", accessor: "gender" },
    { header: "ID Number", accessor: "idNumber", className: "font-mono text-xs" },
  ];

  const historyColumns: Column<any>[] = [
    { header: "Date", accessor: "date", className: "text-sm" },
    { header: "Event", accessor: "event", className: "font-medium" },
    { header: "Description", accessor: "description", className: "text-sm" },
    { 
      header: "Status", 
      accessor: (item) => <Badge variant="success">{item.status}</Badge>
    },
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Family Profile</h1>
          <p className="text-text-muted mt-1">Manage your family information and registration status.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={() => navigate(`/citizen/family/registration?mode=edit&familyId=${familyData.id}`)}>
            <Edit2 className="w-4 h-4" />
            Update Details
          </Button>
          <Button className="gap-2" onClick={() => navigate(`/citizen/family/registration?mode=add-member&familyId=${familyData.id}`)}>
            <Plus className="w-4 h-4" />
            Add Member
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Family Summary
            </CardTitle>
            <StatusBadge status={familyData.status} />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Family ID</p>
                <p className="text-lg font-semibold mt-1">{familyData.id}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Head of Household</p>
                <p className="text-lg font-semibold mt-1">{familyData.headOfHousehold}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Members</p>
                <p className="text-lg font-semibold mt-1">{familyData.memberCount}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Last Updated</p>
                <p className="text-lg font-semibold mt-1">{familyData.lastUpdated}</p>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-border flex items-start gap-3">
              <MapPin className="w-5 h-5 text-text-muted mt-0.5" />
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Primary Address</p>
                <p className="mt-1">{familyData.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Recent Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-success/5 border border-success/20">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
              <div>
                <p className="text-sm font-medium">Registration Verified</p>
                <p className="text-xs text-text-muted">Verified on March 15, 2024</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <FileText className="w-5 h-5 text-primary shrink-0" />
              <div>
                <p className="text-sm font-medium">Annual Update Due</p>
                <p className="text-xs text-text-muted">Next update by March 2025</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Tabs 
          tabs={tabs} 
          activeTab={activeTab} 
          onChange={setActiveTab} 
        />

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Household Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Dwelling Type</span>
                    <span className="font-medium">{familyData.houseDetails.type}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Ownership Status</span>
                    <span className="font-medium">{familyData.houseDetails.ownership}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Rooms</span>
                    <span className="font-medium">{familyData.houseDetails.rooms}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-text-muted">Electricity Access</span>
                    <span className="font-medium">{familyData.houseDetails.electricity}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-text-muted">Water Source</span>
                    <span className="font-medium">{familyData.houseDetails.waterSource}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Programme Eligibility</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg border border-border flex items-center justify-between">
                    <div>
                      <p className="font-medium">Food Subsidy Programme</p>
                      <p className="text-xs text-text-muted">Eligible since 2023</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <div className="p-4 rounded-lg border border-border flex items-center justify-between">
                    <div>
                      <p className="font-medium">Education Support Grant</p>
                      <p className="text-xs text-text-muted">Pending verification</p>
                    </div>
                    <Badge variant="warning">Pending</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "members" && (
            <Card>
              <CardContent className="p-0">
                <DataTable 
                  data={familyData.members} 
                  columns={memberColumns} 
                  actions={["edit"]}
                  onEdit={(item) => console.log("Edit member", item.id)}
                  totalCount={familyData.members.length}
                  currentPage={membersPage}
                  pageSize={membersPageSize}
                  onPageChange={setMembersPage}
                  onPageSizeChange={setMembersPageSize}
                />
              </CardContent>
            </Card>
          )}

          {activeTab === "house" && (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Card>
                 <CardHeader>
                   <CardTitle className="text-base">Utilities</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Electricity</span>
                      <Badge variant="success">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Water</span>
                      <Badge variant="success">Piped</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Sanitation</span>
                      <Badge variant="success">Private Toilet</Badge>
                    </div>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader>
                   <CardTitle className="text-base">Assets</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Mobile Phone</span>
                      <span className="text-sm font-medium">2 Devices</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Television</span>
                      <span className="text-sm font-medium">1 Unit</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Two-Wheeler</span>
                      <span className="text-sm font-medium">1 Unit</span>
                    </div>
                 </CardContent>
               </Card>
               <Card>
                 <CardHeader>
                   <CardTitle className="text-base">Land/Agriculture</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Agricultural Land</span>
                      <span className="text-sm font-medium">None</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-muted">Livestock</span>
                      <span className="text-sm font-medium">None</span>
                    </div>
                 </CardContent>
               </Card>
             </div>
          )}

          {activeTab === "history" && (
            <Card>
              <CardContent className="p-0">
                <DataTable 
                  data={familyData.history} 
                  columns={historyColumns} 
                  totalCount={familyData.history.length}
                  currentPage={historyPage}
                  pageSize={historyPageSize}
                  onPageChange={setHistoryPage}
                  onPageSizeChange={setHistoryPageSize}
                />
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}
