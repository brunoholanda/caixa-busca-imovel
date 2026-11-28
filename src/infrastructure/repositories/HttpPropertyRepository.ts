import { PropertyEnrichmentService } from '../../application/services/PropertyEnrichmentService'
import type { PropertyDataset } from '../../domain/models/Property'
import type { IPropertyRepository } from '../../domain/repositories/IPropertyRepository'

const REMOTE_BASE =
  'https://raw.githubusercontent.com/Zalkya/caixa-imoveis/master/data'

interface RemotePayload {
  uf?: string
  data_geracao_caixa?: string
  coletado_em?: string
  total?: number
  imoveis?: unknown[]
}

interface RawPropertyPayload {
  id: string | number
  uf: string
  cidade: string
  bairro: string
  endereco: string
  preco: number
  valor_avaliacao?: number
  valorAvaliacao?: number
  desconto: number
  financiamento: string
  descricao: string
  modalidade: string
  link: string
  tipo: string
  geo?: { lat: number; lng: number; fonte?: string } | null
}

export class HttpPropertyRepository implements IPropertyRepository {
  private readonly enrichment: PropertyEnrichmentService

  constructor(enrichment: PropertyEnrichmentService = new PropertyEnrichmentService()) {
    this.enrichment = enrichment
  }

  async getByUf(uf: string): Promise<PropertyDataset> {
    const local = await this.tryFetch(`/data/${uf}.json`)
    if (local) return this.mapPayload(uf, local)

    const remote = await this.tryFetch(`${REMOTE_BASE}/${uf}/imoveis.json`)
    if (remote) return this.mapPayload(uf, remote)

    throw new Error(
      `Não foi possível carregar imóveis de ${uf}. Verifique a conexão ou adicione /public/data/${uf}.json.`,
    )
  }

  private async tryFetch(url: string): Promise<RemotePayload | null> {
    try {
      const response = await fetch(url)
      if (!response.ok) return null
      return (await response.json()) as RemotePayload
    } catch {
      return null
    }
  }

  private mapPayload(uf: string, payload: RemotePayload): PropertyDataset {
    const rawList = Array.isArray(payload.imoveis)
      ? (payload.imoveis as RawPropertyPayload[])
      : []
    const imoveis = this.enrichment.enrichMany(rawList)

    return {
      uf: payload.uf ?? uf,
      atualizadoEm: payload.coletado_em ?? payload.data_geracao_caixa,
      total: payload.total ?? imoveis.length,
      imoveis,
    }
  }
}
