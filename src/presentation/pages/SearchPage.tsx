import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { createDefaultFilters } from '../../domain/models/SearchFilters'
import type { DatasetSource, Property } from '../../domain/models/Property'
import { useFavorites } from '../context/FavoritesContext'
import { usePropertySearch } from '../hooks/usePropertySearch'
import { FilterPanel } from '../components/filters/FilterPanel'
import { AppFooter } from '../components/layout/AppFooter'
import { AppHeader } from '../components/layout/AppHeader'
import { PropertyGrid } from '../components/properties/PropertyGrid'
import { PropertyModal } from '../components/properties/PropertyModal'

function formatDatasetDate(value: string): string {
  const br = value.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}:\d{2}(?::\d{2})?))?/)
  if (br) {
    const [, day, month, year, time] = br
    return time ? `${day}/${month}/${year} ${time}` : `${day}/${month}/${year}`
  }

  const parsed = new Date(value)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleString('pt-BR')
  }

  return value
}

function sourceBadge(source: DatasetSource | null): string {
  switch (source) {
    case 'remote':
      return 'Espelho remoto'
    case 'cache':
      return 'Cache do navegador'
    case 'local':
      return 'Arquivo local'
    default:
      return '—'
  }
}

export function SearchPage() {
  const {
    filters,
    setFilters,
    updateFilter,
    results,
    cities,
    neighborhoods,
    modalidades,
    tipos,
    loading,
    refreshing,
    error,
    atualizadoEm,
    totalDataset,
    dataSource,
    refresh,
  } = usePropertySearch()

  const { favoriteIds, count, isFavorite, toggleFavorite } = useFavorites()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selected, setSelected] = useState<Property | null>(null)

  function handleToggleFavoritesView() {
    updateFilter('apenasFavoritos', !filters.apenasFavoritos)
  }

  return (
    <div className="min-h-screen">
      <AppHeader
        favoriteCount={count}
        showingFavorites={filters.apenasFavoritos}
        onToggleFavorites={handleToggleFavoritesView}
        onOpenFilters={() => setFiltersOpen(true)}
      />

      <div className="mx-auto flex max-w-[1440px]">
        <FilterPanel
          filters={filters}
          cities={cities}
          neighborhoods={neighborhoods}
          modalidades={modalidades}
          tipos={tipos}
          resultCount={results.length}
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          onChange={updateFilter}
          onReset={() => setFilters(createDefaultFilters())}
        />

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6">
          <section className="mb-5 animate-fade-up">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-3xl text-ink sm:text-4xl">
                  Resultados
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-ink-soft">
                  Filtros reativos sem recarregar a página. Dados da lista
                  pública da Caixa para {filters.estado}
                  {filters.cidade ? ` · ${filters.cidade}` : ''}, via espelho
                  remoto.
                </p>
              </div>

              <div className="flex items-end gap-3">
                <button
                  type="button"
                  onClick={refresh}
                  disabled={loading || refreshing}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink transition hover:border-brand/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    size={16}
                    className={refreshing ? 'animate-spin' : ''}
                  />
                  {refreshing ? 'Atualizando…' : 'Atualizar dados'}
                </button>

                <div className="rounded-2xl border border-line bg-white px-4 py-3 text-right shadow-sm">
                  <p className="text-2xl font-bold tabular-nums text-brand">
                    {loading ? '…' : results.length}
                  </p>
                  <p className="text-xs text-ink-soft">
                    de {totalDataset} no estado
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
              <span className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-deep">
                {sourceBadge(dataSource)}
              </span>
              {atualizadoEm && (
                <span>Base atualizada em {formatDatasetDate(atualizadoEm)}</span>
              )}
              <span>Cache do navegador: até 1h · use Atualizar para forçar</span>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm text-accent">
                {error}
              </div>
            )}
          </section>

          <PropertyGrid
            properties={results}
            favoriteIds={favoriteIds}
            loading={loading}
            onOpen={setSelected}
            onToggleFavorite={toggleFavorite}
          />
        </main>
      </div>

      <AppFooter />

      <PropertyModal
        property={selected}
        filters={filters}
        isFavorite={selected ? isFavorite(selected.id) : false}
        onClose={() => setSelected(null)}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  )
}
