import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { DatasetSource, Property } from '../../domain/models/Property'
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
  refreshing: boolean
  error: string | null
  atualizadoEm?: string
  totalDataset: number
  dataSource: DatasetSource | null
  dataSourceLabel: string | null
  refresh: () => void
}

export function usePropertySearch(): UsePropertySearchResult {
  const { favoriteIds } = useFavorites()
  const [filters, setFilters] = useState<SearchFilters>(createDefaultFilters)
  const [properties, setProperties] = useState<Property[]>([])
  const [atualizadoEm, setAtualizadoEm] = useState<string | undefined>()
  const [totalDataset, setTotalDataset] = useState(0)
  const [dataSource, setDataSource] = useState<DatasetSource | null>(null)
  const [dataSourceLabel, setDataSourceLabel] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reloadToken, setReloadToken] = useState(0)
  const forceRefreshRef = useRef(false)

  const deferredFilters = useDeferredValue(filters)

  useEffect(() => {
    let cancelled = false
    const shouldForce = forceRefreshRef.current

    async function load() {
      if (shouldForce) setRefreshing(true)
      else setLoading(true)
      setError(null)

      try {
        const dataset = await container.loadProperties.execute(filters.estado, {
          forceRefresh: shouldForce,
        })
        if (cancelled) return
        setProperties(dataset.imoveis)
        setAtualizadoEm(dataset.atualizadoEm)
        setTotalDataset(dataset.total)
        setDataSource(dataset.source)
        setDataSourceLabel(dataset.sourceLabel)
      } catch (err) {
        if (cancelled) return
        setProperties([])
        setDataSource(null)
        setDataSourceLabel(null)
        setError(err instanceof Error ? err.message : 'Erro ao carregar imóveis')
      } finally {
        forceRefreshRef.current = false
        if (!cancelled) {
          setLoading(false)
          setRefreshing(false)
        }
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [filters.estado, reloadToken])

  const refresh = useCallback(() => {
    forceRefreshRef.current = true
    setReloadToken((token) => token + 1)
  }, [])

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
    refreshing,
    error,
    atualizadoEm,
    totalDataset,
    dataSource,
    dataSourceLabel,
    refresh,
  }
}
