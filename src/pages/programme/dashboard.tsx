/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../components/common/ProtectedPage";
import ProgrammeDashboard from "../../components/programme/dashboard/ProgrammeDashboard";

export const permissions = ["programme.programmes.dashboard.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <ProgrammeDashboard />
    </ProtectedPage>
  );
}
