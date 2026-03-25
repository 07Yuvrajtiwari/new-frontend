/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CaseStatus = 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED' | 'OVERDUE';
export type CasePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type CaseOriginType = 'ENROLLMENT' | 'GRIEVANCE' | 'VERIFICATION' | 'UPDATE' | 'ASSESSMENT';
export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type ReferralStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED';

export interface Case {
  uuid: string;
  case_number: string;
  programme_id: string;
  subject_type: 'family' | 'member';
  subject_id: string;
  origin_type: CaseOriginType;
  assigned_worker_id: string;
  status: CaseStatus;
  priority: CasePriority;
  remarks: string | null;
  due_date: string | null;
  completed_at: string | null;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string | null;
  programme_name?: string;
  worker_name?: string;
  subject_name?: string;
}

export interface CaseApproval {
  approval_id: string;
  case_id: string;
  approval_status: ApprovalStatus;
  approved_by: string;
  approved_at: string;
  remarks: string | null;
}

export interface CaseStatusHistory {
  history_id: string;
  case_id: string;
  old_status: string;
  new_status: string;
  changed_by: string;
  changed_at: string;
}

export interface CaseReferral {
  referral_id: string;
  source_case_id: string;
  target_programme_id: string;
  subject_type: 'family' | 'member';
  subject_id: string;
  referral_status: ReferralStatus;
  referral_reason: string;
  referred_by: string;
  referred_at: string;
  new_case_id: string | null;
}

export interface CaseWorker {
  user_id: string;
  email: string;
  first_name: string;
  last_name: string;
  name: string;
  national_id: string | null;
  phone: string | null;
  permanent_address: string | null;
  working_address: string | null;
  pincode: string | null;
  region: string | null;
  status: 'ACTIVE' | 'INACTIVE' | 'ON_LEAVE';
  max_caseload: number;
  total_cases: number;
  completed_cases: number;
  overdue_cases: number;
}
