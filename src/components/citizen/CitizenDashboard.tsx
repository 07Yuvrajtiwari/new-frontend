/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Link } from "react-router-dom";
import { 
  AlertTriangle, 
  ArrowRight, 
  Users, 
  FileText, 
  Briefcase, 
  ClipboardList,
  CheckCircle2,
  Clock
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuthStore } from "../../store/authStore";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/Card";
import { StatusBadge } from "../ui/StatusBadge";

export function CitizenDashboard() {
  const { user, familyDetails } = useAuthStore();
  
  // Mocking registration status for now
  const registrationStatus = familyDetails?.registration_status || 'draft';
  const isRegistrationIncomplete = registrationStatus === 'draft';

  const quickActions = [
    { label: "Edit Family", icon: Users, path: "/family", color: "bg-blue-50 text-blue-600" },
    { label: "View Documents", icon: FileText, path: "/documents", color: "bg-purple-50 text-purple-600" },
    { label: "My Programmes", icon: Briefcase, path: "/programmes", color: "bg-emerald-50 text-emerald-600" },
    { label: "Submit Grievance", icon: ClipboardList, path: "/grievances", color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="space-y-8">
      {/* Warning Banner */}
      {isRegistrationIncomplete && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border-l-4 border-amber-500 bg-gradient-to-r from-amber-50 to-orange-50 p-6 shadow-sm"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-amber-100 p-2 text-amber-600">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-amber-900">Family Registration Incomplete</h2>
                <p className="text-sm text-amber-800">
                  Your family profile is missing required information. Please complete your registration to access all services.
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
                  <div className="flex items-center gap-1.5 text-amber-700">
                    <div className="h-4 w-4 rounded-full border border-amber-300 flex items-center justify-center">1</div>
                    Family Details
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <div className="h-4 w-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px]">2</div>
                    Family Members
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <div className="h-4 w-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px]">3</div>
                    House Details
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <div className="h-4 w-4 rounded-full border border-slate-300 flex items-center justify-center text-[10px]">4</div>
                    Documents
                  </div>
                </div>
              </div>
            </div>
            <Button asChild className="bg-amber-600 hover:bg-amber-700 text-white border-none shadow-lg shadow-amber-200">
              <Link to="/family/register">
                Complete Registration
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      )}

      {/* Welcome Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-none bg-gradient-to-br from-primary to-primary-dark text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 h-64 w-64 rounded-full bg-white/5 blur-3xl" />
          <CardContent className="p-8 relative z-10">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-primary-light/80 mb-6 max-w-md">
              You can manage your family details, apply for programmes, and track your benefits from this dashboard.
            </p>
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-light/60">Family ID</p>
                <p className="text-lg font-mono font-bold">{user?.family_id || 'F-XXXXX'}</p>
              </div>
              <div className="rounded-lg bg-white/10 px-4 py-2 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-light/60">Status</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-sm font-bold capitalize">{registrationStatus.replace(/_/g, ' ')}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Family Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-text-muted">Total Members</span>
              <span className="font-bold">1</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-text-muted">Household Size</span>
              <span className="font-bold">1</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-text-muted">Active Benefits</span>
              <span className="font-bold text-primary">0</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-bold text-text mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {quickActions.map((action, i) => (
            <Link key={i} to={action.path}>
              <Card className="hover:border-primary transition-all group">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className={cn("mb-4 rounded-2xl p-4 transition-transform group-hover:scale-110", action.color)}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-bold text-text">{action.label}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
          <Button variant="ghost" size="sm">View All</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {[
              { title: "Account Created", date: "Today, 10:30 AM", icon: CheckCircle2, type: "success" },
              { title: "Login Successful", date: "Yesterday, 04:15 PM", icon: Clock, type: "info" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className={cn(
                  "mt-1 rounded-full p-1.5",
                  activity.type === 'success' ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
                )}>
                  <activity.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text">{activity.title}</p>
                  <p className="text-xs text-text-muted">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
