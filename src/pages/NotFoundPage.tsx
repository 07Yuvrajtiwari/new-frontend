/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft, Clock } from "lucide-react";
import { Button } from "../components/ui/Button";

/**
 * NotFoundPage Component
 * Renders a 404 page with a redirect timer to the dashboard.
 */
export function NotFoundPage() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center space-y-8">
      <div className="relative">
        <div className="text-[180px] font-black text-slate-100 select-none">404</div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
            <div className="h-24 w-24 bg-primary/20 rounded-full flex items-center justify-center">
              <div className="h-16 w-16 bg-primary rounded-full flex items-center justify-center text-white font-bold text-2xl">?</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 max-w-md">
        <h1 className="text-4xl font-black text-text tracking-tight">Page Not Found</h1>
        <p className="text-text-muted text-lg leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
      </div>

      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            className="rounded-xl gap-2 px-8 py-6 text-lg" 
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" /> Go Back
          </Button>
          <Button 
            className="rounded-xl gap-2 px-8 py-6 text-lg shadow-xl shadow-primary/20" 
            onClick={() => navigate("/dashboard")}
          >
            <Home className="h-5 w-5" /> Back to Dashboard
          </Button>
        </div>

        <div className="flex items-center gap-2 text-text-muted bg-slate-100 px-6 py-3 rounded-full font-bold text-sm">
          <Clock className="h-4 w-4 text-primary" />
          Redirecting to dashboard in <span className="text-primary w-4 inline-block">{timeLeft}</span> seconds...
        </div>
      </div>
    </div>
  );
}
