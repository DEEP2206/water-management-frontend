"use client";

import React from "react";
import { Info, Droplet } from "lucide-react";
import { Card } from "@/common/component/Card";

export interface PropertyImportantInfoCardProps {
  heading?: string;
  description?: string;
}

export const PropertyImportantInfoCard: React.FC<PropertyImportantInfoCardProps> = ({
  heading = "Have a new property?",
  description = "Make sure to add your property details before applying for water connection or meter services.",
}) => {
  return (
    <Card padding="md" className="rounded-2xl border-slate-200/80 shadow-xs">
      {/* Header */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EBF3FF] text-[#1A6CF0]">
          <Info className="h-4 w-4" />
        </div>
        <h3 className="text-xs sm:text-sm font-bold text-slate-800">
          Important Information
        </h3>
      </div>

      {/* Content Box */}
      <div className="mt-4 p-4 rounded-xl bg-[#F0F7FF] border border-blue-100/70 flex items-start gap-3.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1A6CF0] text-white shadow-xs">
          <Droplet className="h-5 w-5 fill-white text-white" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-slate-900 leading-snug">
            {heading}
          </h4>
          <p className="text-[11px] text-slate-600 leading-relaxed font-normal">
            {description}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default PropertyImportantInfoCard;
