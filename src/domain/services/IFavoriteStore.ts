export interface IFavoriteStore {
  getAll(): string[]
  has(id: string): boolean
  add(id: string): void
  remove(id: string): void
  toggle(id: string): boolean
  clear(): void
}
