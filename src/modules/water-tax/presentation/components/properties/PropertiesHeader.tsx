"use client";

import React from "react";
import { Home, Plus } from "lucide-react";

export interface PropertiesHeaderProps {
  title?: string;
  subtitle?: string;
  actionButtonText?: string;
  onAddNewProperty?: () => void;
}

export const PropertiesHeader: React.FC<PropertiesHeaderProps> = ({
  title = "My Properties",
  subtitle = "Manage your properties and view water connection details. You can add new properties or update existing information.",
  actionButtonText = "+ Add New Property",
  onAddNewProperty,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <Home className="h-6 w-6 text-[#1A6CF0] stroke-[2]" />
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {title}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>

      <button
        type="button"
        onClick={onAddNewProperty}
        className="inline-flex items-center justify-center gap-1.5 self-start sm:self-auto rounded-xl bg-[#1A6CF0] hover:bg-[#1558C9] active:bg-[#1048A8] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-xs hover:shadow transition-all cursor-pointer whitespace-nowrap"
      >
        <Plus className="h-4 w-4" />
        <span>Add New Property</span>
      </button>
    </div>
  );
};

export default PropertiesHeader;
