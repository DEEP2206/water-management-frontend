"use client";

import React from "react";
import { Search } from "lucide-react";
import { Select } from "@/common/component";

export interface PropertiesFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedSort: string;
  onSortChange: (sort: string) => void;
}

const PROPERTY_TYPE_OPTIONS = [
  { value: "ALL", label: "All Property Types" },
  { value: "Residential", label: "Residential" },
  { value: "Commercial", label: "Commercial" },
  { value: "Industrial", label: "Industrial" },
];

const CONNECTION_STATUS_OPTIONS = [
  { value: "ALL", label: "All Connection Status" },
  { value: "AVAILABLE", label: "Connection Available" },
  { value: "NO_CONNECTION", label: "No Connection" },
  { value: "VERIFICATION_PENDING", label: "Verification Pending" },
];

const SORT_OPTIONS = [
  { value: "NEWEST", label: "Sort by Newest First" },
  { value: "OLDEST", label: "Sort by Oldest First" },
  { value: "ID", label: "Sort by Property ID" },
];

export const PropertiesFilterBar: React.FC<PropertiesFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
  selectedSort,
  onSortChange,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-3 p-3 sm:p-3.5 rounded-2xl border border-slate-200/90 bg-white shadow-xs">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[220px]">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by property number, address or area..."
          className="w-full rounded-xl border border-transparent bg-slate-50/70 hover:bg-slate-100/70 focus:bg-white focus:border-[#1A6CF0] py-2 pl-10 pr-3.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1A6CF0]/15 transition-all"
        />
      </div>

      {/* Property Type Dropdown */}
      <Select
        value={selectedType}
        onChange={onTypeChange}
        options={PROPERTY_TYPE_OPTIONS}
        aria-label="Filter by property type"
      />

      {/* Connection Status Dropdown */}
      <Select
        value={selectedStatus}
        onChange={onStatusChange}
        options={CONNECTION_STATUS_OPTIONS}
        aria-label="Filter by connection status"
      />

      {/* Sort By Dropdown */}
      <Select
        value={selectedSort}
        onChange={onSortChange}
        options={SORT_OPTIONS}
        aria-label="Sort properties"
      />
    </div>
  );
};

export default PropertiesFilterBar;
