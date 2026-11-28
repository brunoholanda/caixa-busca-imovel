import { RotateCcw, Search, X } from 'lucide-react'
import {
  ESTADOS_BRASIL,
  FAIXAS_VALOR,
  type SearchFilters,
} from '../../../domain/models/SearchFilters'

interface FilterPanelProps {
  filters: SearchFilters
  cities: string[]
  neighborhoods: string[]
  modalidades: string[]
  tipos: string[]
  resultCount: number
  open: boolean
  onClose: () => void
  onChange: <K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) => void
  onReset: () => void
}

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="mb-1.5 block text-xs font-semibold tracking-wide text-ink-soft uppercase">
      {children}
    </label>
  )
}

function NeighborhoodGroup({
  title,
  emptyLabel,
  items,
  checked,
  onToggle,
}: {
  title: string
  emptyLabel: string
  items: string[]
  checked: boolean
  onToggle: (bairro: string) => void
}) {
  return (
    <div>
      <p className="px-1 pb-1 text-[11px] font-semibold tracking-wide text-ink-soft uppercase">
        {title}
      </p>
      {items.length === 0 ? (
        <p className="px-1 py-1 text-xs text-ink-soft">{emptyLabel}</p>
      ) : (
        <div className="space-y-1">
          {items.map((bairro) => (
            <label
              key={bairro}
              className={`flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition ${
                checked
                  ? 'bg-brand-soft text-brand-deep'
                  : 'bg-white/70 text-ink hover:bg-white'
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(bairro)}
                className="accent-[var(--color-brand)]"
              />
              <span className="truncate">{bairro}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  )
}

const selectClass =
  'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15'

export function FilterPanel({
  filters,
  cities,
  neighborhoods,
  modalidades,
  tipos,
  resultCount,
  open,
  onClose,
  onChange,
  onReset,
}: FilterPanelProps) {
  function toggleBairro(bairro: string) {
    const exists = filters.bairros.includes(bairro)
    onChange(
      'bairros',
      exists
        ? filters.bairros.filter((item) => item !== bairro)
        : [...filters.bairros, bairro],
    )
  }

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-ink/35 backdrop-blur-[2px] transition lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(100%,22rem)] flex-col border-r border-line bg-paper shadow-xl transition-transform duration-300 lg:static lg:z-0 lg:w-80 lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-ink">Filtros</p>
            <p className="text-xs text-ink-soft">
              {resultCount} resultado{resultCount === 1 ? '' : 's'}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-ink-soft hover:bg-white hover:text-ink"
              title="Limpar filtros"
            >
              <RotateCcw size={14} />
              Limpar
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-ink-soft hover:bg-white lg:hidden"
              aria-label="Fechar filtros"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="scrollbar-thin flex-1 space-y-5 overflow-y-auto px-4 py-4">
          <section>
            <FieldLabel>Busca rápida</FieldLabel>
            <div className="relative">
              <Search
                size={16}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft"
              />
              <input
                value={filters.buscaTexto}
                onChange={(e) => onChange('buscaTexto', e.target.value)}
                placeholder="Bairro, rua, descrição..."
                className={`${selectClass} pl-9`}
              />
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-3.5">
            <p className="mb-3 text-sm font-semibold text-ink">1. Opções</p>
            <div className="space-y-3">
              <div>
                <FieldLabel>Modalidade</FieldLabel>
                <select
                  value={filters.modalidade}
                  onChange={(e) => onChange('modalidade', e.target.value)}
                  className={selectClass}
                >
                  <option value="">Indiferente</option>
                  {modalidades.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Estado</FieldLabel>
                  <select
                    value={filters.estado}
                    onChange={(e) => onChange('estado', e.target.value)}
                    className={selectClass}
                  >
                    {ESTADOS_BRASIL.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <FieldLabel>Cidade</FieldLabel>
                  <select
                    value={filters.cidade}
                    onChange={(e) => onChange('cidade', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Todas</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <FieldLabel>Bairro(s)</FieldLabel>
                  {filters.bairros.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onChange('bairros', [])}
                      className="text-[11px] font-medium text-brand hover:underline"
                    >
                      Limpar ({filters.bairros.length})
                    </button>
                  )}
                </div>

                {neighborhoods.length === 0 ? (
                  <p className="rounded-xl border border-line bg-mist/50 px-3 py-2 text-xs text-ink-soft">
                    Selecione uma cidade para listar bairros.
                  </p>
                ) : (
                  <div className="max-h-64 space-y-3 overflow-y-auto rounded-xl border border-line bg-mist/40 p-2">
                    {(() => {
                      const selected = neighborhoods.filter((b) =>
                        filters.bairros.includes(b),
                      )
                      const available = neighborhoods.filter(
                        (b) => !filters.bairros.includes(b),
                      )

                      return (
                        <>
                          <NeighborhoodGroup
                            title={`Filtrando (${selected.length})`}
                            emptyLabel="Nenhum bairro selecionado — todos entram no resultado."
                            items={selected}
                            checked
                            onToggle={toggleBairro}
                          />
                          <NeighborhoodGroup
                            title={`Disponíveis (${available.length})`}
                            emptyLabel="Todos os bairros da lista já estão filtrados."
                            items={available}
                            checked={false}
                            onToggle={toggleBairro}
                          />
                        </>
                      )
                    })()}
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-3.5">
            <p className="mb-3 text-sm font-semibold text-ink">
              2. Dados do imóvel
            </p>
            <div className="space-y-3">
              <div>
                <FieldLabel>Financiamento</FieldLabel>
                <select
                  value={filters.financiamento}
                  onChange={(e) => onChange('financiamento', e.target.value)}
                  className={selectClass}
                >
                  <option value="">Indiferente</option>
                  <option value="Sim">Sim</option>
                  <option value="Não">Não</option>
                </select>
              </div>

              <div>
                <FieldLabel>Tipo do imóvel</FieldLabel>
                <select
                  value={filters.tipoImovel}
                  onChange={(e) => onChange('tipoImovel', e.target.value)}
                  className={selectClass}
                >
                  <option value="">Indiferente</option>
                  {tipos.map((tipo) => (
                    <option key={tipo} value={tipo}>
                      {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Quartos</FieldLabel>
                  <select
                    value={filters.quartos}
                    onChange={(e) => onChange('quartos', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Indiferente</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5+">5+</option>
                  </select>
                </div>
                <div>
                  <FieldLabel>Vagas</FieldLabel>
                  <select
                    value={filters.vagas}
                    onChange={(e) => onChange('vagas', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Indiferente</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Área mín. (m²)</FieldLabel>
                  <input
                    type="number"
                    min={0}
                    value={filters.areaMin ?? ''}
                    onChange={(e) =>
                      onChange(
                        'areaMin',
                        e.target.value === '' ? null : Number(e.target.value),
                      )
                    }
                    placeholder="Ex: 40"
                    className={selectClass}
                  />
                </div>
                <div>
                  <FieldLabel>Área máx. (m²)</FieldLabel>
                  <input
                    type="number"
                    min={0}
                    value={filters.areaMax ?? ''}
                    onChange={(e) =>
                      onChange(
                        'areaMax',
                        e.target.value === '' ? null : Number(e.target.value),
                      )
                    }
                    placeholder="Ex: 120"
                    className={selectClass}
                  />
                </div>
              </div>

              <div>
                <FieldLabel>Faixa de valor</FieldLabel>
                <select
                  value={filters.faixaValor}
                  onChange={(e) => onChange('faixaValor', e.target.value)}
                  className={selectClass}
                >
                  {FAIXAS_VALOR.map((faixa) => (
                    <option key={faixa.value || 'all'} value={faixa.value}>
                      {faixa.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section>
            <FieldLabel>Ordenar por</FieldLabel>
            <select
              value={filters.ordenacao}
              onChange={(e) =>
                onChange(
                  'ordenacao',
                  e.target.value as SearchFilters['ordenacao'],
                )
              }
              className={selectClass}
            >
              <option value="preco-asc">Menor preço</option>
              <option value="preco-desc">Maior preço</option>
              <option value="desconto-desc">Maior desconto</option>
              <option value="area-desc">Maior área útil</option>
            </select>
          </section>

          <button
            type="button"
            onClick={() => onChange('apenasFavoritos', !filters.apenasFavoritos)}
            className={`w-full rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
              filters.apenasFavoritos
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-line bg-white text-ink-soft hover:text-ink'
            }`}
          >
            {filters.apenasFavoritos
              ? 'Mostrando só favoritos'
              : 'Filtrar apenas favoritos'}
          </button>
        </div>
      </aside>
    </>
  )
}
