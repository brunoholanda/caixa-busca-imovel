const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const numberPt = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 2,
})

export function formatCurrency(value: number): string {
  return currency.format(value)
}

export function formatNumber(value: number): string {
  return numberPt.format(value)
}

export function formatPercent(value: number): string {
  return `${numberPt.format(value)}%`
}

export function capitalizeTipo(tipo: string): string {
  if (!tipo) return 'Imóvel'
  return tipo.charAt(0).toUpperCase() + tipo.slice(1)
}
