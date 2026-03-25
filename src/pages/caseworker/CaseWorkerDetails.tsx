/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Award, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  Briefcase,
  Shield,
  Edit,
  Trash2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { DeleteConfirmationModal } from "../../components/common/DeleteConfirmationModal";
import { useToastStore } from "../../components/ui/Toast";

interface CaseWorker {
  id: string;
  name: string;
  email: string;
  phone: string;
  region: string;
  activeCases: number;
  completedCases: number;
  efficiency: number;
  status: "ACTIVE" | "INACTIVE";
  rating: number;
  joinedDate: string;
  specialization: string[];
}

export default function CaseWorkerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  // Mock data - in a real app, fetch by ID
  const caseWorker: CaseWorker = {
    id: id || "cw1",
    name: "Sarah Johnson",
    email: "sarah.j@shield.gov",
    phone: "+1 (555) 123-4567",
    region: "North District",
    activeCases: 12,
    completedCases: 145,
    efficiency: 94,
    status: "ACTIVE",
    rating: 4.8,
    joinedDate: "Jan 12, 2023",
    specialization: ["Child Welfare", "Family Support", "Crisis Intervention"]
  };

  const handleDelete = async (reason: string) => {
    setIsDeleting(true);
    try {
      // In a real app, call service to delete
      console.log(`Deleting caseworker ${caseWorker.name} for reason: ${reason}`);
      addToast(`Caseworker "${caseWorker.name}" has been deleted successfully`, "success");
      navigate("/admin/caseworkers");
    } catch (error) {
      console.error("Failed to delete caseworker", error);
      addToast("Failed to delete caseworker", "error");
    } finally {
      setIsDeleting(false);
      setIsDeleteModalOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text">{caseWorker.name}</h1>
            <p className="text-text-muted">Case Worker Profile • {caseWorker.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Edit className="h-4 w-4" />
            Edit Profile
          </Button>
          <Button 
            variant="outline" 
            className="gap-2 text-danger hover:text-danger hover:bg-danger/5 border-danger/20"
            onClick={() => setIsDeleteModalOpen(true)}
            disabled={isDeleting}
          >
            <Trash2 className="h-4 w-4" />
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <div className="h-32 bg-primary relative">
              <div className="absolute -bottom-12 left-6 h-24 w-24 rounded-2xl bg-white p-1 shadow-lg">
                <div className="h-full w-full rounded-xl bg-primary-light flex items-center justify-center text-primary font-bold text-3xl">
                  {caseWorker.name[0]}
                </div>
              </div>
            </div>
            <CardContent className="pt-16 pb-6 px-6 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold">{caseWorker.name}</h2>
                  <StatusBadge status={caseWorker.status} />
                </div>
                <div className="flex flex-wrap gap-2">
                  {caseWorker.specialization.map((spec, i) => (
                    <Badge key={i} variant="info" className="border-none">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-text-muted" />
                  <span>{caseWorker.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-text-muted" />
                  <span>{caseWorker.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-text-muted" />
                  <span>{caseWorker.region}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-text-muted" />
                  <span>Joined {caseWorker.joinedDate}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Efficiency Score</span>
                  <span className="font-bold">{caseWorker.efficiency}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-success rounded-full" 
                    style={{ width: `${caseWorker.efficiency}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                  <p className="text-xs text-text-muted">Active Cases</p>
                  <p className="text-xl font-bold text-primary">{caseWorker.activeCases}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                  <p className="text-xs text-text-muted">Closed Cases</p>
                  <p className="text-xl font-bold text-success">{caseWorker.completedCases}</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-amber-50 border border-amber-100">
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-amber-500" />
                  <span className="text-sm font-medium">Average Rating</span>
                </div>
                <span className="text-lg font-bold text-amber-600">{caseWorker.rating} / 5.0</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Current Active Cases</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-primary/30 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-primary-light group-hover:text-primary transition-colors">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-bold text-text">Case #2024-00{i}</p>
                        <p className="text-xs text-text-muted">Family: Thompson • Last updated 2 days ago</p>
                      </div>
                    </div>
                    <Badge variant="info" className="bg-blue-50 text-blue-600 border-blue-100">In Progress</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                {[
                  { title: "Case Closed", desc: "Successfully closed Case #2023-145", time: "3 hours ago", icon: Shield, color: "bg-success" },
                  { title: "Home Visit", desc: "Completed home visit for Case #2024-002", time: "Yesterday", icon: MapPin, color: "bg-blue-500" },
                  { title: "Report Submitted", desc: "Submitted monthly progress report", time: "2 days ago", icon: TrendingUp, color: "bg-amber-500" },
                ].map((activity, i) => (
                  <div key={i} className="flex gap-4 relative">
                    <div className={`h-10 w-10 rounded-full ${activity.color} flex items-center justify-center text-white z-10 shrink-0`}>
                      <activity.icon className="h-5 w-5" />
                    </div>
                    <div className="pt-1">
                      <p className="font-bold text-text">{activity.title}</p>
                      <p className="text-sm text-text-muted">{activity.desc}</p>
                      <p className="text-xs text-text-muted mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        itemName={caseWorker.name}
        isDeleting={isDeleting}
      />
    </div>
  );
}
