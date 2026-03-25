/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";

export function ProgrammeFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">{isEdit ? "Edit Programme" : "Create Programme"}</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Programme Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Programme Name</label>
              <Input placeholder="Enter programme name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Input placeholder="e.g. Education, Health" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Budget</label>
            <Input type="number" placeholder="0.00" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea 
              className="w-full min-h-[100px] rounded-xl border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Enter programme description..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
            <Button className="gap-2">
              <Save className="h-4 w-4" />
              {isEdit ? "Update Programme" : "Create Programme"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
