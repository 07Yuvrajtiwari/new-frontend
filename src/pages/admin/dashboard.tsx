/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../components/common/ProtectedPage";
import AdminDashboard from "../../components/admin/dashboard/AdminDashboard";

export const permissions = ["admin.dashboard.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <AdminDashboard />
    </ProtectedPage>
  );
}
