/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Briefcase, Users, FileText, Settings } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";

export function ProgrammeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Programme Details</h1>
            <p className="text-text-muted font-mono text-xs">{id}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate(`/admin/programmes/${id}/settings`)} className="gap-2">
            <Settings className="h-4 w-4" />
            Settings
          </Button>
          <Button onClick={() => navigate(`/admin/programmes/${id}/edit`)} className="gap-2">
            <Edit className="h-4 w-4" />
            Edit Programme
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              General Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Programme Name</p>
                <p className="font-semibold text-lg">Education Support Scheme</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Status</p>
                <Badge variant="success">Active</Badge>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Category</p>
                <p className="text-sm">Education</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Budget</p>
                <p className="text-sm font-mono">$500,000</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Description</p>
              <p className="text-sm">Providing financial assistance to students from low-income families for their education expenses.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-text-muted" />
                <span className="text-sm">Enrolled Users</span>
              </div>
              <span className="font-bold">1,240</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-text-muted" />
                <span className="text-sm">Applications</span>
              </div>
              <span className="font-bold">2,150</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
