/** Bairros da opção 1 do portal Caixa para João Pessoa/PB. */
export const JOAO_PESSOA_BAIRROS = [
  'ALTO DO CEU',
  'ALTO DO MATEUS',
  'BESSA',
  'CIDADE DOS COLIBRIS',
  'COSTA DO SOL',
  'COSTA E SILVA',
  'CRISTO REDENTOR',
  'CRUZ DAS ARMAS',
  'CUIA',
  'ERNANI SATIRO',
  'ERNESTO GEISEL',
  'FUNCIONARIOS',
  'GRAMAME',
  'INDUSTRIAS',
  'JARDIM CIDADE UNIVERSITARIA',
  'JARDIM OCEANIA',
  'JARDIM VENEZA',
  'JOAO PAULO II',
  'JOSE AMERICO DE ALMEIDA',
  'MANDACARU',
  'MANGABEIRA',
  'MUCUMAGRO',
  'MUMBABA',
  'OITIZEIRO',
  'PARATIBE',
  'PEDRO GONDIM',
  'PLANALTO BOA ESPERANCA',
  'PORTAL DO SOL',
  'VALENTINA DE FIGUEIREDO',
] as const

/** Bairros marcados por padrão na busca do usuário no portal. */
export const JOAO_PESSOA_BAIRROS_PADRAO = [
  'BESSA',
  'CRISTO REDENTOR',
  'CUIA',
  'ERNESTO GEISEL',
  'GRAMAME',
  'JARDIM CIDADE UNIVERSITARIA',
  'MANGABEIRA',
  'VALENTINA DE FIGUEIREDO',
] as const

const CATALOG_BY_CITY: Record<string, readonly string[]> = {
  'JOAO PESSOA': JOAO_PESSOA_BAIRROS,
}

export function getCatalogNeighborhoods(
  cidade: string,
  fromDataset: string[],
): string[] {
  const city = cidade.trim().toUpperCase()
  const catalog = CATALOG_BY_CITY[city] ?? []

  return [...new Set([...catalog, ...fromDataset])]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, 'pt-BR'))
}
