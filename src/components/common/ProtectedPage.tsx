/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useAuthStore } from "../../store/authStore";
import AccessDenied from "./AccessDenied";
import { Loader } from "../ui/Loader";

interface ProtectedPageProps {
  permissions?: string[];
  children: React.ReactNode;
}

export default function ProtectedPage({ permissions, children }: ProtectedPageProps) {
  const { isAuthenticated, hasPermission } = useAuthStore();

  if (!isAuthenticated) {
    // In a real app, redirect to login. For now, assume App.tsx handles this via ProtectedRoute.
    return null;
  }

  if (!permissions || permissions.length === 0) {
    return <>{children}</>;
  }

  const isAllowed = permissions.some((p) => hasPermission(p));

  if (!isAllowed) {
    return <AccessDenied />;
  }

  return <>{children}</>;
}
