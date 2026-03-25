/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Users, 
  Briefcase, 
  MessageSquare, 
  FileText, 
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { useNavigate } from "react-router-dom";
import { citizenService } from "../service";
import { Loader } from "../../ui/Loader";

export default function CitizenDashboard() {
  const navigate = useNavigate();
  const [data, setData] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    citizenService.getDashboardData().then(setData).finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <div className="flex justify-center p-12"><Loader size={40} /></div>;

  const stats = [
    { label: "Family Status", value: data.familyStatus, icon: Users, color: "text-emerald-600", bg: "bg-emerald-50", link: "/citizen/family" },
    { label: "Enrolled Programmes", value: data.enrolledProgrammes, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50", link: "/citizen/programmes" },
    { label: "Pending Grievances", value: data.pendingGrievances, icon: MessageSquare, color: "text-amber-600", bg: "bg-amber-50", link: "/citizen/grievances" },
    { label: "Recent Documents", value: data.recentDocuments, icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50", link: "/citizen/documents" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-text">Welcome back!</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate(stat.link)}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-muted">{stat.label}</p>
                  <h3 className="text-2xl font-bold text-text capitalize">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-50">
              <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Family Verified</p>
                <p className="text-xs text-text-muted">Your family registration has been verified.</p>
              </div>
              <p className="text-xs text-text-muted">2 days ago</p>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-50">
              <div className="h-10 w-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                <Clock className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold">Programme Application</p>
                <p className="text-xs text-text-muted">Applied for Social Safety Net programme.</p>
              </div>
              <p className="text-xs text-text-muted">5 days ago</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-primary text-white border-none shadow-lg shadow-primary/20">
          <CardContent className="p-8 flex flex-col h-full justify-between">
            <div>
              <h3 className="text-xl font-bold">Need Assistance?</h3>
              <p className="text-white/80 mt-2">If you have any issues with your registration or benefits, you can file a grievance and our team will help you.</p>
            </div>
            <Button variant="secondary" className="w-full mt-8 bg-white text-primary hover:bg-white/90 gap-2" onClick={() => navigate("/citizen/grievances/add")}>
              <MessageSquare className="h-4 w-4" /> File a Grievance
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
