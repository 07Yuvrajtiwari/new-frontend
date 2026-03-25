/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../../components/common/ProtectedPage";
import ViewProgramme from "../../../../components/programme/programme-details/detail/ViewProgramme";

export const permissions = ["programme.programmes.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <ViewProgramme />
    </ProtectedPage>
  );
}
