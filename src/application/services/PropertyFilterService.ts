import type { Property } from '../../domain/models/Property'
import type { SearchFilters, SortOption } from '../../domain/models/SearchFilters'

function matchesFaixaValor(preco: number, faixa: string): boolean {
  if (!faixa) return true
  const [minRaw, maxRaw] = faixa.split('-')
  const min = Number(minRaw)
  const max = maxRaw === '' ? Number.POSITIVE_INFINITY : Number(maxRaw)
  return preco >= min && preco <= max
}

function matchesOptionalNumber(
  value: number | null,
  filter: string,
): boolean {
  if (!filter) return true
  if (value === null) return false
  if (filter.endsWith('+')) {
    return value >= Number(filter.replace('+', ''))
  }
  return value === Number(filter)
}

function compareBy(sort: SortOption): (a: Property, b: Property) => number {
  switch (sort) {
    case 'preco-desc':
      return (a, b) => b.preco - a.preco
    case 'desconto-desc':
      return (a, b) => b.desconto - a.desconto
    case 'area-desc':
      return (a, b) => (b.areaUtil ?? 0) - (a.areaUtil ?? 0)
    case 'preco-asc':
    default:
      return (a, b) => a.preco - b.preco
  }
}

export class PropertyFilterService {
  filter(
    properties: Property[],
    filters: SearchFilters,
    favoriteIds: ReadonlySet<string>,
  ): Property[] {
    const city = filters.cidade.trim().toUpperCase()
    const query = filters.buscaTexto.trim().toLowerCase()
    const bairroSet = new Set(filters.bairros.map((b) => b.toUpperCase()))

    const filtered = properties.filter((property) => {
      if (filters.apenasFavoritos && !favoriteIds.has(property.id)) {
        return false
      }

      if (filters.modalidade && property.modalidade !== filters.modalidade) {
        return false
      }

      if (city && property.cidade.toUpperCase() !== city) {
        return false
      }

      if (
        bairroSet.size > 0 &&
        !bairroSet.has(property.bairro.toUpperCase())
      ) {
        return false
      }

      if (
        filters.financiamento &&
        property.financiamento.toLowerCase() !==
          filters.financiamento.toLowerCase()
      ) {
        return false
      }

      if (
        filters.tipoImovel &&
        property.tipo !== filters.tipoImovel.toLowerCase()
      ) {
        return false
      }

      if (!matchesOptionalNumber(property.quartos, filters.quartos)) {
        return false
      }

      if (!matchesOptionalNumber(property.vagas, filters.vagas)) {
        return false
      }

      if (
        filters.areaMin !== null &&
        (property.areaUtil === null || property.areaUtil < filters.areaMin)
      ) {
        return false
      }

      if (
        filters.areaMax !== null &&
        (property.areaUtil === null || property.areaUtil > filters.areaMax)
      ) {
        return false
      }

      if (!matchesFaixaValor(property.preco, filters.faixaValor)) {
        return false
      }

      if (query) {
        const haystack = [
          property.bairro,
          property.endereco,
          property.descricao,
          property.modalidade,
          property.tipo,
        ]
          .join(' ')
          .toLowerCase()

        if (!haystack.includes(query)) return false
      }

      return true
    })

    return [...filtered].sort(compareBy(filters.ordenacao))
  }

  extractCities(properties: Property[]): string[] {
    return [...new Set(properties.map((p) => p.cidade))].sort((a, b) =>
      a.localeCompare(b, 'pt-BR'),
    )
  }

  extractNeighborhoods(properties: Property[], cidade: string): string[] {
    const city = cidade.trim().toUpperCase()
    return [
      ...new Set(
        properties
          .filter((p) => !city || p.cidade.toUpperCase() === city)
          .map((p) => p.bairro)
          .filter(Boolean),
      ),
    ].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  }

  extractModalidades(properties: Property[]): string[] {
    return [...new Set(properties.map((p) => p.modalidade).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b, 'pt-BR'),
    )
  }

  extractTipos(properties: Property[]): string[] {
    return [...new Set(properties.map((p) => p.tipo).filter(Boolean))].sort(
      (a, b) => a.localeCompare(b, 'pt-BR'),
    )
  }
}
