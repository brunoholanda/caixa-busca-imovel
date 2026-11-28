import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { container } from '../../shared/container'

interface FavoritesContextValue {
  favoriteIds: ReadonlySet<string>
  count: number
  isFavorite: (id: string) => boolean
  toggleFavorite: (id: string) => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() =>
    container.toggleFavorite.list(),
  )

  const favoriteIds = useMemo(() => new Set(ids), [ids])

  const toggleFavorite = useCallback((id: string) => {
    container.toggleFavorite.execute(id)
    setIds(container.toggleFavorite.list())
  }, [])

  const isFavorite = useCallback(
    (id: string) => favoriteIds.has(id),
    [favoriteIds],
  )

  const value = useMemo(
    () => ({
      favoriteIds,
      count: ids.length,
      isFavorite,
      toggleFavorite,
    }),
    [favoriteIds, ids.length, isFavorite, toggleFavorite],
  )

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext)
  if (!ctx) {
    throw new Error('useFavorites deve ser usado dentro de FavoritesProvider')
  }
  return ctx
}
