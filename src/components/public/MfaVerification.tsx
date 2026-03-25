/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { Button } from "../ui/Button";
import { Loader } from "../ui/Loader";

interface MfaVerificationProps {
  email: string;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
  isLoading?: boolean;
}

export function MfaVerification({ email, onVerify, onResend, isLoading }: MfaVerificationProps) {
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = React.useState(60);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");
    if (otpString.length === 6) {
      onVerify(otpString);
    }
  };

  const handleResend = async () => {
    if (timer === 0) {
      await onResend();
      setTimer(60);
    }
  };

  return (
    <div className="w-full max-w-md space-y-8 text-center">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-text">Verify Your Identity</h2>
        <p className="text-sm text-text-muted">
          We've sent a 6-digit verification code to <span className="font-semibold text-text">{email}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex justify-center gap-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="h-14 w-12 rounded-xl border border-border bg-white text-center text-2xl font-bold text-primary shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
            />
          ))}
        </div>

        <div className="space-y-4">
          <Button
            type="submit"
            className="w-full h-12 text-base shadow-lg shadow-primary/20"
            disabled={otp.join("").length < 6 || isLoading}
          >
            {isLoading ? <Loader size={20} className="text-white" /> : "Verify & Login"}
          </Button>

          <p className="text-sm text-text-muted">
            Didn't receive the code?{" "}
            <button
              type="button"
              onClick={handleResend}
              disabled={timer > 0}
              className={cn(
                "font-semibold transition-colors",
                timer > 0 ? "text-slate-400 cursor-not-allowed" : "text-primary hover:text-primary-dark"
              )}
            >
              {timer > 0 ? `Resend in ${timer}s` : "Resend OTP"}
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
