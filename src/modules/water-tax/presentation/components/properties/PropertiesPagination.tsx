"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PropertiesPaginationProps {
  currentPage?: number;
  totalPages?: number;
  startItem?: number;
  endItem?: number;
  totalItems?: number;
  onPageChange?: (page: number) => void;
}

export const PropertiesPagination: React.FC<PropertiesPaginationProps> = ({
  currentPage = 1,
  totalPages = 1,
  startItem = 1,
  endItem = 3,
  totalItems = 3,
  onPageChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 text-xs text-slate-500">
      <div>
        Showing {startItem} - {endItem} of {totalItems} properties
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange?.(currentPage - 1)}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <button
          type="button"
          className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1A6CF0] text-white font-bold text-xs shadow-xs"
        >
          {currentPage}
        </button>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange?.(currentPage + 1)}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default PropertiesPagination;
