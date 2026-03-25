/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const TabsContext = React.createContext<TabsContextValue | undefined>(undefined);

interface TabsProps {
  tabs?: { id: string; label: string }[];
  activeTab?: string;
  onChange?: (id: string) => void;
  defaultValue?: string;
  children?: React.ReactNode;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, defaultValue, children, className }: TabsProps) {
  const [internalActiveTab, setInternalActiveTab] = React.useState(defaultValue || activeTab || "");

  // Handle legacy API
  if (tabs && activeTab && onChange) {
    return (
      <div className={cn("flex border-b border-border", className)}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary focus:outline-none",
              activeTab === tab.id ? "text-primary" : "text-text-muted"
            )}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    );
  }

  // Handle new API
  return (
    <TabsContext.Provider value={{ 
      activeTab: internalActiveTab, 
      setActiveTab: (id) => setInternalActiveTab(id) 
    }}>
      <div className={cn("w-full", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-1 p-1 bg-slate-100 rounded-xl", className)}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error("TabsTrigger must be used within Tabs");

  const isActive = context.activeTab === value;

  return (
    <button
      onClick={() => context.setActiveTab(value)}
      data-state={isActive ? "active" : "inactive"}
      className={cn(
        "relative px-4 py-2 text-sm font-bold transition-all rounded-lg focus:outline-none",
        isActive ? "text-primary bg-white shadow-sm" : "text-text-muted hover:text-text",
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error("TabsContent must be used within Tabs");

  if (context.activeTab !== value) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className={cn("mt-4", className)}
    >
      {children}
    </motion.div>
  );
}
