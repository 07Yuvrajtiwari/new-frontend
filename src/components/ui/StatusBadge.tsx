/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { cn } from "../../lib/utils";
import { Badge } from "./Badge";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const normalizedStatus = status.toLowerCase();
  
  let variant: 'default' | 'success' | 'danger' | 'warning' | 'info' = 'default';
  
  if (['active', 'verified', 'approved', 'completed', 'success'].includes(normalizedStatus)) {
    variant = 'success';
  } else if (['rejected', 'denied', 'failed', 'overdue', 'inactive', 'suspended'].includes(normalizedStatus)) {
    variant = 'danger';
  } else if (['pending', 'draft', 'in_progress', 'warning', 'pending_verification'].includes(normalizedStatus)) {
    variant = 'warning';
  } else if (['info', 'open'].includes(normalizedStatus)) {
    variant = 'info';
  }

  return (
    <Badge variant={variant} className={cn("capitalize", className)}>
      {status.replace(/_/g, ' ')}
    </Badge>
  );
}
