import {
  FAIXAS_VALOR,
  type SearchFilters,
} from '../domain/models/SearchFilters'

function labelOrIndiferente(value: string): string {
  return value.trim() ? value : 'Indiferente'
}

function faixaLabel(value: string): string {
  return FAIXAS_VALOR.find((item) => item.value === value)?.label ?? 'Indiferente'
}

export interface FilterSummaryItem {
  label: string
  value: string
}

export function buildFilterSummary(filters: SearchFilters): FilterSummaryItem[] {
  return [
    { label: 'Modalidade', value: labelOrIndiferente(filters.modalidade) },
    { label: 'Estado', value: filters.estado || '—' },
    { label: 'Cidade', value: labelOrIndiferente(filters.cidade) },
    {
      label: 'Bairro(s)',
      value:
        filters.bairros.length > 0
          ? filters.bairros.join(', ')
          : 'Todos',
    },
    {
      label: 'Financiamento',
      value: labelOrIndiferente(filters.financiamento),
    },
    {
      label: 'Tipo do imóvel',
      value: labelOrIndiferente(filters.tipoImovel),
    },
    { label: 'Quartos', value: labelOrIndiferente(filters.quartos) },
    { label: 'Vagas', value: labelOrIndiferente(filters.vagas) },
    {
      label: 'Área útil',
      value:
        filters.areaMin === null && filters.areaMax === null
          ? 'Indiferente'
          : `${filters.areaMin ?? '—'} – ${filters.areaMax ?? '—'} m²`,
    },
    { label: 'Faixa de valor', value: faixaLabel(filters.faixaValor) },
  ]
}
