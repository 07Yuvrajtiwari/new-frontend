/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Role {
  SUPER_ADMIN = 'SuperAdmin',
  ADMIN = 'Admin',
  PROGRAMME_MANAGER = 'ProgrammeManager',
  CASE_WORKER = 'CaseWorker',
  CITIZEN = 'Citizen',
}

export enum RegistrationStatus {
  DRAFT = 'draft',
  PENDING_VERIFICATION = 'pending_verification',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

export enum FamilyStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  ARCHIVED = 'archived',
}

export interface AuthSession {
  access_token: string;
  email: string;
  user_id: string;
  roles: string[];
  permissions: string[];
  familyUUID?: string;
  family_id?: string;
  mfa_required?: boolean;
  mfa_token?: string;
}

export * from './database';
export * from './programme';
export * from './case';
