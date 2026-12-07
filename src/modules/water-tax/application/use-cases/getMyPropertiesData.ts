import { IWaterPropertyRepository } from "../../domain/repositories/IWaterPropertyRepository";
import { MyPropertiesScreenData } from "../../domain/entities/WaterPropertyItem";
import { waterPropertyRepository } from "../../infrastructure/repositories/WaterPropertyRepository";

export const getMyPropertiesData = async (
  repository: IWaterPropertyRepository = waterPropertyRepository
): Promise<MyPropertiesScreenData> => {
  return repository.getMyPropertiesScreenData();
};
