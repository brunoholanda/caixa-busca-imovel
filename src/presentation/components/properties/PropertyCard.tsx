import { BedDouble, Car, Heart, MapPin, Maximize2 } from 'lucide-react'
import type { Property } from '../../../domain/models/Property'
import {
  capitalizeTipo,
  formatCurrency,
  formatNumber,
  formatPercent,
} from '../../../shared/format'
import { PropertyImage } from './PropertyImage'

interface PropertyCardProps {
  property: Property
  isFavorite: boolean
  index: number
  onOpen: (property: Property) => void
  onToggleFavorite: (id: string) => void
}

export function PropertyCard({
  property,
  isFavorite,
  index,
  onOpen,
  onToggleFavorite,
}: PropertyCardProps) {
  return (
    <article
      className="animate-fade-up group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_8px_24px_-18px_rgba(16,37,59,0.45)] transition hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_16px_32px_-18px_rgba(4,107,138,0.35)]"
      style={{ animationDelay: `${Math.min(index, 10) * 40}ms` }}
    >
      <div className="relative">
        <PropertyImage
          src={property.fotoUrl}
          alt={`${capitalizeTipo(property.tipo)} em ${property.bairro}`}
          className="aspect-[16/10] w-full"
          imgClassName="transition duration-500 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onToggleFavorite(property.id)
          }}
          className={`absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition ${
            isFavorite
              ? 'border-accent bg-accent text-white'
              : 'border-white/70 bg-white/90 text-ink-soft hover:text-accent'
          }`}
          aria-label={
            isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'
          }
        >
          <Heart size={16} className={isFavorite ? 'fill-current' : ''} />
        </button>

        {property.desconto > 0 && (
          <span className="absolute bottom-3 left-3 inline-flex rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {formatPercent(property.desconto)} de desconto
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 py-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-brand-deep uppercase">
            {capitalizeTipo(property.tipo)}
          </p>
          <h3 className="mt-1 line-clamp-2 text-base leading-snug font-semibold text-ink">
            {property.bairro}
          </h3>
        </div>

        <p className="flex items-start gap-1.5 text-sm text-ink-soft">
          <MapPin size={15} className="mt-0.5 shrink-0 text-brand" />
          <span className="line-clamp-2">
            {property.cidade}/{property.uf} · {property.endereco}
          </span>
        </p>

        <div className="flex flex-wrap gap-2 text-xs text-ink-soft">
          {property.quartos !== null && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2 py-1">
              <BedDouble size={13} />
              {property.quartos} quarto{property.quartos === 1 ? '' : 's'}
            </span>
          )}
          {property.vagas !== null && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2 py-1">
              <Car size={13} />
              {property.vagas} vaga{property.vagas === 1 ? '' : 's'}
            </span>
          )}
          {property.areaUtil !== null && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-mist px-2 py-1">
              <Maximize2 size={13} />
              {formatNumber(property.areaUtil)} m²
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-ink-soft">
          {property.modalidade}
        </p>

        <div className="mt-auto border-t border-line pt-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] tracking-wide text-ink-soft uppercase">
                Preço de venda
              </p>
              <p className="text-lg font-bold tracking-tight text-ink">
                {formatCurrency(property.preco)}
              </p>
              {property.valorAvaliacao > 0 && (
                <p className="text-xs text-ink-soft">
                  Avaliação {formatCurrency(property.valorAvaliacao)}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpen(property)}
              className="rounded-xl bg-brand px-3 py-2 text-sm font-semibold text-white transition hover:bg-brand-deep"
            >
              Detalhes
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
