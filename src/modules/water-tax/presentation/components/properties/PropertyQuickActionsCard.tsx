"use client";

import React from "react";
import { Zap, PlusCircle, Search, FileText } from "lucide-react";
import { Card } from "@/common/component/Card";
import { QuickActionItem } from "../../../domain/entities/WaterPropertyItem";

export interface PropertyQuickActionsCardProps {
  items?: QuickActionItem[];
  onActionClick?: (actionId: string) => void;
}

export const PropertyQuickActionsCard: React.FC<PropertyQuickActionsCardProps> = ({
  items = [
    {
      id: "act-add-property",
      title: "Add New Property",
      description: "Register a new property with the corporation",
      icon: "target",
    },
    {
      id: "act-check-conn",
      title: "Check Water Connection",
      description: "Verify if your property has an existing connection",
      icon: "search",
    },
    {
      id: "act-apply-conn",
      title: "Apply for New Connection",
      description: "Start the water connection application process",
      icon: "file-text",
    },
  ],
  onActionClick,
}) => {
  const getActionIcon = (icon: string) => {
    switch (icon) {
      case "target":
        return <PlusCircle className="h-4 w-4 text-[#1A6CF0]" />;
      case "search":
        return <Search className="h-4 w-4 text-[#1A6CF0]" />;
      case "file-text":
        return <FileText className="h-4 w-4 text-[#1A6CF0]" />;
      default:
        return <PlusCircle className="h-4 w-4 text-[#1A6CF0]" />;
    }
  };

  return (
    <Card padding="md" className="rounded-2xl border-slate-200/80 shadow-xs">
      {/* Header */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EBF3FF] text-[#1A6CF0]">
          <Zap className="h-4 w-4 fill-[#1A6CF0]" />
        </div>
        <h3 className="text-xs sm:text-sm font-bold text-slate-800">
          Quick Actions
        </h3>
      </div>

      {/* Action Items List */}
      <div className="pt-3 space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => onActionClick?.(item.id)}
            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EBF3FF] group-hover:bg-blue-100 transition-colors mt-0.5">
              {getActionIcon(item.icon)}
            </div>
            <div className="space-y-0.5 min-w-0">
              <h4 className="text-xs font-bold text-slate-800 group-hover:text-[#1A6CF0] transition-colors leading-tight">
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-400 leading-tight">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default PropertyQuickActionsCard;
