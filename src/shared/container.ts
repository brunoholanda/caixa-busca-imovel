import { PropertyFilterService } from '../application/services/PropertyFilterService'
import { LoadPropertiesUseCase } from '../application/use-cases/LoadPropertiesUseCase'
import { ToggleFavoriteUseCase } from '../application/use-cases/ToggleFavoriteUseCase'
import { HttpPropertyRepository } from '../infrastructure/repositories/HttpPropertyRepository'
import { LocalStorageFavoriteStore } from '../infrastructure/storage/LocalStorageFavoriteStore'

const propertyRepository = new HttpPropertyRepository()
const favoriteStore = new LocalStorageFavoriteStore()

export const container = {
  loadProperties: new LoadPropertiesUseCase(propertyRepository),
  toggleFavorite: new ToggleFavoriteUseCase(favoriteStore),
  filterService: new PropertyFilterService(),
  favoriteStore,
} as const
