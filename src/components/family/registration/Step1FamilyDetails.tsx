/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { User, Phone, Mail, MapPin, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Input } from "../../ui/Input";
import { cn } from "../../../lib/utils";

interface Step1Props {
  data: any;
  onUpdate: (data: any) => void;
  readOnly?: boolean;
  mode?: "add" | "view" | "edit" | "add-member" | "create" | null;
}

export function Step1FamilyDetails({ data, onUpdate, readOnly, mode = "add" }: Step1Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (readOnly) return;
    onUpdate({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8">
      {/* Section 1A: Head of Household */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Primary Contact (Head of Household)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">First Name *</label>
              <Input name="head_first_name" value={data.head_first_name || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Last Name *</label>
              <Input name="head_last_name" value={data.head_last_name || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Middle Name(s)</label>
              <Input name="head_middle_names" value={data.head_middle_names || ""} onChange={handleChange} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Alias / Known As</label>
              <Input name="head_alias" value={data.head_alias || ""} onChange={handleChange} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">National ID (14 digits) *</label>
              <Input 
                name="head_national_id" 
                value={data.head_national_id || ""} 
                onChange={handleChange}
                disabled={readOnly || (mode !== "create" && mode !== "add")} 
                className={cn((readOnly || (mode !== "create" && mode !== "add")) && "bg-slate-50")} 
              />
              <p className="text-[10px] text-text-muted">National ID cannot be changed after account creation.</p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Mother's Maiden Name</label>
              <Input name="head_mothers_maiden_name" value={data.head_mothers_maiden_name || ""} onChange={handleChange} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Date of Birth *</label>
              <Input type="date" name="head_date_of_birth" value={data.head_date_of_birth || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Sex *</label>
              <select 
                name="head_sex" 
                value={data.head_sex || ""} 
                onChange={handleChange}
                disabled={readOnly}
                className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:bg-slate-50"
              >
                <option value="">Select Sex</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 1B: Contact Info */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" />
            Contact Details
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Phone Number *</label>
              <Input type="tel" name="phone" value={data.phone || ""} onChange={handleChange} required maxLength={10} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Email Address *</label>
              <Input type="email" name="email" value={data.email || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 1C: Household Info */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            Household Details
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Total Household Size *</label>
              <Input type="number" name="household_size" value={data.household_size || 1} onChange={handleChange} min={1} required disabled={readOnly} />
            </div>
            <div className="flex items-center gap-3 pt-8">
              <input 
                type="checkbox" 
                name="vulnerability_flag" 
                checked={data.vulnerability_flag || false} 
                onChange={(e) => !readOnly && onUpdate({...data, vulnerability_flag: e.target.checked})}
                disabled={readOnly}
                className="h-5 w-5 rounded border-border text-primary focus:ring-primary/30"
              />
              <label className="text-sm font-semibold">Household Vulnerability Flag</label>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Preferred Payment Option</label>
              <select 
                name="payment_option" 
                value={data.payment_option || ""} 
                onChange={handleChange}
                disabled={readOnly}
                className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:bg-slate-50"
              >
                <option value="">Select Option</option>
                <option value="DIRECT_DEPOSIT">Direct Deposit</option>
                <option value="CHEQUE">Cheque</option>
                <option value="CASH">Cash</option>
                <option value="MOBILE_MONEY">Mobile Money</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Intake Channel</label>
              <Input value="Web Portal" disabled className="bg-slate-50" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 1D: Permanent Address */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Permanent Address
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Search Address</label>
            <Input placeholder="Start typing address..." />
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Address Line 1 *</label>
              <Input name="address_line_1" value={data.address_line_1 || ""} onChange={handleChange} required placeholder="House/Flat No., Building" disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Address Line 2</label>
              <Input name="address_line_2" value={data.address_line_2 || ""} onChange={handleChange} placeholder="Street, Locality" disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Parish / Ward *</label>
              <Input name="parish_ward" value={data.parish_ward || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">District *</label>
              <Input name="district" value={data.district || ""} onChange={handleChange} required disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">PIN Code *</label>
              <Input name="postal_code" value={data.postal_code || ""} onChange={handleChange} required maxLength={6} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Area Type</label>
              <select 
                name="area_classification" 
                value={data.area_classification || ""} 
                onChange={handleChange}
                disabled={readOnly}
                className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:bg-slate-50"
              >
                <option value="">Select Type</option>
                <option value="KMA">Metro (KMA)</option>
                <option value="other_town">Other Town</option>
                <option value="rural">Rural</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Directions to House</label>
            <textarea
              name="directions_to_house"
              value={data.directions_to_house || ""}
              onChange={handleChange}
              disabled={readOnly}
              rows={3}
              className="flex w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:bg-slate-50"
              placeholder="Describe how to reach this house (landmarks, turns, etc.)"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
