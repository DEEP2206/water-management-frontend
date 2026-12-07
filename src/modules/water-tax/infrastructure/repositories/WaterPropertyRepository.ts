import { IWaterPropertyRepository } from "../../domain/repositories/IWaterPropertyRepository";
import {
  CreatePropertyPayload,
  MyPropertiesScreenData,
  WaterPropertyItemEntity,
} from "../../domain/entities/WaterPropertyItem";
import myPropertiesScreenJson from "@/mock-data/my-properties.json";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api";

export class WaterPropertyRepository implements IWaterPropertyRepository {
  async getProperties(): Promise<WaterPropertyItemEntity[]> {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch properties (${response.status})`);
    }

    return response.json();
  }

  async getMyPropertiesScreenData(): Promise<MyPropertiesScreenData> {
    const properties = await this.getProperties();

    const total = properties.length;
    const connected = properties.filter((p) => p.hasActiveConnection).length;
    const withoutConnection = total - connected;

    return {
      screenName: myPropertiesScreenJson.screenName,
      screenTitle: myPropertiesScreenJson.screenTitle,
      breadcrumb: myPropertiesScreenJson.breadcrumb,
      pageHeader: myPropertiesScreenJson.pageHeader,
      kpiStats: {
        totalProperties: {
          ...myPropertiesScreenJson.kpiStats.totalProperties,
          count: total,
        },
        propertiesWithConnection: {
          ...myPropertiesScreenJson.kpiStats.propertiesWithConnection,
          count: connected,
        },
        propertiesWithoutConnection: {
          ...myPropertiesScreenJson.kpiStats.propertiesWithoutConnection,
          count: withoutConnection,
        },
      },
      propertySummary: {
        title: myPropertiesScreenJson.propertySummary.title,
        connectedCount: connected,
        totalCount: total,
        metrics: [
          { label: "With Connection", value: connected, color: "#10B981" },
          { label: "Pending Connection", value: withoutConnection, color: "#F59E0B" },
          { label: "Total Properties", value: total, color: "#1E293B" },
        ],
      },
      quickActions: myPropertiesScreenJson.quickActions,
      importantInformation: myPropertiesScreenJson.importantInformation,
      properties,
    };
  }

  async createProperty(
    payload: CreatePropertyPayload
  ): Promise<WaterPropertyItemEntity> {
    const response = await fetch(`${API_BASE_URL}/properties`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `Failed to create property (${response.status})`);
    }

    return response.json();
  }
}

export const waterPropertyRepository = new WaterPropertyRepository();
