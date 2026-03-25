/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../components/common/ProtectedPage";
import Reports from "../../components/programme/reports/Reports";

export const permissions = ["programme.reports.export"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <Reports />
    </ProtectedPage>
  );
}
