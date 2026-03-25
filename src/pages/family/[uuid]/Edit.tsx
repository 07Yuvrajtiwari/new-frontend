/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FamilyRegistration } from "../../../components/family/FamilyRegistration";
import { useAuthStore } from "../../../store/authStore";
import { Navigate } from "react-router-dom";
import { PERMISSIONS } from "../../../lib/auth";

export function FamilyEditPage() {
  const { hasPermission } = useAuthStore();
  
  if (!hasPermission(PERMISSIONS.ADMIN.FAMILIES.EDIT) && !hasPermission(PERMISSIONS.CITIZEN.FAMILY.EDIT)) {
    return <Navigate to="/forbidden" replace />;
  }

  return <FamilyRegistration />;
}
