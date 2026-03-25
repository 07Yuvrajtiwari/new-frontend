/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Users, MapPin, Phone } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";

export function FamilyViewPage() {
  const { uuid } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">The Smith Family</h1>
            <p className="text-text-muted font-mono text-xs">{uuid}</p>
          </div>
        </div>
        <Button onClick={() => navigate(`/family/${uuid}/edit`)} className="gap-2">
          <Edit className="h-4 w-4" />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Family Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Head of Family</p>
                <p className="font-semibold">John Smith</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Status</p>
                <Badge variant="success">Active</Badge>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-text-muted mt-1" />
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Address</p>
                  <p className="text-sm">123 Main St, Springfield</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-text-muted mt-1" />
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Contact</p>
                  <p className="text-sm">+1 234 567 890</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Family Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium">Member {i}</p>
                    <p className="text-xs text-text-muted">Relationship</p>
                  </div>
                  <Badge variant="outline" className="text-[10px]">Verified</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
