/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from "react";
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from "../ui/Table";
import { Button } from "../ui/Button";
import { 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  UserPlus,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { Input } from "../ui/Input";
import { cn } from "../../lib/utils";
import { DeleteConfirmationModal } from "./DeleteConfirmationModal";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "../ui/Tooltip";

export interface Column<T> {
  header: string;
  accessor: keyof T | ((item: T) => React.ReactNode);
  className?: string;
  sortable?: boolean;
  sortKey?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onView?: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T, reason: string) => void;
  onPublish?: (item: T) => void;
  onDownload?: (item: T) => void;
  onAddMember?: (item: T) => void;
  onRowClick?: (item: T) => void;
  actions?: ("view" | "edit" | "delete" | "publish" | "download" | "add-member")[];
  className?: string;
  emptyMessage?: string;
  
  // Pagination props
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;

  // Search and Sort props
  onSearch?: (query: string) => void;
  onSort?: (key: string, direction: "asc" | "desc") => void;
  sortKey?: string;
  sortDirection?: "asc" | "desc";
}

export function DataTable<T extends { uuid?: string; id?: string | number }>({
  data,
  columns,
  onView,
  onEdit,
  onDelete,
  onPublish,
  onDownload,
  onAddMember,
  onRowClick,
  actions = [],
  className,
  emptyMessage = "No data available",
  totalCount = 0,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  onSearch,
  onSort,
  sortKey,
  sortDirection,
}: DataTableProps<T>) {
  const totalPages = Math.ceil(totalCount / pageSize);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [itemToDelete, setItemToDelete] = React.useState<T | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch?.(value);
  };

  const handleSort = (column: Column<T>) => {
    if (!onSort || column.sortable === false) return;
    
    const key = column.sortKey || (typeof column.accessor === "string" ? column.accessor as string : "");
    if (!key) return;

    const newDirection = sortKey === key && sortDirection === "asc" ? "desc" : "asc";
    onSort(key, newDirection);
  };

  const handleDeleteClick = (item: T) => {
    setItemToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = (reason: string) => {
    if (itemToDelete && onDelete) {
      onDelete(itemToDelete, reason);
    }
    setIsDeleteModalOpen(false);
    setItemToDelete(null);
  };

  return (
    <TooltipProvider delayDuration={300}>
      <div className={cn("flex flex-col gap-4", className)}>
      {/* Table Header Controls */}
      <div className="flex items-center justify-between px-1">
        <div className="text-sm font-semibold text-text">
          {totalCount.toLocaleString()} results
        </div>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input 
            placeholder="Search..." 
            value={searchQuery}
            onChange={handleSearch}
            className="pl-10 rounded-xl h-10 border-border bg-white"
          />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-white shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/50">
                {columns.map((column, idx) => {
                  const isSortable = onSort && column.sortable !== false;
                  const currentSortKey = column.sortKey || (typeof column.accessor === "string" ? column.accessor as string : "");
                  
                  return (
                    <TableHead 
                      key={idx} 
                      className={cn(
                        "py-4 font-bold text-text-muted uppercase tracking-wider text-[11px]",
                        isSortable && "cursor-pointer hover:text-primary transition-colors",
                        column.className
                      )}
                      onClick={() => handleSort(column)}
                    >
                      <div className="flex items-center gap-2">
                        {column.header}
                        {isSortable && (
                          <div className="text-text-muted/30">
                            {sortKey === currentSortKey ? (
                              sortDirection === "asc" ? <ArrowUp className="h-3 w-3 text-primary" /> : <ArrowDown className="h-3 w-3 text-primary" />
                            ) : (
                              <ArrowUpDown className="h-3 w-3" />
                            )}
                          </div>
                        )}
                      </div>
                    </TableHead>
                  );
                })}
                {actions.length > 0 && <TableHead className="text-right py-4 font-bold text-text-muted uppercase tracking-wider text-[11px]">Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length > 0 ? (
                data.map((item, rowIdx) => (
                  <TableRow 
                    key={item.uuid || item.id || rowIdx}
                    className={cn(
                      "group border-b border-border/50 last:border-0 transition-colors",
                      onRowClick && "cursor-pointer hover:bg-slate-50"
                    )}
                    onClick={() => onRowClick?.(item)}
                  >
                    {columns.map((column, colIdx) => (
                      <TableCell key={colIdx} className={cn("py-4 text-sm", column.className)}>
                        {typeof column.accessor === "function"
                          ? column.accessor(item)
                          : (item[column.accessor] as React.ReactNode)}
                      </TableCell>
                    ))}
                    {actions.length > 0 && (
                      <TableCell className="text-right py-4">
                        <div className="flex justify-end gap-1">
                          {actions.includes("add-member") && onAddMember && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-primary h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); onAddMember(item); }}
                                >
                                  <UserPlus className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Add Member</TooltipContent>
                            </Tooltip>
                          )}
                          {actions.includes("view") && onView && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); onView(item); }}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>View Details</TooltipContent>
                            </Tooltip>
                          )}
                          {actions.includes("edit") && onEdit && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); onEdit(item); }}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Edit</TooltipContent>
                            </Tooltip>
                          )}
                          {actions.includes("publish") && onPublish && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-success h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); onPublish(item); }}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Publish</TooltipContent>
                            </Tooltip>
                          )}
                          {actions.includes("download") && onDownload && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); onDownload(item); }}
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Download</TooltipContent>
                            </Tooltip>
                          )}
                          {actions.includes("delete") && onDelete && (
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-danger h-8 w-8 p-0" 
                                  onClick={(e) => { e.stopPropagation(); handleDeleteClick(item); }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TooltipTrigger>
                              <TooltipContent>Delete</TooltipContent>
                            </Tooltip>
                          )}
                        </div>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length + (actions.length > 0 ? 1 : 0)} className="h-32 text-center text-text-muted">
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-slate-50/50">
          <div className="text-sm text-text-muted">
            Showing page <span className="font-bold text-text">{currentPage}</span> of <span className="font-bold text-text">{totalPages || 1}</span>
          </div>
          
          <div className="flex items-center gap-6">
            {onPageSizeChange && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Rows per page</span>
                <select
                  value={pageSize}
                  onChange={(e) => onPageSizeChange(Number(e.target.value))}
                  className="bg-white border border-border rounded-lg px-2 py-1 text-sm outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                >
                  {[10, 20, 50, 100].map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-8 w-8 p-0 rounded-lg"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage <= 2) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 1) {
                    pageNum = totalPages - 2 + i;
                  } else {
                    pageNum = currentPage - 1 + i;
                  }

                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "primary" : "ghost"}
                      size="sm"
                      onClick={() => onPageChange(pageNum)}
                      className="h-8 w-8 p-0 rounded-lg text-xs font-bold"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
                className="h-8 w-8 p-0 rounded-lg"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={(itemToDelete as any)?.name || (itemToDelete as any)?.title || "this record"}
      />
    </div>
    </TooltipProvider>
  );
}
