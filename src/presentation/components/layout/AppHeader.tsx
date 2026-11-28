import { Heart, Home, Menu } from 'lucide-react'

interface AppHeaderProps {
  favoriteCount: number
  showingFavorites: boolean
  onToggleFavorites: () => void
  onOpenFilters: () => void
}

export function AppHeader({
  favoriteCount,
  showingFavorites,
  onToggleFavorites,
  onOpenFilters,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenFilters}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink lg:hidden"
            aria-label="Abrir filtros"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white shadow-sm shadow-brand/30">
              <Home size={18} />
            </span>
            <div>
              <p className="font-display text-lg leading-none font-semibold tracking-tight text-ink sm:text-xl">
                Caixa Busca
              </p>
              <p className="mt-0.5 text-xs text-ink-soft">
                Imóveis com filtros em tempo real
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleFavorites}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition ${
            showingFavorites
              ? 'border-accent bg-accent-soft text-accent'
              : 'border-line bg-white text-ink hover:border-brand/40'
          }`}
        >
          <Heart
            size={16}
            className={showingFavorites ? 'fill-current' : ''}
          />
          Favoritos
          <span className="rounded-full bg-ink/8 px-2 py-0.5 text-xs tabular-nums">
            {favoriteCount}
          </span>
        </button>
      </div>
    </header>
  )
}
