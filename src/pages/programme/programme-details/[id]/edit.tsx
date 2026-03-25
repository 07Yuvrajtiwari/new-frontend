/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../../components/common/ProtectedPage";
import EditProgramme from "../../../../components/programme/programme-details/detail/EditProgramme";

export const permissions = ["programme.programmes.edit"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <EditProgramme />
    </ProtectedPage>
  );
}
