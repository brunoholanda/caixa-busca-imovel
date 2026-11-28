import { PropertyEnrichmentService } from '../../application/services/PropertyEnrichmentService'
import type {
  DatasetSource,
  LoadPropertiesOptions,
  PropertyDataset,
} from '../../domain/models/Property'
import type { IPropertyRepository } from '../../domain/repositories/IPropertyRepository'

/** Espelho público atualizado periodicamente a partir das listas oficiais da Caixa. */
const REMOTE_MIRRORS = [
  'https://raw.githubusercontent.com/Zalkya/caixa-imoveis/master/data',
  'https://cdn.jsdelivr.net/gh/Zalkya/caixa-imoveis@master/data',
] as const

const CACHE_PREFIX = 'caixa-busca:dataset:'
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hora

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

interface CacheEnvelope {
  savedAt: number
  payload: RemotePayload
  mirrorUrl: string
}

export class HttpPropertyRepository implements IPropertyRepository {
  private readonly enrichment: PropertyEnrichmentService

  constructor(enrichment: PropertyEnrichmentService = new PropertyEnrichmentService()) {
    this.enrichment = enrichment
  }

  async getByUf(
    uf: string,
    options: LoadPropertiesOptions = {},
  ): Promise<PropertyDataset> {
    const forceRefresh = options.forceRefresh === true

    if (!forceRefresh) {
      const cached = this.readCache(uf)
      if (cached) {
        return this.mapPayload(uf, cached.payload, 'cache', cached.mirrorUrl)
      }
    } else {
      this.clearCache(uf)
    }

    const remote = await this.fetchFromMirrors(uf, forceRefresh)
    if (remote) {
      this.writeCache(uf, remote.payload, remote.url)
      return this.mapPayload(uf, remote.payload, 'remote', remote.url)
    }

    const local = await this.tryFetch(`/data/${uf}.json`, false)
    if (local) {
      return this.mapPayload(
        uf,
        local,
        'local',
        `/data/${uf}.json (fallback offline)`,
      )
    }

    throw new Error(
      `Não foi possível carregar imóveis de ${uf} pelo espelho remoto. Verifique sua conexão.`,
    )
  }

  private async fetchFromMirrors(
    uf: string,
    forceRefresh: boolean,
  ): Promise<{ payload: RemotePayload; url: string } | null> {
    for (const base of REMOTE_MIRRORS) {
      const url = `${base}/${uf}/imoveis.json`
      const payload = await this.tryFetch(url, forceRefresh)
      if (payload?.imoveis && Array.isArray(payload.imoveis)) {
        return { payload, url }
      }
    }
    return null
  }

  private async tryFetch(
    url: string,
    forceRefresh: boolean,
  ): Promise<RemotePayload | null> {
    try {
      const finalUrl = forceRefresh
        ? `${url}${url.includes('?') ? '&' : '?'}t=${Date.now()}`
        : url

      const response = await fetch(finalUrl, {
        cache: forceRefresh ? 'no-store' : 'default',
      })
      if (!response.ok) return null
      return (await response.json()) as RemotePayload
    } catch {
      return null
    }
  }

  private readCache(uf: string): CacheEnvelope | null {
    try {
      const raw = sessionStorage.getItem(`${CACHE_PREFIX}${uf}`)
      if (!raw) return null
      const parsed = JSON.parse(raw) as CacheEnvelope
      if (!parsed?.payload || !parsed.savedAt) return null
      if (Date.now() - parsed.savedAt > CACHE_TTL_MS) {
        this.clearCache(uf)
        return null
      }
      return parsed
    } catch {
      return null
    }
  }

  private writeCache(
    uf: string,
    payload: RemotePayload,
    mirrorUrl: string,
  ): void {
    try {
      const envelope: CacheEnvelope = {
        savedAt: Date.now(),
        payload,
        mirrorUrl,
      }
      sessionStorage.setItem(`${CACHE_PREFIX}${uf}`, JSON.stringify(envelope))
    } catch {
      // sessionStorage cheio ou indisponível — ignora cache
    }
  }

  private clearCache(uf: string): void {
    try {
      sessionStorage.removeItem(`${CACHE_PREFIX}${uf}`)
    } catch {
      // ignore
    }
  }

  private mapPayload(
    uf: string,
    payload: RemotePayload,
    source: DatasetSource,
    sourceLabel: string,
  ): PropertyDataset {
    const rawList = Array.isArray(payload.imoveis)
      ? (payload.imoveis as RawPropertyPayload[])
      : []
    const imoveis = this.enrichment.enrichMany(rawList)

    return {
      uf: payload.uf ?? uf,
      atualizadoEm: payload.coletado_em ?? payload.data_geracao_caixa,
      total: payload.total ?? imoveis.length,
      imoveis,
      source,
      sourceLabel,
    }
  }
}
