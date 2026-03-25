/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Link, useNavigate, useLocation, Outlet } from "react-router-dom";
import { 
  Shield, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  FileText, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  ChevronRight,
  ClipboardList,
  UserCircle,
  History,
  CreditCard,
  Database,
  BarChart3,
  UserCog,
  UserCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { cn } from "../lib/utils";
import { Button } from "../components/ui/Button";
import { PERMISSIONS } from "../lib/auth";

const DEMO_ROLES = [
  { id: 'Citizen', label: 'Citizen', permissions: Object.values(PERMISSIONS.CITIZEN).flatMap(p => Object.values(p)) },
  { id: 'CaseWorker', label: 'Case Worker', permissions: Object.values(PERMISSIONS.CASEWORKER).flatMap(p => Object.values(p)) },
  { id: 'ProgrammeManager', label: 'Prog Manager', permissions: Object.values(PERMISSIONS.PROGRAMME).flatMap(p => Object.values(p)) },
  { id: 'SuperAdmin', label: 'Super Admin', permissions: Object.values(PERMISSIONS.ADMIN).flatMap(p => Object.values(p)) },
];

export function AppLayout() {
  const { user, logout, hasPermission, session, login } = useAuthStore();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleRoleSwitch = (roleId: string, permissions: string[]) => {
    if (!session) return;
    login({
      ...session,
      roles: [roleId],
      permissions: permissions
    });
    setIsRoleSwitcherOpen(false);
    navigate("/dashboard");
  };

  const navItems = [
    { 
      label: "Dashboard", 
      icon: LayoutDashboard, 
      path: "/dashboard",
      permission: null 
    },
    { 
      label: "Family Details", 
      icon: Users, 
      path: "/family",
      permission: PERMISSIONS.CITIZEN.FAMILY.VIEW,
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Programmes", 
      icon: Briefcase, 
      path: "/programmes",
      permission: PERMISSIONS.CITIZEN.PROGRAMMES.VIEW,
      hideForRoles: ['SuperAdmin']
    },
    // Programme Manager Section
    { 
      label: "Programmes", 
      icon: Briefcase, 
      path: "/programme",
      permission: PERMISSIONS.PROGRAMME.PROGRAMMES.VIEW,
      section: "Programme",
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Enrolled & Eligible", 
      icon: Users, 
      path: "/programme/users",
      permission: PERMISSIONS.PROGRAMME.BENEFICIARIES.VIEW,
      section: "Programme",
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Payments", 
      icon: CreditCard, 
      path: "/programme/payments",
      permission: PERMISSIONS.PROGRAMME.PAYMENTS.VIEW,
      section: "Programme",
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Settings", 
      icon: Settings, 
      path: "/programme/settings",
      permission: PERMISSIONS.PROGRAMME.SETTINGS.VIEW,
      section: "Programme",
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Variables", 
      icon: Database, 
      path: "/programme/variables",
      permission: PERMISSIONS.PROGRAMME.VARIABLES.VIEW,
      section: "Programme",
      hideForRoles: ['SuperAdmin']
    },
    // Audits and Reports Section
    { 
      label: "Audit Log", 
      icon: History, 
      path: "/programme/audit-log",
      permission: PERMISSIONS.PROGRAMME.AUDITLOGS.VIEW,
      section: "Audits and Reports",
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Reports", 
      icon: BarChart3, 
      path: "/programme/reports",
      permission: PERMISSIONS.PROGRAMME.REPORTS.VIEW,
      section: "Audits and Reports",
      hideForRoles: ['SuperAdmin']
    },
    // Account Section
    { 
      label: "User Settings", 
      icon: UserCog, 
      path: "/account/settings",
      permission: null,
      section: "Account"
    },
    // Admin Section
    { 
      label: "Manage Programmes", 
      icon: Briefcase, 
      path: "/admin/programmes",
      permission: PERMISSIONS.ADMIN.PROGRAMMES.VIEW,
      section: "Administration"
    },
    { 
      label: "Manage Families", 
      icon: Users, 
      path: "/admin/families",
      permission: PERMISSIONS.ADMIN.FAMILIES.VIEW,
      section: "Administration"
    },
    { 
      label: "Benefit Distribution", 
      icon: CreditCard, 
      path: "/admin/benefits",
      permission: PERMISSIONS.ADMIN.OVERVIEW.VIEW,
      section: "Administration"
    },
    { 
      label: "Case Workers", 
      icon: UserCheck, 
      path: "/admin/caseworkers",
      permission: PERMISSIONS.ADMIN.CASEWORKERS.VIEW,
      section: "Administration"
    },
    { 
      label: "Documents", 
      icon: FileText, 
      path: "/documents",
      permission: PERMISSIONS.CITIZEN.DOCUMENTS.VIEW,
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Grievances", 
      icon: ClipboardList, 
      path: "/grievances",
      permission: PERMISSIONS.CITIZEN.GRIEVANCES.VIEW,
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "My Cases", 
      icon: Briefcase, 
      path: "/caseworker/cases",
      permission: PERMISSIONS.CASEWORKER.CASES.VIEW,
      hideForRoles: ['SuperAdmin']
    },
    { 
      label: "Manage Grievances", 
      icon: ClipboardList, 
      path: "/admin/grievances",
      permission: PERMISSIONS.ADMIN.GRIEVANCES.VIEW,
      section: "Administration"
    },
    { 
      label: "Users Management", 
      icon: UserCircle, 
      path: "/admin/users",
      permission: PERMISSIONS.ADMIN.USERS.VIEW,
      section: "Administration"
    },
    { 
      label: "Audit Logs", 
      icon: History, 
      path: "/admin/audit-logs",
      permission: PERMISSIONS.ADMIN.AUDIT.VIEW,
      section: "Administration"
    },
    { 
      label: "System Settings", 
      icon: Settings, 
      path: "/admin/system-settings",
      permission: PERMISSIONS.ADMIN.SYSTEM.MANAGE,
      section: "Administration"
    },
  ].filter(item => {
    const hasPerm = !item.permission || hasPermission(item.permission);
    const isHidden = item.hideForRoles?.some(role => session?.roles.includes(role));
    return hasPerm && !isHidden;
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const portalLabel = React.useMemo(() => {
    if (session?.roles.includes('SuperAdmin') || session?.roles.includes('Admin')) return "Administration Portal";
    if (session?.roles.includes('ProgrammeManager')) return "Programme Portal";
    if (session?.roles.includes('CaseWorker')) return "Case Worker Portal";
    return "Citizen Portal";
  }, [session]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-surface">
      {/* Header - Full Width Navbar */}
      <header className="flex h-16 w-full items-center justify-between border-b border-border bg-white px-4 lg:px-6 z-30">
        <div className="flex items-center gap-4">
          {/* Desktop Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden lg:flex h-10 w-10 text-text-muted hover:text-primary"
          >
            <Menu className="h-6 w-6" />
          </Button>

          {/* Mobile Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>

          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
              <Shield className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary hidden sm:block">
              SHIELD
            </span>
          </Link>

          <div className="h-8 w-px bg-border mx-2 hidden lg:block" />

          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-primary leading-tight">
              {portalLabel}
            </span>
            <h1 className="text-xs font-medium text-text-muted hidden md:block">
              Welcome back, {user?.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden md:flex items-center gap-2 bg-slate-50 border border-border"
              onClick={() => setIsRoleSwitcherOpen(!isRoleSwitcherOpen)}
            >
              <UserCircle className="h-4 w-4 text-primary" />
              <span className="text-xs font-bold">Switch Role</span>
            </Button>
            
            <AnimatePresence>
              {isRoleSwitcherOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-border shadow-xl z-50 p-2"
                >
                  <p className="px-3 py-2 text-[10px] font-bold text-text-muted uppercase tracking-wider">Select Demo Role</p>
                  {DEMO_ROLES.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => handleRoleSwitch(role.id, role.permissions as string[])}
                      className={cn(
                        "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                        session?.roles.includes(role.id) 
                          ? "bg-primary/10 text-primary" 
                          : "text-text-muted hover:bg-slate-50 hover:text-text"
                      )}
                    >
                      {role.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button variant="ghost" size="icon" className="relative rounded-full">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
          </Button>
          
          <div className="h-8 w-px bg-border mx-2" />
          
          <div className="flex items-center gap-3">
            <div className="hidden text-right lg:block">
              <p className="text-sm font-semibold text-text">{user?.name}</p>
              <p className="text-xs text-text-muted">{session?.roles[0]}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <Button variant="ghost" size="icon" onClick={handleLogout} className="text-text-muted hover:text-danger">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Desktop */}
        <motion.aside
          initial={false}
          animate={{ width: isSidebarOpen ? 280 : 80 }}
          className={cn(
            "hidden border-r border-border bg-white lg:flex lg:flex-col transition-all duration-300",
            !isSidebarOpen && "items-center"
          )}
        >
          <nav className="flex flex-1 flex-col space-y-1 overflow-y-auto px-3 py-4 overflow-x-hidden">
            <div className="flex-1 space-y-1">
              {(() => {
                let lastSection = "";
                return navItems.filter(item => item.section !== "Account").map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  const showSection = item.section && item.section !== lastSection;
                  if (item.section) lastSection = item.section;

                  return (
                    <React.Fragment key={item.path}>
                      {showSection && isSidebarOpen && (
                        <div className="px-3 py-2 mt-4 mb-1">
                          <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider truncate">
                            {item.section}
                          </p>
                        </div>
                      )}
                      <Link
                        to={item.path}
                        className={cn(
                          "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                          isActive
                            ? "bg-primary-light text-primary border-l-4 border-primary"
                            : "text-text-muted hover:bg-slate-50 hover:text-text"
                        )}
                      >
                        <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-text-muted group-hover:text-text")} />
                        {isSidebarOpen && <span className="ml-3 truncate">{item.label}</span>}
                        {isActive && isSidebarOpen && (
                          <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
                        )}
                      </Link>
                    </React.Fragment>
                  );
                });
              })()}
            </div>

            {/* Account Section at the Bottom */}
            <div className="mt-auto pt-4 border-t border-border space-y-1">
              {isSidebarOpen && (
                <div className="px-3 py-2 mb-1">
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider truncate">
                    Account
                  </p>
                </div>
              )}
              {navItems.filter(item => item.section === "Account").map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                      isActive
                        ? "bg-primary-light text-primary border-l-4 border-primary"
                        : "text-text-muted hover:bg-slate-50 hover:text-text"
                    )}
                  >
                    <Icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-text-muted group-hover:text-text")} />
                    {isSidebarOpen && <span className="ml-3 truncate">{item.label}</span>}
                    {isActive && isSidebarOpen && (
                      <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
                    )}
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className={cn(
                  "group flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all text-text-muted hover:bg-red-50 hover:text-danger"
                )}
              >
                <LogOut className="h-5 w-5 shrink-0" />
                {isSidebarOpen && <span className="ml-3 truncate">Logout</span>}
              </button>
            </div>
          </nav>
        </motion.aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl lg:hidden"
            >
              <div className="flex h-16 items-center justify-between px-6 border-b border-border">
                <div className="flex items-center gap-3 text-primary font-bold text-xl">
                  <Shield className="h-8 w-8" />
                  SHIELD
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </Button>
              </div>
              <nav className="p-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center rounded-lg px-4 py-3 text-sm font-medium",
                      location.pathname === item.path
                        ? "bg-primary-light text-primary"
                        : "text-text-muted"
                    )}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center rounded-lg px-4 py-3 text-sm font-medium text-danger hover:bg-red-50"
                >
                  <LogOut className="mr-3 h-5 w-5" />
                  Logout
                </button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
