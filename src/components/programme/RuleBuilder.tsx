/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Plus, 
  Trash2, 
  GripVertical, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Tag, 
  Database, 
  Filter,
  X
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { cn } from "../../lib/utils";
import { Badge } from "../ui/Badge";

interface Rule {
  id: string;
  field: string;
  operator: string;
  value: string;
  weight: number;
  mandatory: boolean;
}

interface RuleGroup {
  id: string;
  type: "AND" | "OR";
  rules: (Rule | RuleGroup)[];
}

interface RuleBuilderProps {
  initialRules?: RuleGroup;
  onChange: (rules: RuleGroup) => void;
}

export function RuleBuilder({ initialRules, onChange }: RuleBuilderProps) {
  const [rootGroup, setRootGroup] = React.useState<RuleGroup>(initialRules || {
    id: "root",
    type: "AND",
    rules: [
      { id: "r1", field: "", operator: "Equals", value: "", weight: 0, mandatory: false }
    ]
  });

  const [isVariablesOpen, setIsVariablesOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  const variables = [
    { name: "Current Programme", path: "family.programme", category: "Administrative", type: "string" },
    { name: "Family Status", path: "family.status", category: "Administrative", type: "enum" },
    { name: "Mailing Address Different", path: "family.mailing_address_different", category: "Administrative", type: "boolean" },
    { name: "Registration Status", path: "family.registration_status", category: "Administrative", type: "enum" },
  ];

  const addCondition = (groupId: string) => {
    const newCondition: Rule = {
      id: Math.random().toString(36).substr(2, 9),
      field: "",
      operator: "Equals",
      value: "",
      weight: 0,
      mandatory: false
    };
    
    const updateGroup = (group: RuleGroup): RuleGroup => {
      if (group.id === groupId) {
        return { ...group, rules: [...group.rules, newCondition] };
      }
      return {
        ...group,
        rules: group.rules.map(r => "type" in r ? updateGroup(r) : r)
      };
    };

    const newRoot = updateGroup(rootGroup);
    setRootGroup(newRoot);
    onChange(newRoot);
  };

  const addGroup = (groupId: string) => {
    const newGroup: RuleGroup = {
      id: Math.random().toString(36).substr(2, 9),
      type: "AND",
      rules: [
        { id: Math.random().toString(36).substr(2, 9), field: "", operator: "Equals", value: "", weight: 0, mandatory: false }
      ]
    };

    const updateGroup = (group: RuleGroup): RuleGroup => {
      if (group.id === groupId) {
        return { ...group, rules: [...group.rules, newGroup] };
      }
      return {
        ...group,
        rules: group.rules.map(r => "type" in r ? updateGroup(r) : r)
      };
    };

    const newRoot = updateGroup(rootGroup);
    setRootGroup(newRoot);
    onChange(newRoot);
  };

  const removeRule = (groupId: string, ruleId: string) => {
    const updateGroup = (group: RuleGroup): RuleGroup => {
      if (group.id === groupId) {
        return { ...group, rules: group.rules.filter(r => r.id !== ruleId) };
      }
      return {
        ...group,
        rules: group.rules.map(r => "type" in r ? updateGroup(r) : r)
      };
    };

    const newRoot = updateGroup(rootGroup);
    setRootGroup(newRoot);
    onChange(newRoot);
  };

  const renderGroup = (group: RuleGroup, level: number = 1) => {
    return (
      <div className={cn(
        "rounded-xl border border-border p-4 space-y-4",
        level > 1 ? "bg-slate-50/50" : "bg-white"
      )}>
        <div className="flex items-center gap-4">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button 
              onClick={() => {
                group.type = "AND";
                setRootGroup({ ...rootGroup });
              }}
              className={cn("px-3 py-1 text-xs font-bold", group.type === "AND" ? "bg-primary text-white" : "bg-white text-text-muted")}
            >
              AND
            </button>
            <button 
              onClick={() => {
                group.type = "OR";
                setRootGroup({ ...rootGroup });
              }}
              className={cn("px-3 py-1 text-xs font-bold", group.type === "OR" ? "bg-primary text-white" : "bg-white text-text-muted")}
            >
              OR
            </button>
          </div>
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
            {level === 1 ? "GLOBAL REQUIREMENT GROUP" : `NESTED GROUP (LEVEL ${level})`}
          </span>
          {level > 1 && (
            <Button variant="ghost" size="sm" className="ml-auto text-danger" onClick={() => removeRule("root", group.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {group.rules.map((rule) => (
            "type" in rule ? (
              renderGroup(rule, level + 1)
            ) : (
              <div key={rule.id} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-border/50 shadow-sm group">
                <GripVertical className="h-4 w-4 text-text-muted cursor-grab" />
                
                <div className="grid grid-cols-12 gap-3 flex-1">
                  <div className="col-span-4">
                    <select className="w-full h-10 rounded-lg border border-border px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none">
                      <option value="">Select variable</option>
                      {variables.map(v => <option key={v.path} value={v.path}>{v.name}</option>)}
                    </select>
                  </div>
                  <div className="col-span-3">
                    <select className="w-full h-10 rounded-lg border border-border px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none">
                      <option>Equals</option>
                      <option>Not Equals</option>
                      <option>Greater Than</option>
                      <option>Less Than</option>
                    </select>
                  </div>
                  <div className="col-span-3">
                    <Input placeholder="Value" className="h-10" />
                  </div>
                  <div className="col-span-1">
                    <Input type="number" placeholder="0" className="h-10" />
                  </div>
                  <div className="col-span-1 flex items-center justify-center">
                    <div className={cn(
                      "h-5 w-10 rounded-full p-0.5 transition-colors cursor-pointer",
                      rule.mandatory ? "bg-primary" : "bg-slate-200"
                    )} onClick={() => {
                      rule.mandatory = !rule.mandatory;
                      setRootGroup({ ...rootGroup });
                    }}>
                      <div className={cn(
                        "h-4 w-4 rounded-full bg-white transition-transform",
                        rule.mandatory ? "translate-x-5" : "translate-x-0"
                      )} />
                    </div>
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="text-text-muted hover:text-danger" onClick={() => removeRule(group.id, rule.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2">
          <button onClick={() => addCondition(group.id)} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
            <Plus className="h-3 w-3" /> ADD CONDITION
          </button>
          <button onClick={() => addGroup(group.id)} className="text-xs font-bold text-primary flex items-center gap-1 hover:underline">
            <Plus className="h-3 w-3" /> ADD GROUP
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Filter className="h-5 w-5 text-primary" />
          Visual Rule Builder
        </h3>
        <Badge variant="warning" className="bg-amber-50 text-amber-700 border-amber-200">DRAFT MODE</Badge>
      </div>

      {renderGroup(rootGroup)}

      {/* Variables & Custom Fields */}
      <div className="rounded-xl border border-border bg-white overflow-hidden">
        <button 
          onClick={() => setIsVariablesOpen(!isVariablesOpen)}
          className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            <span className="font-bold">Variables & Custom Fields</span>
            <span className="text-xs text-text-muted">(75 available)</span>
          </div>
          {isVariablesOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
        </button>

        {isVariablesOpen && (
          <div className="p-4 border-t border-border space-y-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
                <Input 
                  placeholder="Search variables..." 
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select className="rounded-xl border border-border px-4 text-sm font-medium outline-none">
                <option>All categories</option>
                <option>Administrative</option>
                <option>Demographic</option>
              </select>
            </div>

            <div className="space-y-2">
              {variables.map((v) => (
                <div key={v.path} className="flex items-center justify-between p-3 rounded-xl border border-border/50 hover:bg-slate-50 transition-colors group">
                  <div>
                    <p className="text-sm font-bold text-text group-hover:text-primary transition-colors">{v.name}</p>
                    <p className="text-[10px] font-mono text-text-muted">{v.path}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="default" className="text-[10px]">{v.category}</Badge>
                    <span className="text-xs font-mono text-primary">{v.type}</span>
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-4">Custom Fields (1)</p>
              <div className="p-6 rounded-2xl border border-amber-200 bg-amber-50/30 space-y-4">
                <h4 className="font-bold text-sm">New Custom Field</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input placeholder="Display Name *" />
                  <select className="h-11 rounded-xl border border-border px-4 text-sm outline-none">
                    <option>family</option>
                    <option>individual</option>
                  </select>
                  <select className="h-11 rounded-xl border border-border px-4 text-sm outline-none">
                    <option>text</option>
                    <option>number</option>
                    <option>boolean</option>
                  </select>
                  <Input placeholder="Description" />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <Button variant="ghost" size="sm">Cancel</Button>
                  <Button size="sm" className="bg-amber-500 hover:bg-amber-600">Create Field</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
