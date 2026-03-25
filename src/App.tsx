/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { PublicLayout } from "./layouts/PublicLayout";
import { useAuthStore } from "./store/authStore";
import { ToastContainer } from "./components/ui/Toast";

// Pages
import { HomePage } from "./pages/public/HomePage";
import { LoginPage } from "./pages/auth/LoginPage";
import { SignUpPage } from "./pages/auth/SignUpPage";
import { SmartDashboard } from "./pages/dashboard/SmartDashboard";
import { ForbiddenPage } from "./pages/error/ForbiddenPage";
import { NotFoundPage } from "./pages/error/NotFoundPage";

// Citizen Pages
import { FamilyListPage } from "./pages/family/familyList";
import { FamilyRegistrationPage } from "./pages/citizen/family/registration";
import { FamilyAddPage } from "./pages/family/[uuid]/Add";
import { FamilyEditPage } from "./pages/family/[uuid]/Edit";
import { FamilyViewPage } from "./pages/family/[uuid]/View";
import { ProgrammesPage } from "./pages/programme/ProgrammesPage";
import { DocumentsPage } from "./pages/document/DocumentsPage";
import { GrievancesPage } from "./pages/grievance/GrievancesPage";

// Admin Pages
import { UsersPage } from "./pages/superadmin/UsersPage";
import { AuditLogsPage } from "./pages/audit/AuditLogsPage";
import { SystemSettingsPage } from "./pages/settings/SystemSettingsPage";
import { ProgrammesManagementPage } from "./pages/programme/ProgrammesManagementPage";
import { ProgrammeDetails } from "./pages/programme/ProgrammeDetails";
import { GrievanceManagementPage } from "./pages/grievance/GrievanceManagementPage";
import { CaseWorkersPage } from "./pages/caseworker/CaseWorkersPage";
import CaseWorkerDetails from "./pages/caseworker/CaseWorkerDetails";
import { BenefitDistributionPage } from "./pages/payment/BenefitDistributionPage";

// Case Worker Pages
import { Cases } from "./pages/caseworker/Cases";
import { CaseDetails } from "./pages/caseworker/CaseDetails";

// Programme Manager Pages
import { ProgrammeList } from "./pages/ProgrammeList";
import { ProgrammeFormPage as ProgrammeForm } from "./pages/programme/ProgrammeFormPage";
import { EnrolledUsers } from "./pages/EnrolledUsers";
import { PaymentsPage as Payments } from "./pages/payment/PaymentsPage";
import { ProgrammeSettingsPage as ProgrammeSettings } from "./pages/programme/ProgrammeSettingsPage";
import { AuditLogPage as AuditLog } from "./pages/audit/AuditLogPage";
import { Reports } from "./pages/Reports";
import { UserSettingsPage as UserSettings } from "./pages/settings/UserSettingsPage";

function ProtectedRoute({ children, permission }: { children: React.ReactNode, permission?: string }) {
  const { isAuthenticated, hasPermission } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (permission && !hasPermission(permission)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<SignUpPage />} />
          <Route path="/notices" element={<div className="p-20 text-center">Notices Page (Coming Soon)</div>} />
        </Route>

        {/* Authenticated Routes */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<SmartDashboard />} />
          <Route path="/family" element={<FamilyListPage />} />
          <Route path="/family/new" element={<FamilyRegistrationPage />} />
          <Route path="/family/register" element={<FamilyRegistrationPage />} />
          <Route path="/family/:uuid" element={<FamilyViewPage />} />
          <Route path="/family/:uuid/add" element={<FamilyAddPage />} />
          <Route path="/family/:uuid/edit" element={<FamilyEditPage />} />
          <Route path="/programmes" element={<ProgrammesPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/grievances" element={<GrievancesPage />} />
          
          {/* Admin Routes */}
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/families" element={<FamilyListPage />} />
          <Route path="/admin/families/:uuid" element={<FamilyViewPage />} />
          <Route path="/admin/programmes" element={<ProgrammesManagementPage />} />
          <Route path="/admin/programmes/add" element={<ProgrammeForm />} />
          <Route path="/admin/programmes/:uuid" element={<ProgrammeDetails />} />
          <Route path="/admin/programmes/:uuid/edit" element={<ProgrammeForm />} />
          <Route path="/admin/grievances" element={<GrievanceManagementPage />} />
          <Route path="/admin/caseworkers" element={<CaseWorkersPage />} />
          <Route path="/admin/caseworkers/:id" element={<CaseWorkerDetails />} />
          <Route path="/admin/benefits" element={<BenefitDistributionPage />} />
          <Route path="/admin/audit-logs" element={<AuditLogsPage />} />
          <Route path="/admin/system-settings" element={<SystemSettingsPage />} />

          {/* Case Worker Routes */}
          <Route path="/caseworker/cases" element={<Cases />} />
          <Route path="/caseworker/cases/:id" element={<CaseDetails />} />
          <Route path="/caseworker/family/:uuid" element={<FamilyViewPage />} />

          {/* Programme Manager Routes */}
          <Route path="/programme" element={<ProgrammeList />} />
          <Route path="/programme/add" element={<ProgrammeForm />} />
          <Route path="/programme/:uuid/edit" element={<ProgrammeForm />} />
          <Route path="/programme/:uuid/create-new-version" element={<ProgrammeForm />} />
          <Route path="/programme/users" element={<EnrolledUsers />} />
          <Route path="/programme/payments" element={<Payments />} />
          <Route path="/programme/settings" element={<ProgrammeSettings />} />
          <Route path="/programme/audit-log" element={<AuditLog />} />
          <Route path="/programme/reports" element={<Reports />} />
          <Route path="/account/settings" element={<UserSettings />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/forbidden" element={<ForbiddenPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
