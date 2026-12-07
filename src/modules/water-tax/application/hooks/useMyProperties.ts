"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  CreatePropertyPayload,
  MyPropertiesScreenData,
  WaterPropertyItemEntity,
} from "../../domain/entities/WaterPropertyItem";
import { getMyPropertiesData } from "../use-cases/getMyPropertiesData";
import { createProperty } from "../use-cases/createProperty";

export interface UseMyPropertiesReturn {
  data: MyPropertiesScreenData | null;
  loading: boolean;
  error: string | null;
  submitting: boolean;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  selectedSort: string;
  setSelectedSort: (sort: string) => void;
  filteredProperties: WaterPropertyItemEntity[];
  addProperty: (payload: CreatePropertyPayload) => Promise<void>;
  refetch: () => void;
}

export const useMyProperties = (): UseMyPropertiesReturn => {
  const [data, setData] = useState<MyPropertiesScreenData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedSort, setSelectedSort] = useState("NEWEST");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getMyPropertiesData();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load properties");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addProperty = useCallback(
    async (payload: CreatePropertyPayload) => {
      try {
        setSubmitting(true);
        await createProperty(payload);
        await fetchData();
      } finally {
        setSubmitting(false);
      }
    },
    [fetchData]
  );

  const filteredProperties = useMemo(() => {
    if (!data?.properties) return [];

    return data.properties.filter((prop) => {
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQuery =
          prop.title.toLowerCase().includes(query) ||
          prop.address.toLowerCase().includes(query) ||
          prop.propertyId.toLowerCase().includes(query) ||
          prop.ward.toLowerCase().includes(query) ||
          prop.zone.toLowerCase().includes(query);
        if (!matchesQuery) return false;
      }

      // Type filter
      if (selectedType !== "ALL") {
        if (prop.propertyType.toLowerCase() !== selectedType.toLowerCase()) {
          return false;
        }
      }

      // Status filter
      if (selectedStatus !== "ALL") {
        if (prop.connectionStatus !== selectedStatus) {
          return false;
        }
      }

      return true;
    });
  }, [data?.properties, searchQuery, selectedType, selectedStatus]);

  return {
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
    refetch: fetchData,
  };
};
