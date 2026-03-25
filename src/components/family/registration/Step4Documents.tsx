/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { UploadCloud, FileText, Trash2, Eye, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { StatusBadge } from "../../ui/StatusBadge";
import { cn } from "../../../lib/utils";

interface Step4Props {
  documents: any[];
  onUpdate: (docs: any[]) => void;
  readOnly?: boolean;
  mode?: "add" | "view" | "edit" | "add-member" | "create" | null;
}

export function Step4Documents({ documents, onUpdate, readOnly, mode = "add" }: Step4Props) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (readOnly) return;
    const files = e.target.files;
    if (files && files.length > 0) {
      simulateUpload(files[0]);
    }
  };

  const simulateUpload = (file: File) => {
    if (readOnly) return;
    setUploading(true);
    setTimeout(() => {
      const newDoc = {
        id: Math.random().toString(36).substring(7),
        name: file.name,
        type: "National ID Copy",
        holder: "Family Head",
        size: (file.size / 1024 / 1024).toFixed(2) + " MB",
        date: new Date().toISOString(),
        status: "uploaded"
      };
      onUpdate([...documents, newDoc]);
      setUploading(false);
    }, 1500);
  };

  const handleDelete = (id: string) => {
    if (readOnly) return;
    onUpdate(documents.filter(doc => doc.id !== id));
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="border-b border-border bg-slate-50/50">
          <CardTitle className="text-lg flex items-center gap-2">
            <UploadCloud className="h-5 w-5 text-primary" />
            Upload Supporting Documents
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {!readOnly && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Document Holder *</label>
                <select className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm">
                  <option value="family">Family - F-12345</option>
                  <option value="head">Head - John Doe</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Document Type *</label>
                <select className="flex h-10 w-full rounded-lg border border-border bg-white px-3.5 py-2 text-sm">
                  <option value="national_id">National ID Copy</option>
                  <option value="proof_of_address">Proof of Address</option>
                  <option value="birth_certificate">Birth Certificate</option>
                  <option value="income_statement">Income Statement</option>
                </select>
              </div>
            </div>
          )}

          {!readOnly && (
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files.length) simulateUpload(e.dataTransfer.files[0]); }}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 transition-all",
                isDragging ? "border-primary bg-primary-light/30" : "border-border bg-slate-50 hover:bg-slate-100/50"
              )}
            >
              <input
                type="file"
                className="absolute inset-0 cursor-pointer opacity-0"
                onChange={handleFileUpload}
                disabled={uploading}
              />
              <div className="mb-4 rounded-full bg-white p-4 shadow-sm text-primary">
                {uploading ? <div className="h-8 w-8 border-4 border-primary border-t-transparent animate-spin rounded-full" /> : <UploadCloud className="h-8 w-8" />}
              </div>
              <p className="mb-1 text-lg font-bold text-text">
                {uploading ? "Uploading document..." : "Drag & drop files here"}
              </p>
              <p className="text-sm text-text-muted">or click to browse from your computer</p>
              <p className="mt-4 text-xs text-text-muted">Supported: PDF, JPG, PNG (Max 10MB)</p>
            </div>
          )}
        </CardContent>
      </Card>

      {documents.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-text">Uploaded Documents ({documents.length})</h3>
          <div className="grid grid-cols-1 gap-4">
            {documents.map((doc) => (
              <Card key={doc.id} className="overflow-hidden">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-text truncate">{doc.name}</h4>
                    <div className="flex items-center gap-3 text-xs text-text-muted">
                      <span>{doc.type}</span>
                      <span>•</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                  <StatusBadge status={doc.status} />
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="h-4 w-4" />
                    </Button>
                    {!readOnly && (
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-danger" onClick={() => handleDelete(doc.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
