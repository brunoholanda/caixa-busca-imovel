import type { Property } from '../../../domain/models/Property'
import { PropertyCard } from './PropertyCard'

interface PropertyGridProps {
  properties: Property[]
  favoriteIds: ReadonlySet<string>
  loading: boolean
  onOpen: (property: Property) => void
  onToggleFavorite: (id: string) => void
}

function SkeletonCard() {
  return (
    <div className="h-72 animate-pulse rounded-2xl border border-line bg-white/70" />
  )
}

export function PropertyGrid({
  properties,
  favoriteIds,
  loading,
  onOpen,
  onToggleFavorite,
}: PropertyGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-white/70 px-6 py-16 text-center">
        <p className="font-display text-2xl text-ink">Nenhum imóvel encontrado</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
          Ajuste os filtros na barra lateral. A busca atualiza na hora, sem
          recarregar a página.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {properties.map((property, index) => (
        <PropertyCard
          key={property.id}
          property={property}
          index={index}
          isFavorite={favoriteIds.has(property.id)}
          onOpen={onOpen}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
