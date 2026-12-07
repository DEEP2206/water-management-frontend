"use client";

import React, { useState, useEffect } from "react";
import { X, Building2 } from "lucide-react";
import { Input, Select, Button } from "@/common/component";
import { CreatePropertyPayload } from "../../../domain/entities/WaterPropertyItem";

export interface AddPropertyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreatePropertyPayload) => Promise<void>;
  submitting?: boolean;
}

const PROPERTY_TYPE_OPTIONS = [
  { value: "Residential", label: "Residential" },
  { value: "Commercial", label: "Commercial" },
  { value: "Industrial", label: "Industrial" },
];

const INITIAL_FORM: CreatePropertyPayload = {
  propertyId: "",
  title: "",
  propertyType: "Residential",
  address: "",
  colony: "",
  landmark: "",
  ward: "",
  zone: "",
  city: "",
  state: "",
};

export const AddPropertyDrawer: React.FC<AddPropertyDrawerProps> = ({
  isOpen,
  onClose,
  onSubmit,
  submitting = false,
}) => {
  const [form, setForm] = useState<CreatePropertyPayload>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);

  // Close drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !submitting) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const updateField = (field: keyof CreatePropertyPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await onSubmit(form);
      setForm(INITIAL_FORM);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save property");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => !submitting && onClose()}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
      />

      {/* Right-Side Slide-Over Card */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl border-l border-slate-200">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF3FF] text-[#1A6CF0]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Add New Property</h2>
              <p className="text-xs text-slate-500">
                Enter property &amp; address details to register
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="propertyId"
                label="Property ID *"
                placeholder="e.g. PROP-00126"
                inputSize="sm"
                required
                value={form.propertyId}
                onChange={(e) => updateField("propertyId", e.target.value)}
              />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-700">
                  Property Type *
                </label>
                <Select
                  fullWidth
                  value={form.propertyType}
                  onChange={(val: string) =>
                    updateField(
                      "propertyType",
                      val as CreatePropertyPayload["propertyType"]
                    )
                  }
                  options={PROPERTY_TYPE_OPTIONS}
                  aria-label="Property Type"
                />
              </div>
            </div>

            <Input
              id="title"
              label="Property Title / House No. *"
              placeholder="e.g. House No. 14, Shree Colony"
              inputSize="sm"
              required
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
            />

            <Input
              id="address"
              label="Street Address *"
              placeholder="e.g. Plot 14, Near Main Road"
              inputSize="sm"
              required
              value={form.address}
              onChange={(e) => updateField("address", e.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="colony"
                label="Colony *"
                placeholder="e.g. Shree Colony"
                inputSize="sm"
                required
                value={form.colony}
                onChange={(e) => updateField("colony", e.target.value)}
              />

              <Input
                id="landmark"
                label="Landmark"
                placeholder="e.g. Opposite City Park"
                inputSize="sm"
                value={form.landmark}
                onChange={(e) => updateField("landmark", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="ward"
                label="Ward *"
                placeholder="e.g. 12"
                inputSize="sm"
                required
                value={form.ward}
                onChange={(e) => updateField("ward", e.target.value)}
              />

              <Input
                id="zone"
                label="Zone *"
                placeholder="e.g. West"
                inputSize="sm"
                required
                value={form.zone}
                onChange={(e) => updateField("zone", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                id="city"
                label="City *"
                placeholder="e.g. Pune"
                inputSize="sm"
                required
                value={form.city}
                onChange={(e) => updateField("city", e.target.value)}
              />

              <Input
                id="state"
                label="State *"
                placeholder="e.g. Maharashtra"
                inputSize="sm"
                required
                value={form.state}
                onChange={(e) => updateField("state", e.target.value)}
              />
            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" disabled={submitting}>
              {submitting ? "Saving..." : "Save Property"}
            </Button>
          </div>
        </form>
      </aside>
    </div>
  );
};

export default AddPropertyDrawer;
