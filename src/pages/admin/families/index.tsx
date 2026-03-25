/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../components/common/ProtectedPage";
import { FamilyList } from "../../../components/family/FamilyList";

export const permissions = ["admin.families.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <FamilyList />
    </ProtectedPage>
  );
}
