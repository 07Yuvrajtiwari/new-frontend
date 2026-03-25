/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../components/common/ProtectedPage";
import CitizenDashboard from "../../components/citizen/dashboard/CitizenDashboard";

export const permissions = ["citizen.dashboard.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <CitizenDashboard />
    </ProtectedPage>
  );
}
