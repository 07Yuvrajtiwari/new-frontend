/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Briefcase, 
  Calendar, 
  User, 
  Users, 
  Clock, 
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  FileText,
  Upload,
  Send,
  X,
  ShieldCheck,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Modal } from "../../components/ui/Modal";
import { Input } from "../../components/ui/Input";
import { useAuthStore } from "../../store/authStore";
import { useToastStore } from "../../components/ui/Toast";
import { Case, CaseStatus } from "../../types/case";
import { cn } from "../../lib/utils";

// Mock data for a single case
const MOCK_CASE: Case = {
  uuid: "case-001",
  case_number: "CASE-2024-001",
  programme_id: "prog-001",
  programme_name: "Universal Basic Income",
  subject_type: "family",
  subject_id: "fam-001",
  subject_name: "The Smith Family",
  origin_type: "ENROLLMENT",
  assigned_worker_id: "worker-123",
  status: "IN_PROGRESS",
  priority: "HIGH",
  remarks: "Initial assessment pending",
  due_date: "2024-03-25T10:00:00Z",
  completed_at: null,
  created_at: "2024-03-20T09:00:00Z",
  created_by: "system",
  updated_at: "2024-03-21T14:30:00Z",
  updated_by: "worker-123"
};

export function CaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToastStore();
  const [remarks, setRemarks] = React.useState("");
  const [isReferModalOpen, setIsReferModalOpen] = React.useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = React.useState(false);
  const [otp, setOtp] = React.useState("");
  const [pendingAction, setPendingAction] = React.useState<string | null>(null);
  const [referralData, setReferralData] = React.useState({ programme: "", reason: "" });

  const handleAction = (action: string) => {
    if (action === "REVISIT" && !remarks.trim()) {
      addToast("Remarks are mandatory for Revisit action", "error");
      return;
    }
    setPendingAction(action);
    setIsOtpModalOpen(true);
    // In a real app, this would trigger sending OTP to family head's email
    addToast("OTP sent to family head's email", "info");
  };

  const verifyOtp = () => {
    if (otp === "123456") {
      addToast(`Case ${pendingAction?.toLowerCase()} successfully`, "success");
      setIsOtpModalOpen(false);
      setOtp("");
      navigate("/caseworker/cases");
    } else {
      addToast("Invalid OTP. Please try again.", "error");
    }
  };

  const handleRefer = () => {
    if (!referralData.programme || !referralData.reason) {
      addToast("Please fill in all referral details", "error");
      return;
    }
    addToast("Case referred successfully", "success");
    setIsReferModalOpen(false);
    navigate("/caseworker/cases");
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate("/caseworker/cases")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Case Details</h1>
            <p className="text-text-muted">Case ID: {MOCK_CASE.case_number}</p>
          </div>
        </div>
        <StatusBadge status={MOCK_CASE.status} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Case Info */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Case Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Programme</p>
                <p className="font-semibold text-primary">{MOCK_CASE.programme_name}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Priority</p>
                <Badge variant={MOCK_CASE.priority === "URGENT" ? "danger" : MOCK_CASE.priority === "HIGH" ? "warning" : "default"}>
                  {MOCK_CASE.priority}
                </Badge>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Origin</p>
                <p className="font-medium">{MOCK_CASE.origin_type}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Due Date</p>
                <div className="flex items-center gap-1 font-medium text-danger">
                  <Clock className="h-4 w-4" />
                  {new Date(MOCK_CASE.due_date!).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider">Subject Details</p>
                  <div className="flex items-center gap-2 mt-1">
                    {MOCK_CASE.subject_type === "family" ? <Users className="h-5 w-5 text-primary" /> : <User className="h-5 w-5 text-primary" />}
                    <span className="text-lg font-bold">{MOCK_CASE.subject_name}</span>
                    <Badge variant="info" className="capitalize">{MOCK_CASE.subject_type}</Badge>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2"
                  onClick={() => navigate(`/caseworker/family/${MOCK_CASE.subject_id}`)}
                >
                  <ExternalLink className="h-4 w-4" />
                  View Full Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline/History */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Case Timeline
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative pl-6 border-l-2 border-border space-y-6">
              <div className="relative">
                <div className="absolute -left-[31px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-white" />
                <p className="text-xs font-bold text-primary">MAR 21, 2024</p>
                <p className="text-sm font-medium">Updated by Case Worker</p>
                <p className="text-xs text-text-muted">Status changed to In Progress</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-0 h-4 w-4 rounded-full bg-slate-300 border-4 border-white" />
                <p className="text-xs font-bold text-text-muted">MAR 20, 2024</p>
                <p className="text-sm font-medium">Case Created</p>
                <p className="text-xs text-text-muted">Assigned to Yash Tiwari</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Remarks & Documents */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Remarks & Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Case Worker Remarks</label>
              <textarea
                className="w-full min-h-[100px] rounded-xl border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Add your observations or notes here..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
            <div className="pt-4 border-t border-border">
              <label className="text-sm font-medium mb-3 block">Related Documents</label>
              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-slate-50">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-text-muted" />
                    <span className="text-sm font-medium">Field_Report_V1.pdf</span>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                <div className="relative">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        addToast(`Document "${file.name}" uploaded successfully`, "success");
                      }
                    }}
                  />
                  <Button 
                    variant="outline" 
                    className="w-full border-dashed border-2 gap-2 py-6"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    <Upload className="h-4 w-4" />
                    Upload New Document
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="grid grid-cols-1 gap-3">
              <Button 
                className="w-full bg-success hover:bg-success/90 h-12 text-lg"
                onClick={() => handleAction("APPROVE")}
              >
                APPROVE CASE
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="border-warning text-warning hover:bg-warning/5 h-12"
                  onClick={() => handleAction("REVISIT")}
                >
                  REVISIT
                </Button>
                <Button 
                  variant="outline" 
                  className="border-danger text-danger hover:bg-danger/5 h-12"
                  onClick={() => handleAction("REJECT")}
                >
                  REJECT
                </Button>
              </div>
              <div className="pt-4 mt-4 border-t border-border">
                <Button 
                  variant="secondary" 
                  className="w-full gap-2 h-12"
                  onClick={() => setIsReferModalOpen(true)}
                >
                  <RefreshCw className="h-4 w-4" />
                  REFER TO ANOTHER PROGRAMME
                </Button>
              </div>
            </div>
            <p className="text-xs text-text-muted text-center mt-4">
              Note: All major actions require OTP verification from the family head.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Referral Modal */}
      <Modal
        isOpen={isReferModalOpen}
        onClose={() => setIsReferModalOpen(false)}
        title="Refer to Another Programme"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsReferModalOpen(false)}>Cancel</Button>
            <Button onClick={handleRefer}>Confirm Referral</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Select Target Programme</label>
            <select 
              className="w-full rounded-xl border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={referralData.programme}
              onChange={(e) => setReferralData({ ...referralData, programme: e.target.value })}
            >
              <option value="">Select a programme...</option>
              <option value="prog-002">Elderly Care Support</option>
              <option value="prog-003">Disability Grant</option>
              <option value="prog-004">Housing Assistance</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Referral Reason</label>
            <textarea
              className="w-full min-h-[100px] rounded-xl border border-border p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Explain why this case is being referred..."
              value={referralData.reason}
              onChange={(e) => setReferralData({ ...referralData, reason: e.target.value })}
            />
          </div>
        </div>
      </Modal>

      {/* OTP Modal */}
      <Modal
        isOpen={isOtpModalOpen}
        onClose={() => setIsOtpModalOpen(false)}
        title="OTP Verification"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsOtpModalOpen(false)}>Cancel</Button>
            <Button onClick={verifyOtp} disabled={otp.length !== 6}>Verify & Submit</Button>
          </>
        }
      >
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg">Enter Verification Code</h4>
            <p className="text-sm text-text-muted mt-1">
              A 6-digit code has been sent to the family head's registered email address.
            </p>
          </div>
          <div className="flex justify-center">
            <Input
              type="text"
              className="text-center text-2xl tracking-[1em] font-bold h-14 max-w-[240px]"
              maxLength={6}
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            />
          </div>
          <p className="text-xs text-text-muted">
            For demo purposes, use OTP: <span className="font-bold text-primary">123456</span>
          </p>
        </div>
      </Modal>
    </div>
  );
}
