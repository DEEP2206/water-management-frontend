"use client";

import React, { useState } from "react";
import { useMyProperties } from "../../application/hooks/useMyProperties";
import {
  PropertiesBreadcrumb,
  PropertiesHeader,
  PropertiesKPIStatsCard,
  PropertiesFilterBar,
  PropertyCardItem,
  PropertySummaryCard,
  PropertyQuickActionsCard,
  PropertyImportantInfoCard,
  PropertiesPagination,
  AddPropertyDrawer,
} from "../components/properties";

export const MyPropertiesView: React.FC = () => {
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);

  const {
    data,
    loading,
    error,
    submitting,
    searchQuery,
    setSearchQuery,
    selectedType,
    setSelectedType,
    selectedStatus,
    setSelectedStatus,
    selectedSort,
    setSelectedSort,
    filteredProperties,
    addProperty,
  } = useMyProperties();

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#1A6CF0] border-t-transparent" />
          <span className="text-sm font-medium">Loading your properties...</span>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
        <p className="text-sm font-medium">{error || "Failed to load properties"}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Breadcrumb */}
      <PropertiesBreadcrumb items={data.breadcrumb} />

      {/* 2. Page Header with Title and Add Button */}
      <PropertiesHeader
        title={data.pageHeader.title}
        subtitle={data.pageHeader.subtitle}
        actionButtonText={data.pageHeader.actionButton}
        onAddNewProperty={() => setIsAddDrawerOpen(true)}
      />

      {/* 3. 3 Top KPI Stat Boxes */}
      <PropertiesKPIStatsCard stats={data.kpiStats} />

      {/* 4. Main 2-Column Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Filter Bar + Properties List + Pagination (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Search & Filter Toolbar */}
          <PropertiesFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            selectedSort={selectedSort}
            onSortChange={setSelectedSort}
          />

          {/* Section Header */}
          <div className="flex items-center justify-between pt-1">
            <h2 className="text-sm sm:text-base font-bold text-slate-800">
              My Properties ({filteredProperties.length})
            </h2>
          </div>

          {/* Property Cards List */}
          <div className="space-y-4">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <PropertyCardItem key={property.id} property={property} />
              ))
            ) : (
              <div className="p-8 text-center rounded-2xl border border-slate-200 bg-white">
                <p className="text-sm text-slate-500 font-medium">
                  No properties match your filter criteria.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <PropertiesPagination
            currentPage={1}
            totalPages={1}
            startItem={filteredProperties.length > 0 ? 1 : 0}
            endItem={filteredProperties.length}
            totalItems={data.properties.length}
          />
        </div>

        {/* Right Column: Property Summary + Quick Actions + Important Info (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          {/* 1. Property Summary Donut Chart Card */}
          <PropertySummaryCard summary={data.propertySummary} />

          {/* 2. Quick Actions Card */}
          <PropertyQuickActionsCard
            items={data.quickActions.items}
            onActionClick={(actionId) => {
              if (actionId === "act-add-property") setIsAddDrawerOpen(true);
            }}
          />

          {/* 3. Important Information Card */}
          <PropertyImportantInfoCard
            heading={data.importantInformation.heading}
            description={data.importantInformation.description}
          />
        </div>
      </div>

      {/* Right-Side Add Property Drawer */}
      <AddPropertyDrawer
        isOpen={isAddDrawerOpen}
        onClose={() => setIsAddDrawerOpen(false)}
        onSubmit={addProperty}
        submitting={submitting}
      />
    </div>
  );
};

export default MyPropertiesView;
