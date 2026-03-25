/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../../components/common/ProtectedPage";
import ViewUser from "../../../../components/admin/users/detail/ViewUser";

export const permissions = ["admin.users.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <ViewUser />
    </ProtectedPage>
  );
}
