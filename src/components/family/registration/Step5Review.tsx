/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Edit2, CheckCircle2, Users, Home, FileText, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { cn } from "../../../lib/utils";

interface Step5Props {
  formData: any;
  onEditStep: (step: number) => void;
  readOnly?: boolean;
  mode?: "add" | "view" | "edit" | "add-member" | "create" | null;
}

export function Step5Review({ formData, onEditStep, readOnly, mode = "add" }: Step5Props) {
  const SectionHeader = ({ title, icon: Icon, step }: { title: string, icon: any, step: number }) => (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-bold text-text flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        {title}
      </h3>
      {!readOnly && (
        <Button variant="ghost" size="sm" onClick={() => onEditStep(step)} className="text-primary font-bold">
          <Edit2 className="mr-2 h-4 w-4" />
          Edit
        </Button>
      )}
    </div>
  );

  const DataItem = ({ label, value }: { label: string, value: any }) => (
    <div className="space-y-1">
      <p className="text-xs font-bold uppercase tracking-wider text-text-muted">{label}</p>
      <p className="text-sm font-medium text-text">{value || "—"}</p>
    </div>
  );

  return (
    <div className="space-y-10">
      {!readOnly && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 flex items-start gap-4">
          <div className="rounded-full bg-emerald-100 p-2 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-emerald-900">Ready for Submission</h2>
            <p className="text-sm text-emerald-800">
              Please review all the information below. Once submitted, your registration will be sent for verification and you won't be able to make further changes until it's reviewed.
            </p>
          </div>
        </div>
      )}

      {/* Family Details */}
      <section>
        <SectionHeader title="Family Details" icon={Users} step={1} />
        <Card>
          <CardContent className="p-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <DataItem label="Head Name" value={`${formData.family.head_first_name} ${formData.family.head_last_name}`} />
            <DataItem label="National ID" value={formData.family.head_national_id} />
            <DataItem label="Phone" value={formData.family.phone} />
            <DataItem label="Email" value={formData.family.email} />
            <DataItem label="Household Size" value={formData.family.household_size} />
            <DataItem label="Vulnerability" value={formData.family.vulnerability_flag ? "Yes" : "No"} />
            <div className="md:col-span-3 pt-4 border-t border-border">
              <DataItem label="Permanent Address" value={`${formData.family.address_line_1}, ${formData.family.parish_ward}, ${formData.family.district}, ${formData.family.postal_code}`} />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Members */}
      <section>
        <SectionHeader title="Family Members" icon={User} step={2} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {formData.members.map((member: any, i: number) => (
            <Card key={i}>
              <CardContent className="p-4 flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                  {member.first_name?.[0]}{member.last_name?.[0]}
                </div>
                <div>
                  <p className="font-bold text-text">{member.first_name} {member.last_name}</p>
                  <p className="text-xs text-text-muted capitalize">{member.relationship_to_head}</p>
                </div>
              </CardContent>
            </Card>
          ))}
          {formData.members.length === 0 && (
            <p className="text-sm text-text-muted italic">No additional members added.</p>
          )}
        </div>
      </section>

      {/* House Details */}
      <section>
        <SectionHeader title="House Details" icon={Home} step={3} />
        <Card>
          <CardContent className="p-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <DataItem label="Tenure" value={formData.house.dwelling_tenure} />
            <DataItem label="Rooms" value={formData.house.rooms_available} />
            <DataItem label="Water Source" value={formData.house.water_source} />
            <DataItem label="Electricity" value={formData.house.pays_for_electricity ? "Paid" : "Not Paid"} />
            <DataItem label="Internet" value={formData.house.has_internet ? "Available" : "No"} />
            <DataItem label="Car" value={formData.house.has_car ? "Yes" : "No"} />
          </CardContent>
        </Card>
      </section>

      {/* Documents */}
      <section>
        <SectionHeader title="Documents" icon={FileText} step={4} />
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {formData.documents.map((doc: any) => (
                <div key={doc.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-text-muted" />
                    <span className="text-sm font-medium">{doc.name}</span>
                  </div>
                  <span className="text-xs text-text-muted">{doc.type}</span>
                </div>
              ))}
              {formData.documents.length === 0 && (
                <div className="p-8 text-center text-sm text-text-muted italic">
                  No documents uploaded.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
