/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/Card";
import { Button } from "../../ui/Button";
import { Download, FileBarChart } from "lucide-react";

export default function Reports() {
  const reports = [
    { name: "Monthly Enrollment Report", type: "PDF", date: "2024-03-01" },
    { name: "Payment Distribution Summary", type: "XLSX", date: "2024-03-15" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{report.name}</CardTitle>
              <FileBarChart className="h-4 w-4 text-text-muted" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-xs text-text-muted">Generated on {report.date}</p>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Download className="h-4 w-4" /> {report.type}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
