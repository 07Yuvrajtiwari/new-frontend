/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Programme {
  uuid: string;
  name: string;
  code: string;
  description: string;
  beneficiary_type: 'Family' | 'Individual';
  benefit_type: 'Monetary' | 'In-kind' | 'Services';
  effective_from: string;
  effective_to: string | null;
  status: 'DRAFT' | 'ACTIVE' | 'INACTIVE';
  version: string;
  quota_per_beneficiary?: number;
  payment_frequency?: string;
  total_budget?: number;
  currency?: string;
  payment_cycle_start_day?: number;
}

export interface RuleGroup {
  uuid: string;
  programme_id: string;
  name: string;
  scoring_method: string;
}

export interface Beneficiary {
  uuid: string;
  programme_id: string;
  subject_type: 'family' | 'member';
  subject_id: string;
  status: string;
  enrolled_at: string;
}
