/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { ShieldAlert, ArrowLeft, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/Button";

export default function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center p-4 text-center">
      <div className="mb-6 rounded-full bg-red-50 p-6 text-red-500">
        <ShieldAlert className="h-16 w-16" />
      </div>
      <h1 className="mb-2 text-3xl font-bold text-slate-900">Access Denied</h1>
      <p className="mb-8 max-w-md text-slate-500">
        You do not have the necessary permissions to access this page. Please contact your administrator if you believe this is an error.
      </p>
      <div className="flex gap-4">
        <Button variant="outline" onClick={() => navigate(-1)} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Go Back
        </Button>
        <Button onClick={() => navigate("/")} className="gap-2">
          <Home className="h-4 w-4" /> Dashboard
        </Button>
      </div>
    </div>
  );
}
