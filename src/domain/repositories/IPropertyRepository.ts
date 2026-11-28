import type {
  LoadPropertiesOptions,
  PropertyDataset,
} from '../models/Property'

export interface IPropertyRepository {
  getByUf(uf: string, options?: LoadPropertiesOptions): Promise<PropertyDataset>
}
