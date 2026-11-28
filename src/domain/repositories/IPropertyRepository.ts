import type { PropertyDataset } from '../models/Property'

export interface IPropertyRepository {
  getByUf(uf: string): Promise<PropertyDataset>
}
