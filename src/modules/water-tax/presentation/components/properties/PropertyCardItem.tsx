"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/common/component";
import { WaterPropertyItemEntity } from "../../../domain/entities/WaterPropertyItem";

export interface PropertyCardItemProps {
  property: WaterPropertyItemEntity;
  onViewDetails?: (property: WaterPropertyItemEntity) => void;
  onApplyConnection?: (property: WaterPropertyItemEntity) => void;
}

export const PropertyCardItem: React.FC<PropertyCardItemProps> = ({
  property,
  onViewDetails,
  onApplyConnection,
}) => {
  const getStatusBadge = () => {
    switch (property.connectionStatus) {
      case "AVAILABLE":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-emerald-200/70 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#047857]">
            <CheckCircle2 className="h-3.5 w-3.5 fill-[#10B981] text-white" />
            <span>Connection Available</span>
          </span>
        );
      case "NO_CONNECTION":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF2F2] border border-red-200/70 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#B91C1C]">
            <AlertTriangle className="h-3.5 w-3.5 text-[#DC2626]" />
            <span>No Connection</span>
          </span>
        );
      case "VERIFICATION_PENDING":
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] border border-amber-200/70 px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#B45309]">
            <Clock className="h-3.5 w-3.5 text-[#F59E0B]" />
            <span>Verification Pending</span>
          </span>
        );
      default:
        return null;
    }
  };

  const getPropertyTypeBadge = () => {
    const isCommercial = property.propertyType === "Commercial";
    return (
      <span
        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide ${
          isCommercial
            ? "bg-[#EDE9FE] text-[#7C3AED]"
            : "bg-[#E0F2FE] text-[#0369A1]"
        }`}
      >
        {property.propertyType}
      </span>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-white shadow-xs hover:shadow-md transition-all duration-200 gap-4 sm:gap-6">
      {/* Left: Thumbnail + Info Group */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1 min-w-0">
        {/* Thumbnail Image */}
        <div className="relative h-24 w-24 sm:h-[105px] sm:w-[105px] shrink-0 rounded-xl overflow-hidden border border-slate-100 bg-slate-100 shadow-xs">
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="105px"
            className="object-cover"
          />
        </div>

        {/* Center Details */}
        <div className="space-y-1.5 flex-1 min-w-0">
          <div>{getPropertyTypeBadge()}</div>

          <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug">
            {property.title}
          </h3>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{property.address}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 font-medium pt-0.5">
            <span>Property ID: {property.propertyId}</span>
            <span>|</span>
            <span>Ward: {property.ward}</span>
            <span>|</span>
            <span>Zone: {property.zone}</span>
          </div>
        </div>
      </div>

      {/* Middle-Right: Connection Status & Tech Details */}
      <div className="lg:w-60 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 space-y-2">
        <div>{getStatusBadge()}</div>

        <div className="space-y-0.5 text-xs text-slate-500 font-normal">
          <div className="flex items-center gap-1">
            <span className="text-slate-400">Connection No:</span>
            <span className="font-medium text-slate-700">
              {property.connectionNumber}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-slate-400">Meter No:</span>
            <span className="font-medium text-slate-700">
              {property.meterNumber}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-slate-400">Activation Date:</span>
            <span className="font-medium text-slate-700">
              {property.activationDate}
            </span>
          </div>
        </div>
      </div>

      {/* Far Right: Actions Column */}
      <div className="shrink-0 flex flex-row lg:flex-col items-center justify-end gap-2.5 min-w-[130px] pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
        {/* Primary Action */}
        <Button
          variant={property.primaryAction.type === "primary" ? "primary" : "outline"}
          size="sm"
          fullWidth
          className="rounded-xl py-2.5 font-semibold text-xs"
          onClick={() =>
            property.primaryAction.type === "primary"
              ? onApplyConnection?.(property)
              : onViewDetails?.(property)
          }
        >
          {property.primaryAction.label}
        </Button>

        {/* Secondary Action */}
        {property.secondaryAction?.type === "dropdown" && (
          <button
            type="button"
            className="inline-flex items-center justify-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors py-1 cursor-pointer"
          >
            <span>{property.secondaryAction.label}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        )}

        {property.secondaryAction?.type === "outline" && (
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            className="rounded-xl font-semibold text-xs"
            onClick={() => onViewDetails?.(property)}
          >
            {property.secondaryAction.label}
          </Button>
        )}
      </div>
    </div>
  );
};

export default PropertyCardItem;
