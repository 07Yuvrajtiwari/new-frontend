/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  title?: string;
  itemName?: string;
  isDeleting?: boolean;
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirm Deletion",
  itemName = "this record",
  isDeleting = false,
}: DeleteConfirmationModalProps) {
  const [reason, setReason] = React.useState("");

  React.useEffect(() => {
    if (isOpen) {
      setReason("");
    }
  }, [isOpen]);

  const handleConfirm = () => {
    if (reason.trim()) {
      onConfirm(reason);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      footer={
        <div className="flex justify-end gap-3 w-full">
          <Button variant="outline" onClick={onClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            disabled={!reason.trim() || isDeleting}
          >
            {isDeleting ? "Deleting..." : "Confirm Delete"}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-100">
          <AlertTriangle className="h-5 w-5 text-danger shrink-0 mt-0.5" />
          <div className="text-sm text-red-800">
            <p className="font-semibold">Warning: This action cannot be undone.</p>
            <p className="mt-1">
              Are you sure you want to delete <span className="font-bold">{itemName}</span>?
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-text">
            Reason for removal <span className="text-danger">*</span>
          </label>
          <Input
            placeholder="Please provide a reason for deleting this record..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full"
            autoFocus
          />
          <p className="text-xs text-text-muted">
            A reason is required to proceed with the deletion.
          </p>
        </div>
      </div>
    </Modal>
  );
}
