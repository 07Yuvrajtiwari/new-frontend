/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Home, Zap, Droplets, Car, Laptop, Smartphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Input } from "../../ui/Input";
import { cn } from "../../../lib/utils";

interface Step3Props {
  data: any;
  onUpdate: (data: any) => void;
  readOnly?: boolean;
  mode?: "add" | "view" | "edit" | "add-member" | "create" | null;
}

export function Step3HouseDetails({ data, onUpdate, readOnly, mode = "add" }: Step3Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (readOnly) return;
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    onUpdate({ ...data, [e.target.name]: value });
  };

  const Switch = ({ name, label, icon: Icon }: { name: string, label: string, icon?: any }) => (
    <div className={cn(
      "flex items-center justify-between p-3 rounded-xl border border-border bg-white transition-colors",
      !readOnly && "hover:border-primary"
    )}>
      <div className="flex items-center gap-3">
        {Icon && <Icon className="h-4 w-4 text-primary" />}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <input 
        type="checkbox" 
        name={name} 
        checked={data[name] || false} 
        onChange={handleChange}
        disabled={readOnly}
        className="h-5 w-10 rounded-full bg-slate-200 checked:bg-primary appearance-none cursor-pointer relative transition-colors before:content-[''] before:absolute before:h-4 before:w-4 before:bg-white before:rounded-full before:top-0.5 before:left-0.5 checked:before:left-5 before:transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Section 3A: Dwelling */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Home className="h-5 w-5 text-primary" />
            Dwelling Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Dwelling Tenure *</label>
              <select name="dwelling_tenure" value={data.dwelling_tenure || ""} onChange={handleChange} disabled={readOnly} className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm disabled:bg-slate-50">
                <option value="">Select Tenure</option>
                <option value="own">Own</option>
                <option value="rent">Rent</option>
                <option value="lease">Lease</option>
                <option value="government_rent">Government Rent</option>
                <option value="live_rent_free">Live Rent Free</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Outer Wall Material *</label>
              <select name="outer_wall_material" value={data.outer_wall_material || ""} onChange={handleChange} disabled={readOnly} className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm disabled:bg-slate-50">
                <option value="">Select Material</option>
                <option value="concrete">Concrete</option>
                <option value="brick">Brick</option>
                <option value="stone">Stone</option>
                <option value="wood">Wood</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Number of Rooms *</label>
              <Input type="number" name="rooms_available" value={data.rooms_available || ""} onChange={handleChange} min={0} disabled={readOnly} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Weekly Family Spending (₹) *</label>
              <Input type="number" name="weekly_family_spending" value={data.weekly_family_spending || ""} onChange={handleChange} disabled={readOnly} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Section 3B & 3C: Utilities & Water */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader className="border-b border-border bg-slate-50/50">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              Utilities
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <Switch name="has_landline" label="Has Landline Phone" />
            <Switch name="has_internet" label="Has Internet Connection" />
            <Switch name="pays_for_electricity" label="Pays For Electricity" />
            <div className="space-y-1 pt-2">
              <label className="text-xs font-bold text-text-muted">Electricity Source</label>
              <select name="electricity_source" value={data.electricity_source || ""} onChange={handleChange} disabled={readOnly} className="flex h-9 w-full rounded-lg border border-border bg-white px-3 py-1 text-sm disabled:bg-slate-50">
                <option value="">Select Source</option>
                <option value="electricity">Grid Electricity</option>
                <option value="kerosene">Kerosene/Lantern</option>
                <option value="other">Other</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="border-b border-border bg-slate-50/50">
            <CardTitle className="text-base flex items-center gap-2">
              <Droplets className="h-4 w-4 text-primary" />
              Water & Sanitation
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-muted">Water Source</label>
              <select name="water_source" value={data.water_source || ""} onChange={handleChange} disabled={readOnly} className="flex h-9 w-full rounded-lg border border-border bg-white px-3 py-1 text-sm disabled:bg-slate-50">
                <option value="">Select Source</option>
                <option value="indoor_tap">Indoor Tap</option>
                <option value="outdoor_pipe">Outdoor Pipe</option>
                <option value="well">Well</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-text-muted">Toilet Facility</label>
              <select name="toilet_facility" value={data.toilet_facility || ""} onChange={handleChange} disabled={readOnly} className="flex h-9 w-full rounded-lg border border-border bg-white px-3 py-1 text-sm disabled:bg-slate-50">
                <option value="">Select Facility</option>
                <option value="water_closet_sewer">Water Closet (Sewer)</option>
                <option value="pit">Pit Latrine</option>
                <option value="none">None</option>
              </select>
            </div>
            <Switch name="is_shared_toilet" label="Shared Toilet?" />
          </CardContent>
        </Card>
      </div>

      {/* Section 3D & 3E: Assets & Appliances */}
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <Car className="h-5 w-5 text-primary" />
            Major Assets & Appliances
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Switch name="has_car" label="Car / Four-Wheeler" icon={Car} />
            <Switch name="has_bike" label="Motorcycle / Bike" />
            <Switch name="has_laptop" label="Laptop" icon={Laptop} />
            <Switch name="has_desktop" label="Desktop Computer" />
            <Switch name="has_washing_machine" label="Washing Machine" />
            <Switch name="has_refrigerator" label="Refrigerator" />
            <Switch name="has_ac" label="Air Conditioner" />
            <Switch name="has_gas_stove" label="Gas Stove / LPG" />
            <Switch name="has_electric_stove" label="Electric Stove" />
            <Switch name="has_fan" label="Fan" />
            <Switch name="has_water_heater" label="Water Heater" />
            <Switch name="has_smartphone" label="Smartphone" icon={Smartphone} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
