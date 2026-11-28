import { JOAO_PESSOA_BAIRROS_PADRAO } from './NeighborhoodCatalog'

export type SortOption =
  | 'preco-asc'
  | 'preco-desc'
  | 'desconto-desc'
  | 'area-desc'

export interface SearchFilters {
  modalidade: string
  estado: string
  cidade: string
  bairros: string[]
  financiamento: string
  tipoImovel: string
  quartos: string
  vagas: string
  areaMin: number | null
  areaMax: number | null
  faixaValor: string
  buscaTexto: string
  apenasFavoritos: boolean
  ordenacao: SortOption
}

export const FAIXAS_VALOR = [
  { value: '', label: 'Indiferente' },
  { value: '0-100000', label: 'Até R$ 100.000,00' },
  { value: '100000.01-200000', label: 'De R$ 100.000,01 até R$ 200.000,00' },
  { value: '200000.01-400000', label: 'De R$ 200.000,01 até R$ 400.000,00' },
  { value: '400000.01-750000', label: 'De R$ 400.000,01 até R$ 750.000,00' },
  { value: '750000.01-', label: 'Acima de R$ 750.000,00' },
] as const

export const ESTADOS_BRASIL = [
  'AC', 'AL', 'AM', 'AP', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
  'MG', 'MS', 'MT', 'PA', 'PB', 'PE', 'PI', 'PR', 'RJ', 'RN',
  'RO', 'RR', 'RS', 'SC', 'SE', 'SP', 'TO',
] as const

export function createDefaultFilters(): SearchFilters {
  return {
    modalidade: '',
    estado: 'PB',
    cidade: 'JOAO PESSOA',
    bairros: [...JOAO_PESSOA_BAIRROS_PADRAO],
    financiamento: '',
    tipoImovel: 'apartamento',
    quartos: '2',
    vagas: '',
    areaMin: null,
    areaMax: null,
    faixaValor: '0-100000',
    buscaTexto: '',
    apenasFavoritos: false,
    ordenacao: 'preco-asc',
  }
}
