import React from "react";

export interface KPIStatCardProps {
  /** Icon element to display (e.g. a lucide icon) */
  icon: React.ReactNode;
  /** Background color class for the icon container, e.g. "bg-[#EBF3FF]" */
  iconBg: string;
  /** Text/icon color class for the icon, e.g. "text-[#1A6CF0]" */
  iconColor: string;
  /** Small label above the count */
  label: string;
  /** The main large number */
  count: number;
  /** Smaller helper text below the count */
  subtext: string;
  /** Optional extra class on the outer wrapper */
  className?: string;
}

export const KPIStatCard: React.FC<KPIStatCardProps> = ({
  icon,
  iconBg,
  iconColor,
  label,
  count,
  subtext,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center gap-4 p-5 rounded-2xl border border-slate-200/80 bg-white shadow-xs ${className}`}
    >
      {/* Icon Badge */}
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${iconBg} ${iconColor}`}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="space-y-0.5">
        <span className="text-xs font-medium text-slate-500">{label}</span>
        <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          {count}
        </div>
        <p className="text-[11px] text-slate-400">{subtext}</p>
      </div>
    </div>
  );
};

export default KPIStatCard;

