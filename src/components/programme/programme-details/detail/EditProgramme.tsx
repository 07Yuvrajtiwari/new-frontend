/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, X, Briefcase, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../../ui/Card";
import { Button } from "../../../ui/Button";
import { Input } from "../../../ui/Input";
import { programmeService } from "../../service";
import { useToastStore } from "../../../ui/Toast";
import { motion } from "motion/react";

export default function EditProgramme() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [programme, setProgramme] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  React.useEffect(() => {
    const fetchProgramme = async () => {
      if (!id) return;
      try {
        const data = await programmeService.getProgrammeById(id);
        setProgramme(data);
      } catch (error) {
        console.error("Failed to fetch programme", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProgramme();
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setSaving(true);
    try {
      await programmeService.updateProgramme(id, programme);
      addToast("Programme updated successfully", "success");
      navigate(`/programme/programme-details/${id}`);
    } catch (error) {
      addToast("Failed to update programme", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]">Loading programme details...</div>;
  }

  if (!programme) {
    return <div className="text-center p-20">Programme not found.</div>;
  }

  return (
    <div className="space-y-8 p-4 md:p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => navigate(`/programme/programme-details/${id}`)}
            className="rounded-full h-10 w-10 border border-border bg-white shadow-sm hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Edit Programme</h1>
            <p className="text-text-muted mt-1 font-mono text-xs uppercase tracking-widest">{programme.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="rounded-xl gap-2"
            onClick={() => navigate(`/programme/programme-details/${id}`)}
          >
            <X className="h-4 w-4" /> Cancel
          </Button>
          <Button 
            className="rounded-xl gap-2 shadow-lg shadow-primary/20"
            onClick={handleSave}
            disabled={saving}
          >
            <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="md:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="border-b border-border bg-slate-50/50">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" /> Programme Details
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Programme Name</label>
              <Input 
                value={programme.name} 
                onChange={(e) => setProgramme({ ...programme, name: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Description</label>
              <textarea 
                value={programme.description}
                onChange={(e) => setProgramme({ ...programme, description: e.target.value })}
                className="w-full min-h-[120px] p-4 rounded-xl border border-border bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none resize-none"
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-8">
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="border-b border-border bg-slate-50/50">
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Budget</label>
                <Input 
                  value={programme.budget} 
                  onChange={(e) => setProgramme({ ...programme, budget: e.target.value })}
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider">Frequency</label>
                <Input 
                  value={programme.frequency} 
                  onChange={(e) => setProgramme({ ...programme, frequency: e.target.value })}
                  className="h-12 rounded-xl"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
}
