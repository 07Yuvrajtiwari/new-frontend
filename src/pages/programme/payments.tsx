/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import ProtectedPage from "../../components/common/ProtectedPage";
import Payments from "../../components/programme/payments/Payments";

export const permissions = ["programme.payments.view"];

export default function Page() {
  return (
    <ProtectedPage permissions={permissions}>
      <Payments />
    </ProtectedPage>
  );
}
