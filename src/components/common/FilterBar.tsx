/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { Search, Filter, X } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { cn } from "../../lib/utils";

interface FilterBarProps {
  onSearch: (query: string) => void;
  onFilterChange?: (filters: any) => void;
  filters?: { label: string; value: string }[];
  activeFilter?: string;
  placeholder?: string;
  className?: string;
}

export function FilterBar({
  onSearch,
  onFilterChange,
  filters,
  activeFilter,
  placeholder = "Search...",
  className,
}: FilterBarProps) {
  const [searchQuery, setSearchQuery] = React.useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchQuery("");
    onSearch("");
  };

  return (
    <div className={cn("flex flex-col gap-4 md:flex-row md:items-center md:justify-between", className)}>
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <Input
          value={searchQuery}
          onChange={handleSearch}
          placeholder={placeholder}
          className="pl-10 pr-10"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {filters && filters.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center gap-1 text-sm text-text-muted mr-2">
            <Filter className="h-4 w-4" />
            <span>Filter:</span>
          </div>
          {filters.map((filter) => (
            <Button
              key={filter.value}
              variant={activeFilter === filter.value ? "primary" : "outline"}
              size="sm"
              onClick={() => onFilterChange?.(filter.value)}
              className="whitespace-nowrap rounded-full"
            >
              {filter.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
