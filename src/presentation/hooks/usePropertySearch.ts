import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import type { Property } from '../../domain/models/Property'
import { getCatalogNeighborhoods } from '../../domain/models/NeighborhoodCatalog'
import {
  createDefaultFilters,
  type SearchFilters,
} from '../../domain/models/SearchFilters'
import { container } from '../../shared/container'
import { useFavorites } from '../context/FavoritesContext'

interface UsePropertySearchResult {
  filters: SearchFilters
  setFilters: (next: SearchFilters | ((prev: SearchFilters) => SearchFilters)) => void
  updateFilter: <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) => void
  properties: Property[]
  results: Property[]
  cities: string[]
  neighborhoods: string[]
  modalidades: string[]
  tipos: string[]
  loading: boolean
  error: string | null
  atualizadoEm?: string
  totalDataset: number
}

export function usePropertySearch(): UsePropertySearchResult {
  const { favoriteIds } = useFavorites()
  const [filters, setFilters] = useState<SearchFilters>(createDefaultFilters)
  const [properties, setProperties] = useState<Property[]>([])
  const [atualizadoEm, setAtualizadoEm] = useState<string | undefined>()
  const [totalDataset, setTotalDataset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const deferredFilters = useDeferredValue(filters)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const dataset = await container.loadProperties.execute(filters.estado)
        if (cancelled) return
        setProperties(dataset.imoveis)
        setAtualizadoEm(dataset.atualizadoEm)
        setTotalDataset(dataset.total)
      } catch (err) {
        if (cancelled) return
        setProperties([])
        setError(err instanceof Error ? err.message : 'Erro ao carregar imóveis')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [filters.estado])

  const results = useMemo(
    () =>
      container.filterService.filter(
        properties,
        deferredFilters,
        favoriteIds,
      ),
    [properties, deferredFilters, favoriteIds],
  )

  const cities = useMemo(
    () => container.filterService.extractCities(properties),
    [properties],
  )

  const neighborhoods = useMemo(() => {
    const fromDataset = container.filterService.extractNeighborhoods(
      properties,
      deferredFilters.cidade,
    )
    return getCatalogNeighborhoods(deferredFilters.cidade, fromDataset)
  }, [properties, deferredFilters.cidade])

  const modalidades = useMemo(
    () => container.filterService.extractModalidades(properties),
    [properties],
  )

  const tipos = useMemo(
    () => container.filterService.extractTipos(properties),
    [properties],
  )

  function updateFilter<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) {
    setFilters((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'estado') {
        next.cidade = ''
        next.bairros = []
      }
      if (key === 'cidade') {
        next.bairros = []
      }
      return next
    })
  }

  return {
    filters,
    setFilters,
    updateFilter,
    properties,
    results,
    cities,
    neighborhoods,
    modalidades,
    tipos,
    loading,
    error,
    atualizadoEm,
    totalDataset,
  }
}
