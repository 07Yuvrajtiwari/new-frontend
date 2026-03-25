/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../../components/common/ProtectedPage";
import UserList from "../../../components/admin/users/UserList";

export const permissions = ["admin.users.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <UserList />
    </ProtectedPage>
  );
}
