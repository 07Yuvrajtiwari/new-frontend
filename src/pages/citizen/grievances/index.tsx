/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../components/common/ProtectedPage";
import GrievanceList from "../../../components/citizen/grievances/GrievanceList";

export const permissions = ["citizen.grievances.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <GrievanceList />
    </ProtectedPage>
  );
}
