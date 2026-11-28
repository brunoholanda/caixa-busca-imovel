import { useEffect, type ReactNode } from 'react'
import {
  BedDouble,
  Car,
  Download,
  ExternalLink,
  FileText,
  Heart,
  MapPin,
  Maximize2,
  Send,
  X,
} from 'lucide-react'
import type { Property } from '../../../domain/models/Property'
import type { SearchFilters } from '../../../domain/models/SearchFilters'
import {
  buildMatriculaUrl,
  buildPropertyDetailUrl,
  openCaixaProposal,
} from '../../../shared/caixaUrls'
import { buildFilterSummary } from '../../../shared/filterSummary'
import {
  capitalizeTipo,
  formatCurrency,
  formatNumber,
  formatPercent,
} from '../../../shared/format'
import { PropertyGallery } from './PropertyImage'

interface PropertyModalProps {
  property: Property | null
  filters: SearchFilters
  isFavorite: boolean
  onClose: () => void
  onToggleFavorite: (id: string) => void
}

export function PropertyModal({
  property,
  filters,
  isFavorite,
  onClose,
  onToggleFavorite,
}: PropertyModalProps) {
  useEffect(() => {
    if (!property) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [property, onClose])

  if (!property) return null

  const mapsUrl = property.geo
    ? `https://www.google.com/maps?q=${property.geo.lat},${property.geo.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${property.endereco}, ${property.bairro}, ${property.cidade} - ${property.uf}`,
      )}`

  const matriculaUrl = buildMatriculaUrl(property.uf, property.id)
  const detailUrl = buildPropertyDetailUrl(property.id)
  const filterSummary = buildFilterSummary(filters)

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[60] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="animate-modal-in max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-line bg-paper shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-modal-title"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-line bg-paper/95 px-5 py-4 backdrop-blur">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand uppercase">
              {capitalizeTipo(property.tipo)} · {property.modalidade}
            </p>
            <h2
              id="property-modal-title"
              className="mt-1 font-display text-2xl text-ink"
            >
              {property.bairro}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-line bg-white p-2 text-ink-soft hover:text-ink"
            aria-label="Fechar detalhes"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5 px-5 py-5">
          <PropertyGallery
            key={property.id}
            photos={property.fotos}
            alt={`${capitalizeTipo(property.tipo)} em ${property.bairro}`}
          />

          <div className="rounded-2xl bg-gradient-to-br from-brand-soft to-white p-4">
            <p className="text-xs tracking-wide text-ink-soft uppercase">
              Valor mínimo de venda
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-ink">
              {formatCurrency(property.preco)}
            </p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm text-ink-soft">
              {property.valorAvaliacao > 0 && (
                <span>
                  Valor de avaliação {formatCurrency(property.valorAvaliacao)}
                </span>
              )}
              {property.desconto > 0 && (
                <span className="font-semibold text-accent">
                  desconto de {formatPercent(property.desconto)}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <InfoChip
              icon={<BedDouble size={16} />}
              label="Quartos"
              value={
                property.quartos !== null ? String(property.quartos) : '—'
              }
            />
            <InfoChip
              icon={<Car size={16} />}
              label="Garagem"
              value={property.vagas !== null ? String(property.vagas) : '—'}
            />
            <InfoChip
              icon={<Maximize2 size={16} />}
              label="Área útil"
              value={
                property.areaUtil !== null
                  ? `${formatNumber(property.areaUtil)} m²`
                  : '—'
              }
            />
            <InfoChip
              icon={<MapPin size={16} />}
              label="Financiamento"
              value={property.financiamento || '—'}
            />
          </div>

          <section>
            <h3 className="text-sm font-semibold text-ink">Endereço</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {property.endereco}
              <br />
              {property.bairro} — {property.cidade}/{property.uf}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-ink">Descrição</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {property.descricao}
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-white p-4">
            <div className="mb-3 flex items-center gap-2">
              <FileText size={16} className="text-brand" />
              <h3 className="text-sm font-semibold text-ink">
                Filtro usado nesta busca
              </h3>
            </div>
            <dl className="grid gap-2 sm:grid-cols-2">
              {filterSummary.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="text-[11px] font-semibold tracking-wide text-ink-soft uppercase">
                    {item.label}
                  </dt>
                  <dd className="truncate text-sm text-ink" title={item.value}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">
              Use estes critérios para conferência. <strong>Abrir na Caixa</strong>{' '}
              mostra o anúncio oficial (
              <span className="break-all">{detailUrl}</span>
              ). <strong>Fazer proposta</strong> inicia o fluxo oficial de
              disputa/login da Caixa para este imóvel.
            </p>
          </section>

          <div className="flex flex-wrap gap-2">
            <a
              href={matriculaUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-brand/30 bg-brand-soft px-3.5 py-2.5 text-sm font-semibold text-brand-deep transition hover:bg-brand hover:text-white"
            >
              <Download size={16} />
              Baixar matrícula do imóvel
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:border-brand/40"
            >
              <MapPin size={16} />
              Ver no mapa
            </a>
            <a
              href={property.link || detailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm font-semibold text-ink hover:border-brand/40"
            >
              <ExternalLink size={16} />
              Abrir na Caixa
            </a>
          </div>

          <p className="text-xs text-ink-soft">
            Número do imóvel: {property.id}
          </p>
        </div>

        <div className="sticky bottom-0 flex flex-col gap-2 border-t border-line bg-paper/95 px-5 py-4 backdrop-blur sm:flex-row">
          <button
            type="button"
            onClick={() => onToggleFavorite(property.id)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
              isFavorite
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-line bg-white text-ink hover:border-accent/40'
            }`}
          >
            <Heart size={16} className={isFavorite ? 'fill-current' : ''} />
            {isFavorite ? 'Salvo nos favoritos' : 'Salvar favorito'}
          </button>

          <button
            type="button"
            onClick={() => openCaixaProposal(property.id)}
            className="inline-flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-[#e36b2c] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c45d26]"
          >
            <Send size={16} />
            Fazer proposta
          </button>
        </div>
      </div>
    </div>
  )
}

function InfoChip({
  icon,
  label,
  value,
}: {
  icon: ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-xl border border-line bg-white px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-brand">{icon}</div>
      <p className="mt-1 text-[11px] tracking-wide text-ink-soft uppercase">
        {label}
      </p>
      <p className="text-sm font-semibold text-ink">{value}</p>
    </div>
  )
}
