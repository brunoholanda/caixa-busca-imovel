export interface PropertyGeo {
  lat: number
  lng: number
  fonte?: string
}

export interface Property {
  id: string
  uf: string
  cidade: string
  bairro: string
  endereco: string
  preco: number
  valorAvaliacao: number
  desconto: number
  financiamento: string
  descricao: string
  modalidade: string
  link: string
  tipo: string
  quartos: number | null
  vagas: number | null
  areaUtil: number | null
  fotoUrl: string
  fotos: string[]
  geo: PropertyGeo | null
}

export type DatasetSource = 'remote' | 'cache' | 'local'

export interface PropertyDataset {
  uf: string
  atualizadoEm?: string
  total: number
  imoveis: Property[]
  source: DatasetSource
  sourceLabel: string
}

export interface LoadPropertiesOptions {
  forceRefresh?: boolean
}
