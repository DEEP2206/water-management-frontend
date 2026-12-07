import {
  CreatePropertyPayload,
  MyPropertiesScreenData,
  WaterPropertyItemEntity,
} from "../entities/WaterPropertyItem";

export interface IWaterPropertyRepository {
  getMyPropertiesScreenData(): Promise<MyPropertiesScreenData>;
  getProperties(): Promise<WaterPropertyItemEntity[]>;
  createProperty(payload: CreatePropertyPayload): Promise<WaterPropertyItemEntity>;
}
