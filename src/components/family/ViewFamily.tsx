/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { FamilyRegistration } from "./FamilyRegistration";
import { useParams } from "react-router-dom";

export function ViewFamily() {
  const { uuid } = useParams();
  return <FamilyRegistration mode="view" familyId={uuid} />;
}
