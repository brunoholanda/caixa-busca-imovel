import type { IFavoriteStore } from '../../domain/services/IFavoriteStore'

const STORAGE_KEY = 'caixa-busca:favorites'

export class LocalStorageFavoriteStore implements IFavoriteStore {
  private read(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return []
      const parsed: unknown = JSON.parse(raw)
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : []
    } catch {
      return []
    }
  }

  private write(ids: string[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  }

  getAll(): string[] {
    return this.read()
  }

  has(id: string): boolean {
    return this.read().includes(id)
  }

  add(id: string): void {
    const ids = this.read()
    if (!ids.includes(id)) {
      this.write([...ids, id])
    }
  }

  remove(id: string): void {
    this.write(this.read().filter((item) => item !== id))
  }

  toggle(id: string): boolean {
    if (this.has(id)) {
      this.remove(id)
      return false
    }
    this.add(id)
    return true
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY)
  }
}
