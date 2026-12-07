import { IWaterPropertyRepository } from "../../domain/repositories/IWaterPropertyRepository";
import {
  CreatePropertyPayload,
  WaterPropertyItemEntity,
} from "../../domain/entities/WaterPropertyItem";
import { waterPropertyRepository } from "../../infrastructure/repositories/WaterPropertyRepository";

export const createProperty = async (
  payload: CreatePropertyPayload,
  repository: IWaterPropertyRepository = waterPropertyRepository
): Promise<WaterPropertyItemEntity> => {
  return repository.createProperty(payload);
};
