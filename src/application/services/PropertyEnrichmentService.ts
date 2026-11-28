import type { Property } from '../../domain/models/Property'
import {
  buildPhotoGalleryUrls,
  buildPhotoUrl,
  buildPropertyDetailUrl,
} from '../../shared/caixaUrls'

interface RawProperty {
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

function parseNumber(match: RegExpMatchArray | null): number | null {
  if (!match?.[1]) return null
  const raw = match[1].trim()
  // Descrições da Caixa usam "." decimal (ex.: 50.14). Aceita também "50,14".
  const normalized = raw.includes(',')
    ? raw.replace(/\./g, '').replace(',', '.')
    : raw
  const value = Number(normalized)
  return Number.isFinite(value) ? value : null
}

export class PropertyEnrichmentService {
  enrich(raw: RawProperty): Property {
    const descricao = raw.descricao ?? ''
    const id = String(raw.id)

    return {
      id,
      uf: raw.uf,
      cidade: raw.cidade,
      bairro: raw.bairro,
      endereco: raw.endereco,
      preco: Number(raw.preco) || 0,
      valorAvaliacao: Number(raw.valor_avaliacao ?? raw.valorAvaliacao) || 0,
      desconto: Number(raw.desconto) || 0,
      financiamento: raw.financiamento ?? '',
      descricao,
      modalidade: raw.modalidade ?? '',
      link: raw.link?.includes('detalhe-imovel.asp')
        ? raw.link
        : buildPropertyDetailUrl(id),
      tipo: (raw.tipo ?? '').toLowerCase(),
      quartos: parseNumber(descricao.match(/(\d+)\s*qto/i)),
      vagas: parseNumber(descricao.match(/(\d+)\s*vaga/i)),
      areaUtil: parseNumber(descricao.match(/([\d.,]+)\s*de área privativa/i)),
      fotoUrl: buildPhotoUrl(id),
      fotos: buildPhotoGalleryUrls(id),
      geo: raw.geo
        ? { lat: raw.geo.lat, lng: raw.geo.lng, fonte: raw.geo.fonte }
        : null,
    }
  }

  enrichMany(rawList: RawProperty[]): Property[] {
    return rawList.map((item) => this.enrich(item))
  }
}
