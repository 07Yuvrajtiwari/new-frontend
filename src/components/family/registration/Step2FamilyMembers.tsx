/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Plus, Trash2, User, Heart, Briefcase, GraduationCap, Stethoscope, FileCheck, MapPin, ChevronDown, ChevronUp, Eye, Edit2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { Input } from "../../ui/Input";
import { Badge } from "../../ui/Badge";
import { cn } from "../../../lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Step2Props {
  members: any[];
  onUpdate: (members: any[]) => void;
  readOnly?: boolean;
  mode?: "add" | "view" | "edit" | "add-member" | "create" | null;
  autoAdd?: boolean;
}

export function Step2FamilyMembers({ members, onUpdate, readOnly, mode = "add", autoAdd }: Step2Props) {
  const [isAdding, setIsAdding] = React.useState(autoAdd || false);
  const [editingIndex, setEditingIndex] = React.useState<number | null>(null);
  const [currentMember, setCurrentMember] = React.useState<any>({});
  const [showAdditional, setShowAdditional] = React.useState(autoAdd || false);

  React.useEffect(() => {
    if (autoAdd) {
      setIsAdding(true);
      setShowAdditional(true);
      setCurrentMember({});
      setEditingIndex(null);
    } else if (!readOnly) {
      setIsAdding(false);
      setShowAdditional(false);
    }
  }, [autoAdd, readOnly]);

  const handleSaveMember = () => {
    if (readOnly) return;
    if (editingIndex !== null) {
      const newMembers = [...members];
      newMembers[editingIndex] = currentMember;
      onUpdate(newMembers);
      setEditingIndex(null);
    } else {
      onUpdate([...members, currentMember]);
    }
    setCurrentMember({});
    setIsAdding(false);
  };

  const handleEdit = (index: number) => {
    setCurrentMember(members[index]);
    setEditingIndex(index);
    setIsAdding(true);
    setShowAdditional(true);
  };

  const handleDelete = (index: number) => {
    if (readOnly) return;
    onUpdate(members.filter((_, i) => i !== index));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (readOnly) return;
    setCurrentMember({ ...currentMember, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8">
      {/* Members List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {members.map((member, i) => (
          <Card key={i} className="group relative overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold">
                {member.first_name?.[0]}{member.last_name?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-text truncate">{member.first_name} {member.last_name}</h4>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-text-muted capitalize">{member.relationship_to_head?.replace(/_/g, ' ')}</p>
                  {member.status && (
                    <Badge variant={member.status === "active" ? "success" : "warning"} className="text-[10px] py-0 h-4">
                      {member.status}
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(i)}>
                  {readOnly ? <Eye className="h-4 w-4" /> : <Edit2 className="h-4 w-4" />}
                </Button>
                {!readOnly && (
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-danger hover:bg-red-50" onClick={() => handleDelete(i)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        
        {!isAdding && !readOnly && (
          <button
            onClick={() => {
              setIsAdding(true);
              setCurrentMember({});
              setEditingIndex(null);
            }}
            className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-6 hover:border-primary hover:bg-primary-light/30 transition-all group"
          >
            <div className="mb-2 rounded-full bg-slate-100 p-3 text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
              <Plus className="h-6 w-6" />
            </div>
            <span className="text-sm font-bold text-text-muted group-hover:text-primary">Add Family Member</span>
          </button>
        )}
      </div>

      {/* Member Form */}
      {isAdding && (
        <Card className="border-primary/20 shadow-lg">
          <CardHeader className="border-b border-border bg-slate-50/50">
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              {editingIndex !== null ? "Edit Member" : "Add New Member"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-8">
            {/* Section 2A: Personal Info */}
            <div className="space-y-4">
              <h5 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Personal Details
              </h5>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-muted">First Name *</label>
                  <Input name="first_name" value={currentMember.first_name || ""} onChange={handleChange} required disabled={readOnly} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-muted">Last Name *</label>
                  <Input name="last_name" value={currentMember.last_name || ""} onChange={handleChange} required disabled={readOnly} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-muted">Date of Birth *</label>
                  <Input type="date" name="date_of_birth" value={currentMember.date_of_birth || ""} onChange={handleChange} required disabled={readOnly} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-text-muted">Relationship to Head *</label>
                  <select 
                    name="relationship_to_head" 
                    value={currentMember.relationship_to_head || ""} 
                    onChange={handleChange}
                    disabled={readOnly}
                    className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-primary/30 outline-none disabled:bg-slate-50"
                  >
                    <option value="">Select Relationship</option>
                    <option value="spouse">Spouse</option>
                    <option value="child">Child</option>
                    <option value="parent">Parent</option>
                    <option value="sibling">Sibling</option>
                    <option value="grandparent">Grandparent</option>
                    <option value="other_family">Other Family</option>
                  </select>
                </div>
                {mode === "edit" && editingIndex !== null && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">Member Status</label>
                    <select 
                      name="status" 
                      value={currentMember.status || "active"} 
                      onChange={handleChange}
                      disabled={readOnly}
                      className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-primary/30 outline-none disabled:bg-slate-50"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="deceased">Deceased</option>
                      <option value="transferred_out">Transferred Out</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Section 2B: Additional Details Toggle */}
            <div className="border-t border-border pt-6">
              <button 
                type="button"
                onClick={() => setShowAdditional(!showAdditional)}
                className="flex items-center justify-between w-full text-sm font-bold text-primary hover:bg-primary-light/50 p-2 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Plus className={cn("h-4 w-4 transition-transform", showAdditional && "rotate-45")} />
                  Additional Details (ID, Employment, Health, Education)
                </div>
                {showAdditional ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {showAdditional && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-8 mt-6 overflow-hidden"
                >
                  {/* ID Details */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                      <FileCheck className="h-4 w-4" />
                      Identification
                    </h5>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-text-muted">National ID</label>
                        <Input 
                          name="national_id" 
                          value={currentMember.national_id || ""} 
                          onChange={handleChange} 
                          maxLength={14} 
                          disabled={readOnly || (mode === "edit" && editingIndex !== null)} 
                          className={cn((readOnly || (mode === "edit" && editingIndex !== null)) && "bg-slate-50")}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-text-muted">ID Type</label>
                        <select 
                          name="id_type" 
                          value={currentMember.id_type || ""} 
                          onChange={handleChange} 
                          disabled={readOnly}
                          className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm disabled:bg-slate-50"
                        >
                          <option value="">None</option>
                          <option value="passport">Passport</option>
                          <option value="drivers_license">Driver's License</option>
                          <option value="senior_citizen_id">Senior Citizen ID</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Employment */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                      <Briefcase className="h-4 w-4" />
                      Employment & Contact
                    </h5>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-text-muted">Occupation</label>
                        <Input name="occupation" value={currentMember.occupation || ""} onChange={handleChange} disabled={readOnly} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-text-muted">Annual Income (₹)</label>
                        <Input type="number" name="annual_income" value={currentMember.annual_income || ""} onChange={handleChange} disabled={readOnly} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Section 2G: Address */}
            <div className="space-y-4 border-t border-border pt-6">
              <h5 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Current Address
              </h5>
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  name="use_family_address" 
                  checked={currentMember.use_family_address || false} 
                  onChange={(e) => !readOnly && setCurrentMember({...currentMember, use_family_address: e.target.checked})}
                  disabled={readOnly}
                  className="h-5 w-5 rounded border-border text-primary"
                />
                <label className="text-sm font-semibold">Same as Family Address</label>
              </div>
              
              {!currentMember.use_family_address && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">Address Line 1 *</label>
                    <Input name="address_line_1" value={currentMember.address_line_1 || ""} onChange={handleChange} disabled={readOnly} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">Address Line 2</label>
                    <Input name="address_line_2" value={currentMember.address_line_2 || ""} onChange={handleChange} disabled={readOnly} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">Parish/Ward</label>
                    <Input name="parish_ward" value={currentMember.parish_ward || ""} onChange={handleChange} disabled={readOnly} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">District *</label>
                    <Input name="district" value={currentMember.district || ""} onChange={handleChange} disabled={readOnly} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text-muted">Postal Code</label>
                    <Input name="postal_code" value={currentMember.postal_code || ""} onChange={handleChange} disabled={readOnly} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button variant="ghost" onClick={() => setIsAdding(false)}>
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && (
                <Button onClick={handleSaveMember}>
                  {editingIndex !== null ? "Update Member" : "Save Member"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
