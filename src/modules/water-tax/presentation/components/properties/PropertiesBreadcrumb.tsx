"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface PropertiesBreadcrumbProps {
  items?: Array<{ label: string; href: string; current?: boolean }>;
}

export const PropertiesBreadcrumb: React.FC<PropertiesBreadcrumbProps> = ({
  items = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "My Properties", href: "/properties", current: true },
  ],
}) => {
  return (
    <nav className="flex items-center text-xs text-slate-500 mb-2">
      {items.map((item, index) => {
        const isLast = index === items.length - 1 || item.current;
        return (
          <React.Fragment key={item.label}>
            {index > 0 && (
              <ChevronRight className="h-3.5 w-3.5 mx-1.5 text-slate-400 shrink-0" />
            )}
            {isLast ? (
              <span className="text-slate-600 font-medium">{item.label}</span>
            ) : (
              <Link
                href={item.href}
                className="text-[#1A6CF0] hover:underline font-medium transition-colors"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default PropertiesBreadcrumb;
