/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Settings, 
  Shield, 
  Lock, 
  Bell, 
  Globe, 
  Database, 
  Save,
  RefreshCw,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { useToastStore } from "../../components/ui/Toast";
import { cn } from "../../lib/utils";

export function SystemSettingsPage() {
  const { addToast } = useToastStore();
  const [isSaving, setIsSaving] = React.useState(false);
  const [settings, setSettings] = React.useState({
    platformName: "SHIELD - Social Welfare Platform",
    organizationName: "Ministry of Social Justice & Empowerment",
    supportEmail: "support@shield.gov.in",
    selfRegistration: true,
    mfaEnforcement: true,
    autoVerification: false,
  });
  const [initialSettings] = React.useState(settings);

  const isDirty = JSON.stringify(settings) !== JSON.stringify(initialSettings);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      addToast("System settings updated successfully", "success");
    }, 1500);
  };

  const updateSetting = (key: keyof typeof settings, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
          <p className="text-text-muted mt-1">Configure global platform parameters and security policies.</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving || !isDirty} className="gap-2">
          {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Navigation */}
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 bg-primary-light text-primary">
            <Shield className="w-4 h-4" />
            General Configuration
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-text-muted hover:text-text">
            <Lock className="w-4 h-4" />
            Security & Auth
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-text-muted hover:text-text">
            <Bell className="w-4 h-4" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-text-muted hover:text-text">
            <Globe className="w-4 h-4" />
            Localization
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 text-text-muted hover:text-text">
            <Database className="w-4 h-4" />
            Backup & Recovery
          </Button>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Platform Identity</CardTitle>
              <CardDescription>Global branding and identification settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Platform Name</label>
                <Input 
                  value={settings.platformName} 
                  onChange={(e) => updateSetting("platformName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Organization Name</label>
                <Input 
                  value={settings.organizationName} 
                  onChange={(e) => updateSetting("organizationName", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Support Email</label>
                <Input 
                  value={settings.supportEmail} 
                  onChange={(e) => updateSetting("supportEmail", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Registration Policies</CardTitle>
              <CardDescription>Control how citizens register and update their profiles.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <p className="font-medium">Self-Registration</p>
                  <p className="text-xs text-text-muted">Allow citizens to create accounts themselves.</p>
                </div>
                <div 
                  className={cn(
                    "h-6 w-11 rounded-full relative cursor-pointer transition-colors",
                    settings.selfRegistration ? "bg-primary" : "bg-slate-200"
                  )}
                  onClick={() => updateSetting("selfRegistration", !settings.selfRegistration)}
                >
                  <div className={cn(
                    "absolute top-1 h-4 w-4 rounded-full bg-white transition-all",
                    settings.selfRegistration ? "right-1" : "left-1"
                  )} />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <p className="font-medium">MFA Enforcement</p>
                  <p className="text-xs text-text-muted">Require Multi-Factor Authentication for all admin roles.</p>
                </div>
                <div 
                  className={cn(
                    "h-6 w-11 rounded-full relative cursor-pointer transition-colors",
                    settings.mfaEnforcement ? "bg-primary" : "bg-slate-200"
                  )}
                  onClick={() => updateSetting("mfaEnforcement", !settings.mfaEnforcement)}
                >
                  <div className={cn(
                    "absolute top-1 h-4 w-4 rounded-full bg-white transition-all",
                    settings.mfaEnforcement ? "right-1" : "left-1"
                  )} />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg border border-border">
                <div>
                  <p className="font-medium">Automatic Verification</p>
                  <p className="text-xs text-text-muted">Verify registrations automatically if national ID matches records.</p>
                </div>
                <div 
                  className={cn(
                    "h-6 w-11 rounded-full relative cursor-pointer transition-colors",
                    settings.autoVerification ? "bg-primary" : "bg-slate-200"
                  )}
                  onClick={() => updateSetting("autoVerification", !settings.autoVerification)}
                >
                  <div className={cn(
                    "absolute top-1 h-4 w-4 rounded-full bg-white transition-all",
                    settings.autoVerification ? "right-1" : "left-1"
                  )} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-danger/20 bg-danger/5">
            <CardHeader>
              <CardTitle className="text-lg text-danger flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Danger Zone
              </CardTitle>
              <CardDescription>Irreversible system-wide actions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Maintenance Mode</p>
                  <p className="text-xs text-text-muted">Disable public access to the platform for all non-admin users.</p>
                </div>
                <Button variant="outline" className="text-danger border-danger hover:bg-danger hover:text-white">
                  Enable
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
