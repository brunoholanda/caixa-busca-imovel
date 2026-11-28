import type { IFavoriteStore } from '../../domain/services/IFavoriteStore'

export class ToggleFavoriteUseCase {
  private readonly store: IFavoriteStore

  constructor(store: IFavoriteStore) {
    this.store = store
  }

  execute(propertyId: string): boolean {
    return this.store.toggle(propertyId)
  }

  list(): string[] {
    return this.store.getAll()
  }

  isFavorite(propertyId: string): boolean {
    return this.store.has(propertyId)
  }
}
