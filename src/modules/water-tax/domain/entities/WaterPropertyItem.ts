export type ConnectionStatusType = "AVAILABLE" | "NO_CONNECTION" | "VERIFICATION_PENDING";

export interface PropertyAction {
  label: string;
  type: "primary" | "outline" | "dropdown";
}

export interface WaterPropertyItemEntity {
  id: string;
  propertyId: string;
  title: string;
  propertyType: "Residential" | "Commercial" | "Industrial";
  address: string;
  colony?: string;
  landmark?: string;
  ward: string;
  zone: string;
  city?: string;
  state?: string;
  image: string;
  connectionStatus: ConnectionStatusType;
  connectionStatusLabel: string;
  connectionNumber: string;
  meterNumber: string;
  activationDate: string;
  hasActiveConnection: boolean;
  primaryAction: PropertyAction;
  secondaryAction?: PropertyAction;
}

export interface PropertyKPIStats {
  totalProperties: {
    count: number;
    label: string;
    subtext: string;
  };
  propertiesWithConnection: {
    count: number;
    label: string;
    subtext: string;
  };
  propertiesWithoutConnection: {
    count: number;
    label: string;
    subtext: string;
  };
}

export interface PropertySummaryMetric {
  label: string;
  value: number;
  color: string;
}

export interface PropertySummaryEntity {
  title: string;
  connectedCount: number;
  totalCount: number;
  metrics: PropertySummaryMetric[];
}

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface MyPropertiesScreenData {
  screenName: string;
  screenTitle: string;
  breadcrumb: Array<{ label: string; href: string; current?: boolean }>;
  pageHeader: {
    title: string;
    subtitle: string;
    actionButton: string;
  };
  kpiStats: PropertyKPIStats;
  propertySummary: PropertySummaryEntity;
  quickActions: {
    title: string;
    items: QuickActionItem[];
  };
  importantInformation: {
    title: string;
    heading: string;
    description: string;
  };
  properties: WaterPropertyItemEntity[];
}

export interface CreatePropertyPayload {
  propertyId: string;
  title: string;
  propertyType: "Residential" | "Commercial" | "Industrial";
  address: string;
  colony: string;
  landmark: string;
  ward: string;
  zone: string;
  city: string;
  state: string;
}
