/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../../ui/Button";
import { ChevronLeft } from "lucide-react";
import { adminService } from "../../service";
import { Loader } from "../../../ui/Loader";

export default function ViewUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (id) {
      adminService.getUsers().then(users => {
        const user = users.find(u => u.id === id);
        setData(user);
      }).finally(() => setIsLoading(false));
    }
  }, [id]);

  if (isLoading) return <div className="flex justify-center p-12"><Loader size={40} /></div>;
  if (!data) return <div>User not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">User Details</h1>
      </div>
      
      <div className="bg-white p-6 rounded-xl border border-border">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Name</p>
            <p className="font-semibold">{data.name}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Role</p>
            <p className="font-semibold">{data.role}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-text-muted uppercase">Status</p>
            <p className="font-semibold">{data.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
