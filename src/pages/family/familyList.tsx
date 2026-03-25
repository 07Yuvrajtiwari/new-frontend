/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useAuthStore } from "../../store/authStore";
import FamilyList from "../../components/family/FamilyList";
import { ViewFamily } from "../../components/family/ViewFamily";
import { Navigate } from "react-router-dom";
import { PERMISSIONS } from "../../lib/auth";

export function FamilyListPage() {
  const { session, hasPermission } = useAuthStore();
  const isCitizen = session?.roles.includes("Citizen");

  // Permission check
  const canViewList = hasPermission(PERMISSIONS.ADMIN.FAMILIES.VIEW) || hasPermission(PERMISSIONS.CASEWORKER.CASES.VIEW);
  const canViewOwn = hasPermission(PERMISSIONS.CITIZEN.FAMILY.VIEW);

  if (isCitizen) {
    if (!canViewOwn) return <Navigate to="/forbidden" replace />;
    return <ViewFamily />;
  }

  if (!canViewList) return <Navigate to="/forbidden" replace />;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-text">Families Registry</h1>
        <p className="text-text-muted mt-1">View and manage all registered families and their statuses.</p>
      </div>
      <FamilyList />
    </div>
  );
}
