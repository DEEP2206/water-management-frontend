"use client";

import React from "react";
import { Home, Droplet, AlertTriangle } from "lucide-react";
import { KPIStatCard } from "@/common/component";
import { PropertyKPIStats } from "../../../domain/entities/WaterPropertyItem";

export interface PropertiesKPIStatsProps {
  stats: PropertyKPIStats;
}

export const PropertiesKPIStatsCard: React.FC<PropertiesKPIStatsProps> = ({
  stats,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <KPIStatCard
        icon={<Home className="h-6 w-6 stroke-[2]" />}
        iconBg="bg-[#EBF3FF]"
        iconColor="text-[#1A6CF0]"
        label={stats.totalProperties.label}
        count={stats.totalProperties.count}
        subtext={stats.totalProperties.subtext}
      />

      <KPIStatCard
        icon={<Droplet className="h-6 w-6 fill-[#10B981] stroke-[1.5]" />}
        iconBg="bg-[#ECFDF5]"
        iconColor="text-[#10B981]"
        label={stats.propertiesWithConnection.label}
        count={stats.propertiesWithConnection.count}
        subtext={stats.propertiesWithConnection.subtext}
      />

      <KPIStatCard
        icon={<AlertTriangle className="h-6 w-6 stroke-[2]" />}
        iconBg="bg-[#FFFBEB]"
        iconColor="text-[#F59E0B]"
        label={stats.propertiesWithoutConnection.label}
        count={stats.propertiesWithoutConnection.count}
        subtext={stats.propertiesWithoutConnection.subtext}
      />
    </div>
  );
};

export default PropertiesKPIStatsCard;
