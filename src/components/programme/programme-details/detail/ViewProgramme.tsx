/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../ui/Button";
import { ChevronLeft, Edit } from "lucide-react";
import { programmeService } from "../../service";
import { Loader } from "../../../ui/Loader";

export default function ViewProgramme() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (id) {
      programmeService.getProgrammeById(id).then(setData).finally(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) return <div className="flex justify-center p-12"><Loader size={40} /></div>;
  if (!data) return <div>Programme not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold">{data.name}</h1>
        </div>
        <Button onClick={() => navigate(`/programme/programme-details/${id}/edit`)} className="gap-2">
          <Edit className="h-4 w-4" /> Edit
        </Button>
      </div>
      
      <div className="bg-white p-6 rounded-xl border border-border">
        <p className="text-text-muted">{data.description}</p>
        <div className="grid grid-cols-2 gap-6 mt-6">
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Status</p>
            <p className="font-semibold">{data.status}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Budget</p>
            <p className="font-semibold">${data.budget.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
