/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link, Outlet, useLocation } from "react-router-dom";
import { Shield, Globe, LogIn, UserPlus } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "../components/ui/Button";
import { useAuthStore } from "../store/authStore";

export function PublicLayout() {
  const { isAuthenticated } = useAuthStore();
  const location = useLocation();

  const navLinks = [
    { label: "HOME", path: "/" },
    { label: "NOTICES", path: "/notices" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
              <Shield className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-primary">
              SHIELD
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-bold tracking-widest transition-colors hover:text-primary",
                  location.pathname === link.path ? "text-primary" : "text-text-muted"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden lg:flex items-center gap-2">
              <Globe className="h-4 w-4" />
              EN
            </Button>
            
            {isAuthenticated ? (
              <Button asChild variant="primary">
                <Link to="/dashboard">Go to Dashboard</Link>
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" className="hidden sm:flex">
                  <Link to="/register" className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4" />
                    Register
                  </Link>
                </Button>
                <Button asChild variant="primary">
                  <Link to="/login" className="flex items-center gap-2">
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-primary font-bold text-xl">
                <Shield className="h-6 w-6" />
                SHIELD
              </div>
              <p className="text-sm text-text-muted max-w-xs">
                The Social Protection Information System (SPIS) is designed to streamline access to government welfare programmes and ensure benefits reach those who need them most.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text">Quick Links</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li><Link to="/notices" className="hover:text-primary">Public Notices</Link></li>
                <li><Link to="/register" className="hover:text-primary">Register Family</Link></li>
                <li><Link to="/login" className="hover:text-primary">Citizen Login</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-text">Contact</h4>
              <ul className="space-y-2 text-sm text-text-muted">
                <li>📞 1800-XXX-XXXX</li>
                <li>📧 support@spis.gov.in</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 border-t border-border pt-8 text-center text-xs text-text-muted">
            © {new Date().getFullYear()} Social Protection Information System. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
