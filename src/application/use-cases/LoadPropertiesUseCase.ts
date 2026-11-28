import type {
  LoadPropertiesOptions,
  PropertyDataset,
} from '../../domain/models/Property'
import type { IPropertyRepository } from '../../domain/repositories/IPropertyRepository'

export class LoadPropertiesUseCase {
  private readonly repository: IPropertyRepository

  constructor(repository: IPropertyRepository) {
    this.repository = repository
  }

  execute(uf: string, options?: LoadPropertiesOptions): Promise<PropertyDataset> {
    const normalized = uf.trim().toUpperCase()
    if (!normalized) {
      return Promise.reject(
        new Error('Informe um estado (UF) para carregar os imóveis.'),
      )
    }
    return this.repository.getByUf(normalized, options)
  }
}
