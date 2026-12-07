"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { Card } from "@/common/component";
import { PropertySummaryEntity } from "../../../domain/entities/WaterPropertyItem";

export interface PropertySummaryCardProps {
  summary: PropertySummaryEntity;
}

/** Single row in the donut chart legend */
const LegendRow: React.FC<{ color: string; label: string; value: number }> = ({
  color,
  label,
  value,
}) => (
  <div className="flex items-center justify-between text-xs">
    <div className="flex items-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-slate-600 font-medium">{label}</span>
    </div>
    <span className="font-bold text-slate-800">{value}</span>
  </div>
);

export const PropertySummaryCard: React.FC<PropertySummaryCardProps> = ({
  summary,
}) => {
  // SVG Donut calculation — Radius = 44, circumference = 2π × 44 ≈ 276.46
  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  const connectedRatio = summary.totalCount > 0 ? summary.connectedCount / summary.totalCount : 0;
  const pendingRatio = 1 - connectedRatio;

  const connectedStroke = connectedRatio * circumference;
  const pendingStroke = pendingRatio * circumference;

  return (
    <Card padding="md" className="rounded-2xl border-slate-200/80 shadow-xs">
      {/* Header */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EBF3FF] text-[#1A6CF0]">
          <Building2 className="h-4 w-4" />
        </div>
        <h3 className="text-xs sm:text-sm font-bold text-slate-800">
          {summary.title}
        </h3>
      </div>

      {/* Donut Chart + Legend */}
      <div className="pt-5 flex flex-col items-center">
        {/* Circular Donut Gauge */}
        <div className="relative flex items-center justify-center">
          <svg className="h-36 w-36 -rotate-90 transform" viewBox="0 0 120 120">
            {/* Background Track */}
            <circle cx="60" cy="60" r={radius} fill="transparent" stroke="#F1F5F9" strokeWidth="10" />
            {/* Orange Segment (Pending) */}
            <circle
              cx="60" cy="60" r={radius} fill="transparent"
              stroke="#F59E0B" strokeWidth="10"
              strokeDasharray={`${pendingStroke} ${circumference}`}
              strokeDashoffset={-connectedStroke}
              strokeLinecap="round"
            />
            {/* Green Segment (Connected) */}
            <circle
              cx="60" cy="60" r={radius} fill="transparent"
              stroke="#10B981" strokeWidth="10"
              strokeDasharray={`${connectedStroke} ${circumference}`}
              strokeDashoffset="0"
              strokeLinecap="round"
            />
          </svg>

          {/* Centered Stat */}
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none">
              {summary.connectedCount}
            </span>
            <span className="text-[11px] font-medium text-slate-400 mt-0.5">Connected</span>
          </div>
        </div>

        {/* Legend — driven by summary.metrics so it's data-driven, not hardcoded */}
        <div className="w-full space-y-3 pt-6 border-t border-slate-100 mt-4">
          {summary.metrics.map((metric) => (
            <LegendRow
              key={metric.label}
              color={metric.color}
              label={metric.label}
              value={metric.value}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};

export default PropertySummaryCard;
